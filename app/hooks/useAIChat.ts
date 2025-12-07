import { useState, useCallback } from "react";
import type { ChatMessage } from "../components/side-chat/ChatMessages";
import type { Editor } from "grapesjs";

type UseAIChatProps = {
  getEditor: () => Editor | null;
  selectedElement?: any;
};

export function useAIChat({ getEditor, selectedElement }: UseAIChatProps) {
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
        let currentHtml = "";
        let contextType: "element" | "full" = "full";

        // Próbuj użyć selectedElement z propsów lub pobierz z edytora
        let targetElement = selectedElement;

        if (editor && !targetElement) {
          // Spróbuj pobrać z edytora bezpośrednio
          const selected = editor.getSelected();
          if (Array.isArray(selected)) {
            targetElement = selected[0];
          } else {
            targetElement = selected;
          }
        }

        if (editor) {
          if (targetElement) {
            // Wyciągnij HTML tylko wybranego elementu
            try {
              // Użyj metody GrapesJS do wyciągnięcia HTML elementu
              // Sprawdź czy toHTML istnieje
              let elementHtml = "";
              if (typeof targetElement.toHTML === "function") {
                elementHtml = targetElement.toHTML();
              } else if (
                targetElement.attributes &&
                targetElement.attributes.type === "text"
              ) {
                // Fallback dla tekstowych
                elementHtml = targetElement.get("content") || "";
              } else {
                // Ostateczny fallback - spróbuj view.el.outerHTML
                const view = targetElement.getView();
                if (view && view.el) {
                  elementHtml = view.el.outerHTML;
                } else {
                  throw new Error("Cannot extract HTML from element");
                }
              }

              // Pobierz style z edytora (mogą być potrzebne dla elementu)
              const allCss = editor.getCss();

              // Utwórz HTML z elementem i stylami
              currentHtml = allCss
                ? `<style>${allCss}</style>${elementHtml}`
                : elementHtml;
              contextType = "element";

              console.log(
                "Extracted element HTML for context (first 100 chars):",
                elementHtml.substring(0, 100)
              );
            } catch (error) {
              console.warn(
                "Error extracting element HTML, falling back to full page:",
                error
              );
              // Fallback do całej strony
              currentHtml =
                editor.getHtml() + `<style>${editor.getCss()}</style>`;
              contextType = "full";
            }
          } else {
            // Cała strona
            currentHtml =
              editor.getHtml() + `<style>${editor.getCss()}</style>`;
            contextType = "full";
          }
        }

        const response = await fetch("/api/ai/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            currentHtml,
            contextType,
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

            if (targetElement && contextType === "element") {
              // Jeśli modyfikujemy tylko element, zaktualizuj tylko ten element
              try {
                // Parsuj HTML odpowiedzi i wyciągnij tylko zawartość elementu (bez style tag)
                const parser = new DOMParser();
                const doc = parser.parseFromString(data.html, "text/html");
                const bodyContent = doc.body.innerHTML;

                // Usuń style tag jeśli jest na początku
                let elementContent = bodyContent
                  .replace(/^<style>[\s\S]*?<\/style>/, "")
                  .trim();

                // Jeśli elementContent jest pusty, spróbuj wyciągnąć pierwszy element z body
                if (!elementContent && doc.body.firstElementChild) {
                  elementContent = doc.body.firstElementChild.outerHTML;
                }

                // Zaktualizuj element używając metody GrapesJS
                // Najpierw usuń stary element i dodaj nowy
                const parent = targetElement.parent();
                const index = targetElement.index();

                // Parsuj nowy element
                const newComponent =
                  currentEditor.Components.addComponent(elementContent);

                // Zastąp stary element nowym
                if (parent) {
                  parent.components().remove(targetElement);
                  parent.components().add(newComponent, { at: index });

                  // Zaznacz nowy element
                  if (Array.isArray(newComponent)) {
                    currentEditor.select(newComponent[0]);
                  } else {
                    currentEditor.select(newComponent);
                  }
                } else {
                  // Jeśli nie ma parenta, zaktualizuj całą stronę
                  currentEditor.setComponents(data.html);
                }

                // Zaktualizuj style jeśli są w odpowiedzi
                const styleTag = doc.querySelector("style");
                if (styleTag && styleTag.textContent) {
                  // Dodaj style do edytora
                  const currentCss = currentEditor.getCss();
                  currentEditor.setStyle(
                    currentCss + "\n" + styleTag.textContent
                  );
                }

                console.log("Element HTML updated successfully");
              } catch (error) {
                console.error(
                  "Error updating element, falling back to full page update:",
                  error
                );
                // Fallback: zaktualizuj całą stronę
                currentEditor.setComponents(data.html);
              }
            } else {
              // Aplikuj HTML do całej strony
              currentEditor.setComponents(data.html);
              console.log("Full page HTML applied successfully");
            }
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
    [getEditor, messages, selectedElement]
  );

  return {
    messages,
    isProcessing,
    sendMessage,
    setMessages, // Exported to allow manual updates if needed
  };
}
