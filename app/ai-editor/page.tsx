"use client";

import { useCallback, useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SideChat } from "../components/side-chat/SideChat";
import { VisualEditor } from "../components/visual-editor/VisualEditor";
import {
  DEFAULT_LANDING_PRESET,
  LANDING_PRESET_ORDER,
  landingPresets,
  type LandingPresetId,
} from "../landing-presets";

function AIEditorContent() {
  const searchParams = useSearchParams();
  const variantFromUrl = searchParams.get("variant") as LandingPresetId | null;

  const [activeVariant, setActiveVariant] = useState<LandingPresetId>(
    variantFromUrl || DEFAULT_LANDING_PRESET
  );

  // Aktualizuj wariant gdy zmieni się w URL
  useEffect(() => {
    if (variantFromUrl && landingPresets[variantFromUrl]) {
      setActiveVariant(variantFromUrl);
    }
  }, [variantFromUrl]);

  const handleSuggestionApply = useCallback((variant: LandingPresetId) => {
    setActiveVariant(variant);
  }, []);

  // Konwertuj wariant na HTML
  const currentHtml = useMemo(() => {
    return landingPresets[activeVariant]?.html || "";
  }, [activeVariant]);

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
          suggestions={suggestions}
          onSuggestionSelect={handleSuggestionApply}
        />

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
