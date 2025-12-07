"use client";

// Force rebuild
import { useCallback, useMemo, useState, useRef } from "react";
import { SideChat } from "./components/side-chat/SideChat";
import type { ChatMessage } from "./components/side-chat/ChatMessages";
import {
  DEFAULT_LANDING_PRESET,
  LANDING_PRESET_ORDER,
  landingPresets,
  type LandingPresetId,
} from "./landing-presets";
import { VisualEditor } from "./components/visual-editor/VisualEditor";
import { TemplateSelector } from "./components/TemplateSelector";
import { useAIChat } from "./hooks/useAIChat";
import type { Editor as GrapesEditor } from "grapesjs";

// Home component
export default function Home() {
  const [activeVariant, setActiveVariant] = useState<LandingPresetId>(
    DEFAULT_LANDING_PRESET
  );
  const [showTemplateSelector, setShowTemplateSelector] = useState(true);
  const editorRef = useRef<GrapesEditor | null>(null);

  const {
    messages: chatHistory,
    isProcessing,
    sendMessage,
  } = useAIChat({
    getEditor: () => editorRef.current,
  });

  const handleSuggestionApply = useCallback((variant: LandingPresetId) => {
    setActiveVariant(variant);
    setShowTemplateSelector(false);
  }, []);

  const handleEditorReady = useCallback((editor: GrapesEditor) => {
    editorRef.current = editor;
  }, []);

  const handleSendMessage = useCallback(
    (message: string) => {
      sendMessage(message);
    },
    [sendMessage]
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
          onSendMessage={handleSendMessage}
        />

        <VisualEditor
          activeVariant={activeVariant}
          isLoading={isProcessing}
          onEditorReady={handleEditorReady}
        />
      </main>

      {showTemplateSelector && (
        <TemplateSelector onSelect={handleSuggestionApply} />
      )}
    </div>
  );
}
