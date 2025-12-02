"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useRef, useState } from "react";
import type { Editor, EmailEditorProps } from "react-email-editor";
import { SideChat } from "./components/SideChat";
import {
  DEFAULT_LANDING_PRESET,
  LANDING_PRESET_ORDER,
  landingPresets,
  type LandingPresetId,
} from "./landing-presets";

const EmailEditor = dynamic<EmailEditorProps>(
  () => import("react-email-editor").then((mod) => mod.default),
  { ssr: false }
);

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

const builderBlocks = [
  { id: "hero", label: "Hero primary CTA" },
  { id: "features", label: "3 kolumny funkcji" },
  { id: "testimonials", label: "Opinie klientów" },
  { id: "cta", label: "Sekcja call-to-action" },
];

type EditorWithHtml = Editor & {
  loadHtml?: (html: string) => void;
};

export default function Home() {
  const editorRef = useRef<Editor | null>(null);
  const [activeVariant, setActiveVariant] = useState<LandingPresetId>(
    DEFAULT_LANDING_PRESET
  );

  const injectHtml = useCallback(
    (variant: LandingPresetId, editorInstance?: Editor) => {
      const targetEditor = editorInstance ?? editorRef.current;
      if (!targetEditor) return;

      const html = landingPresets[variant].html.trim();
      (targetEditor as EditorWithHtml).loadHtml?.(html);
    },
    []
  );

  const handleEditorReady = useCallback(
    (editor: Editor) => {
      editorRef.current = editor;
      injectHtml(activeVariant, editor);
    },
    [injectHtml, activeVariant]
  );

  const handleReset = useCallback(() => {
    setActiveVariant(DEFAULT_LANDING_PRESET);
    injectHtml(DEFAULT_LANDING_PRESET);
  }, [injectHtml]);

  const handleSuggestionApply = useCallback(
    (variant: LandingPresetId) => {
      setActiveVariant(variant);
      injectHtml(variant);
    },
    [injectHtml]
  );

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

        <section className="flex flex-1 min-h-0 flex-col gap-6 bg-slate-950/95 px-8 py-10">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
                Shopable Builder
              </p>
              <h2 className="text-3xl font-semibold">
                Billboard projektu landing page
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-white/40"
                onClick={handleReset}
                type="button"
              >
                Resetuj
              </button>
              <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-emerald-200">
                Podgląd
              </button>
            </div>
          </header>

          <div className="flex flex-1 min-h-0 flex-col gap-6 lg:flex-row">
            <aside className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-slate-900/40 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Bloki
              </p>
              <div className="flex flex-col gap-3">
                {builderBlocks.map((block) => (
                  <button
                    key={block.id}
                    className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-left text-sm font-medium text-white/90 transition hover:border-emerald-400/60 hover:text-emerald-200"
                  >
                    {block.label}
                  </button>
                ))}
              </div>
            </aside>

            <div className="flex flex-1 min-h-0 overflow-hidden rounded-3xl border border-dashed border-white/15 bg-slate-900/30">
              <EmailEditor
                minHeight="100%"
                style={{ borderRadius: "24px", overflow: "hidden" }}
                onReady={handleEditorReady}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
