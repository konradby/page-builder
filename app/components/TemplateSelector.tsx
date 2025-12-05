import type { LandingPresetId } from "../landing-presets";
import { LANDING_PRESET_ORDER, landingPresets } from "../landing-presets";

interface TemplateSelectorProps {
  onSelect: (id: LandingPresetId) => void;
}

export function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-8 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 text-center">
            Wybierz szablon startowy
          </h2>
          <p className="text-gray-500 text-center mt-2">
            Wybierz styl, który najbardziej pasuje do Twojej wizji
          </p>
        </div>

        <div className="p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LANDING_PRESET_ORDER.map((id) => {
            const preset = landingPresets[id];
            return (
              <button
                key={id}
                onClick={() => onSelect(id)}
                className="group relative flex flex-col items-start text-left rounded-xl border-2 border-gray-100 hover:border-gray-900 hover:shadow-lg transition-all duration-200 p-6 bg-white"
              >
                <div className="mb-4 w-full aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
                  {/* Placeholder for template preview */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs uppercase tracking-widest">
                    Podgląd
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {preset.label}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2">
                  Idealny dla nowoczesnych marek szukających minimalistycznego
                  designu.
                </p>

                <div className="mt-4 w-full py-2 px-4 rounded-lg bg-gray-50 text-gray-900 text-sm font-medium text-center group-hover:bg-gray-900 group-hover:text-white transition-colors">
                  Wybierz ten szablon
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
