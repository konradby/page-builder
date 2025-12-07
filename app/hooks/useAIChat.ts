import { useState, useCallback } from "react";
import type { ChatMessage } from "../components/side-chat/ChatMessages";
import type { Editor } from "grapesjs";

type UseAIChatProps = {
  getEditor: () => Editor | null;
};

export function useAIChat({ getEditor }: UseAIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      author: "Shopable AI",
      content:
        "Cześć! Opowiedz proszę, co chcesz zbudować a zrobię to za Ciebie.",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      assistant: true,
    },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);

  const sendMessage = useCallback(
    async (content: string) => {
      setIsProcessing(true);

      // Add user message
      const userMessage: ChatMessage = {
        id: Date.now(),
        author: "Ty",
        content,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        assistant: false,
      };

      setMessages((prev) => [...prev, userMessage]);

      // Add loading message
      const loadingId = Date.now() + 1;
      setMessages((prev) => [
        ...prev,
        {
          id: loadingId,
          author: "Shopable AI",
          content: "Myślę nad zmianami...",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          assistant: true,
          isLoading: true,
        },
      ]);

      try {
        const editor = getEditor();
        const currentHtml = editor
          ? editor.getHtml() + `<style>${editor.getCss()}</style>`
          : "";

        const response = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            currentHtml,
            conversationHistory: messages.map((m) => ({
              role: m.assistant ? "assistant" : "user",
              content: m.content,
            })),
          }),
        });

        // Sprawdź status odpowiedzi przed parsowaniem
        if (!response.ok) {
          let errorMessage = "Błąd komunikacji z AI";
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            // Jeśli nie można sparsować JSON, użyj domyślnego komunikatu
            errorMessage = `Błąd ${response.status}: ${response.statusText}`;
          }
          throw new Error(errorMessage);
        }

        const data = await response.json();

        // Sprawdź czy odpowiedź zawiera błąd
        if (data.error) {
          throw new Error(data.error);
        }

        // Apply changes if needed
        const currentEditor = getEditor();
        if (data.action !== "none" && data.html && currentEditor) {
          try {
            // Upewnij się, że HTML nie jest w message
            if (
              data.message &&
              (data.message.includes("<") || data.message.includes("</"))
            ) {
              console.warn(
                "AI returned HTML in message field, but HTML should be in html field"
              );
            }

            // Aplikuj HTML do edytora
            currentEditor.setComponents(data.html);
            console.log("HTML applied to editor successfully");
          } catch (error) {
            console.error("Error applying HTML to editor:", error);
          }
        } else if (data.action !== "none" && !data.html) {
          console.warn("AI returned action but no HTML to apply");
        }

        // Update assistant message
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === loadingId
              ? {
                  ...msg,
                  content: data.message,
                  isLoading: false,
                }
              : msg
          )
        );
      } catch (error) {
        console.error("AI Chat Error:", error);

        // Wyciągnij szczegółowy komunikat błędu
        let errorMessage =
          "Przepraszam, wystąpił błąd podczas komunikacji z AI.";
        if (error instanceof Error) {
          errorMessage = error.message || errorMessage;
          // Jeśli to błąd związany z kluczem API, użyj bardziej pomocnego komunikatu
          if (
            errorMessage.includes("Brak klucza API") ||
            errorMessage.includes("OPENROUTER_API_KEY")
          ) {
            errorMessage =
              "Brak konfiguracji klucza API. Skontaktuj się z administratorem.";
          }
        }

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === loadingId
              ? {
                  ...msg,
                  content: errorMessage,
                  isLoading: false,
                }
              : msg
          )
        );
      } finally {
        setIsProcessing(false);
      }
    },
    [getEditor, messages]
  );

  return {
    messages,
    isProcessing,
    sendMessage,
    setMessages, // Exported to allow manual updates if needed
  };
}
