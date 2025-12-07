"use client";

import { useState } from "react";
import type { LandingPresetId } from "../landing-presets";
import { LANDING_PRESET_ORDER, landingPresets } from "../landing-presets";
import { TemplatePreviewModal } from "./TemplatePreviewModal";

const PRESET_IMAGES: Record<LandingPresetId, string> = {
  universal:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
  fashion:
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop",
  kids: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=800&auto=format&fit=crop",
  ebookGeilsda:
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop",
  beauty:
    "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop",
  elegant:
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
};

interface TemplateListProps {
  onSelect: (id: LandingPresetId) => void;
}

export function TemplateList({ onSelect }: TemplateListProps) {
  const [previewTemplateId, setPreviewTemplateId] =
    useState<LandingPresetId | null>(null);
  return (
    <div className="w-full px-6 py-8 md:py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LANDING_PRESET_ORDER.map((id) => {
            const preset = landingPresets[id];
            return (
              <div
                key={id}
                className="group cursor-pointer relative flex flex-col items-start text-left rounded-2xl border border-gray-200 hover:border-cyan-600 hover:shadow-xl transition-all duration-300 p-6 bg-white h-full"
              >
                <div className="mb-6 w-full aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden relative shadow-sm">
                  <img
                    src={PRESET_IMAGES[id]}
                    alt={preset.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                  {/* Przycisk "Zobacz podgląd" na hover */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewTemplateId(id);
                    }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40"
                  >
                    <span className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg shadow-lg hover:bg-cyan-600 hover:text-white transition-colors cursor-pointer">
                      Zobacz podgląd
                    </span>
                  </button>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {preset.label}
                </h3>
                <p className="text-base text-gray-500 line-clamp-2 mb-6 flex-grow">
                  Idealny dla nowoczesnych marek szukających minimalistycznego
                  designu.
                </p>

                <button
                  onClick={() => onSelect(id)}
                  className="w-full py-3 px-6 rounded-lg bg-gray-50 text-gray-900 font-medium text-center group-hover:bg-cyan-600 group-hover:text-white transition-colors cursor-pointer"
                >
                  Wybierz ten szablon
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal z podglądem */}
      <TemplatePreviewModal
        templateId={previewTemplateId}
        onClose={() => setPreviewTemplateId(null)}
      />
    </div>
  );
}
