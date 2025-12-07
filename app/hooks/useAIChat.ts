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

        const data = await response.json();

        if (data.error) throw new Error(data.error);

        // Apply changes if needed
        const currentEditor = getEditor();
        if (data.action !== "none" && data.html && currentEditor) {
          currentEditor.setComponents(data.html);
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
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === loadingId
              ? {
                  ...msg,
                  content:
                    "Przepraszam, wystąpił błąd podczas komunikacji z AI.",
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
