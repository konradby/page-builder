"use client";

import { useEffect } from "react";
import type { LandingPresetId } from "../landing-presets";
import { landingPresets } from "../landing-presets";

interface TemplatePreviewModalProps {
  templateId: LandingPresetId | null;
  onClose: () => void;
}

export function TemplatePreviewModal({
  templateId,
  onClose,
}: TemplatePreviewModalProps) {
  const preset = templateId ? landingPresets[templateId] : null;

  useEffect(() => {
    if (templateId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [templateId]);

  if (!templateId || !preset) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-[90vw] h-full max-h-[90vh] m-4 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{preset.label}</h2>
            <p className="text-sm text-gray-500 mt-1">Podgląd szablonu</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Zamknij"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6 text-gray-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Preview Content */}
        <div className="flex-1 overflow-auto bg-gray-50">
          <div className="w-full h-full">
            <iframe
              srcDoc={preset.html}
              className="w-full h-full border-0"
              title={`Podgląd ${preset.label}`}
              sandbox="allow-same-origin"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
