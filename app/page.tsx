"use client";

// Force rebuild
import { useCallback, useMemo, useState } from "react";
import { SideChat } from "./components/side-chat/SideChat";
import { TemplateSelector } from "./components/TemplateSelector";
import { VisualEditor } from "./components/visual-editor/VisualEditor";
import {
  DEFAULT_LANDING_PRESET,
  LANDING_PRESET_ORDER,
  landingPresets,
  type LandingPresetId,
} from "./landing-presets";

// Home component
export default function Home() {
  const [activeVariant, setActiveVariant] = useState<LandingPresetId>(
    DEFAULT_LANDING_PRESET
  );
  const [showTemplateSelector, setShowTemplateSelector] = useState(true);

  const handleSuggestionApply = useCallback((variant: LandingPresetId) => {
    setActiveVariant(variant);
    setShowTemplateSelector(false);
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

      {showTemplateSelector && (
        <TemplateSelector onSelect={handleSuggestionApply} />
      )}
    </div>
  );
}
