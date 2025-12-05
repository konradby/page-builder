"use client";

import { Editor } from "@grapesjs/react";
import grapesjs from "grapesjs";
import type { Editor as GrapesEditor } from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SideChat } from "./components/SideChat";
import type { ChatMessage } from "./components/ChatMessages";
import {
  DEFAULT_LANDING_PRESET,
  LANDING_PRESET_ORDER,
  landingPresets,
  type LandingPresetId,
} from "./landing-presets";

// Funkcja pomocnicza do wyciągnięcia body content i CSS z pełnego HTML
function extractBodyAndStyles(fullHtml: string): { body: string; css: string } {
  const parser = new DOMParser();
  const doc = parser.parseFromString(fullHtml, "text/html");

  const bodyContent = doc.body.innerHTML;
  const styleTags = Array.from(doc.querySelectorAll("style"));
  const css = styleTags.map((tag) => tag.textContent || "").join("\n");

  // Dodaj style tag do body content jeśli są style
  const bodyWithStyles = css
    ? `<style>${css}</style>${bodyContent}`
    : bodyContent;

  return { body: bodyWithStyles, css };
}

export default function Home() {
  const editorRef = useRef<GrapesEditor | null>(null);
  const [activeVariant, setActiveVariant] = useState<LandingPresetId>(
    DEFAULT_LANDING_PRESET
  );
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 1,
      author: "Shopable AI",
      content:
        "Cześć! Opowiedz proszę, co chcesz zbudować a zrobie to za Ciebie.",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      assistant: true,
    },
  ]);

  const loadPresetToEditor = useCallback(
    (variant: LandingPresetId, editor: GrapesEditor) => {
      const fullHtml = landingPresets[variant].html.trim();
      const { body } = extractBodyAndStyles(fullHtml);

      editor.setComponents(body);
    },
    []
  );

  const handleEditorReady = useCallback(
    (editor: GrapesEditor) => {
      editorRef.current = editor;
      loadPresetToEditor(activeVariant, editor);
    },
    [loadPresetToEditor, activeVariant]
  );

  // Aktualizuj edytor gdy zmienia się wariant
  useEffect(() => {
    if (editorRef.current) {
      loadPresetToEditor(activeVariant, editorRef.current);
    }
  }, [activeVariant, loadPresetToEditor]);

  const handleSuggestionApply = useCallback((variant: LandingPresetId) => {
    setActiveVariant(variant);
  }, []);

  const handleSendMessage = useCallback((message: string) => {
    const newMessage: ChatMessage = {
      id: Date.now(),
      author: "Ty",
      content: message,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      assistant: false,
    };

    setChatHistory((prev) => [...prev, newMessage]);

    const processingMessageId = Date.now() + 1;
    const processingMessage: ChatMessage = {
      id: processingMessageId,
      author: "Shopable AI",
      content: "Już dostosowuję, za chwilę będzie gotowe...",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      assistant: true,
      isLoading: true,
    };
    setChatHistory((prev) => [...prev, processingMessage]);

    setTimeout(() => {
      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.id === processingMessageId
            ? {
                ...msg,
                content: "Gotowe, co jeszcze mogę dla Ciebie zrobić?",
                isLoading: false,
              }
            : msg
        )
      );
    }, 3000);
  }, []);

  const suggestions = useMemo(
    () =>
      LANDING_PRESET_ORDER.map((variant) => ({
        id: variant,
        label: landingPresets[variant].label,
        active: activeVariant === variant,
      })),
    [activeVariant]
  );

  return (
    <div className="flex h-dvh w-dvw flex-col bg-slate-950 text-slate-50">
      <main className="flex flex-1 flex-col lg:flex-row">
        <SideChat
          chatHistory={chatHistory}
          suggestions={suggestions}
          onSuggestionSelect={handleSuggestionApply}
          onSendMessage={handleSendMessage}
        />

        <section className="flex flex-1 min-h-0 w-full">
          <Editor
            grapesjs={grapesjs}
            onEditor={(editor) => handleEditorReady(editor)}
            options={{
              height: "100%",
              width: "100%",
              storageManager: false,
              canvas: {
                styles: [],
              },
              deviceManager: {
                devices: [
                  {
                    name: "Desktop",
                    width: "",
                  },
                  {
                    name: "Tablet",
                    width: "768px",
                    widthMedia: "992px",
                  },
                  {
                    name: "Mobile",
                    width: "320px",
                    widthMedia: "768px",
                  },
                ],
              },
            }}
            className="gjs-editor w-full h-full"
            style={{ height: "100%", width: "100%" }}
          />
        </section>
      </main>
    </div>
  );
}
