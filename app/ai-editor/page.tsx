"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SideChat } from "../components/side-chat/SideChat";
import { VisualEditor } from "../components/visual-editor/VisualEditor";
import { useBuilderContext } from "../contexts/BuilderContext";
import {
  DEFAULT_LANDING_PRESET,
  landingPresets,
  type LandingPresetId,
} from "../landing-presets";

function AIEditorContent() {
  const searchParams = useSearchParams();
  const variantFromUrl = searchParams.get("variant") as LandingPresetId | null;
  const promptFromUrl = searchParams.get("prompt");

  const [activeVariant, setActiveVariant] = useState<LandingPresetId>(
    variantFromUrl || DEFAULT_LANDING_PRESET
  );
  const [initialPromptSent, setInitialPromptSent] = useState(false);

  // Aktualizuj wariant gdy zmieni się w URL
  useEffect(() => {
    if (variantFromUrl && landingPresets[variantFromUrl]) {
      setActiveVariant(variantFromUrl);
    }
  }, [variantFromUrl]);

  // Konwertuj wariant na HTML
  const currentHtml = useMemo(() => {
    return landingPresets[activeVariant]?.html || "";
  }, [activeVariant]);

  // Automatycznie wyślij prompt z URL jeśli jest dostępny
  const { sendMessage } = useBuilderContext();
  useEffect(() => {
    if (promptFromUrl && !initialPromptSent && sendMessage) {
      const decodedPrompt = decodeURIComponent(promptFromUrl);
      // Opóźnienie aby upewnić się, że edytor jest gotowy
      const timer = setTimeout(() => {
        sendMessage(decodedPrompt);
        setInitialPromptSent(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [promptFromUrl, initialPromptSent, sendMessage]);

  return (
    <div className="flex h-dvh w-dvw flex-col bg-slate-950 text-slate-50">
      <main className="flex flex-1 flex-col lg:flex-row">
        <SideChat />

        <VisualEditor html={currentHtml} />
      </main>
    </div>
  );
}

export default function AIEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh w-dvw items-center justify-center bg-slate-950 text-slate-50">
          <div className="text-lg">Ładowanie...</div>
        </div>
      }
    >
      <AIEditorContent />
    </Suspense>
  );
}
