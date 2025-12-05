"use client";

import { useCallback, useMemo, useState } from "react";
import { SideChat } from "./components/side-chat/SideChat";
import type { ChatMessage } from "./components/side-chat/ChatMessages";
import {
  DEFAULT_LANDING_PRESET,
  LANDING_PRESET_ORDER,
  landingPresets,
  type LandingPresetId,
} from "./landing-presets";
import { VisualEditor } from "./components/visual-editor/VisualEditor";

export default function Home() {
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

  const [isProcessing, setIsProcessing] = useState(false);

  const handleSuggestionApply = useCallback((variant: LandingPresetId) => {
    setActiveVariant(variant);
  }, []);

  const handleSendMessage = useCallback((message: string) => {
    setIsProcessing(true);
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
      setIsProcessing(false);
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

        <VisualEditor activeVariant={activeVariant} isLoading={isProcessing} />
      </main>
    </div>
  );
}
