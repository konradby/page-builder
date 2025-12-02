"use client";

import { Editor } from "@grapesjs/react";
import grapesjs from "grapesjs";
import type { Editor as GrapesEditor } from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SideChat } from "./components/SideChat";
import {
  DEFAULT_LANDING_PRESET,
  LANDING_PRESET_ORDER,
  landingPresets,
  type LandingPresetId,
} from "./landing-presets";

const chatHistory = [
  {
    id: 1,
    author: "shopable AI",
    content:
      "Cześć! Opowiedz proszę, co chcesz zbudować – pomogę przygotować strukturę strony.",
    timestamp: "12:02",
    assistant: true,
  },
  {
    id: 2,
    author: "Ty",
    content:
      "Potrzebuję prostego landing page z wielkim hero i sekcją funkcji pod spodem.",
    timestamp: "12:03",
    assistant: false,
  },
  {
    id: 3,
    author: "shopable AI",
    content:
      "Brzmi dobrze. Dodajmy CTA w hero i trzy kafle funkcji – mogę też dorzucić sekcję opinii klientów.",
    timestamp: "12:03",
    assistant: true,
  },
];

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
