import type { LandingPresetId } from "../landing-presets";
import { LANDING_PRESET_ORDER, landingPresets } from "../landing-presets";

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

interface TemplateSelectorProps {
  onSelect: (id: LandingPresetId) => void;
}

export function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  return (
    <div className="fixed inset-0 z-50 bg-white">
      <div className="h-full w-full max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col overflow-hidden">
        <div className="max-w-2xl mx-auto text-center mb-8 md:mb-12 flex-shrink-0">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Wybierz szablon startowy
          </h2>
          <p className="text-lg text-gray-600">
            Wybierz styl, który najbardziej pasuje do Twojej wizji
          </p>
        </div>

        <div className="flex-grow overflow-y-auto pr-2 -mr-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-8">
            {LANDING_PRESET_ORDER.map((id) => {
              const preset = landingPresets[id];
              return (
                <button
                  key={id}
                  onClick={() => onSelect(id)}
                  className="group cursor-pointer relative flex flex-col items-start text-left rounded-2xl border border-gray-200 hover:border-gray-900 hover:shadow-xl transition-all duration-300 p-6 bg-white h-full"
                >
                  <div className="mb-6 w-full aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden relative shadow-sm">
                    <img
                      src={PRESET_IMAGES[id]}
                      alt={preset.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {preset.label}
                  </h3>
                  <p className="text-base text-gray-500 line-clamp-2 mb-6 flex-grow">
                    Idealny dla nowoczesnych marek szukających minimalistycznego
                    designu.
                  </p>

                  <div className="w-full py-3 px-6 rounded-lg bg-gray-50 text-gray-900 font-medium text-center group-hover:bg-gray-900 group-hover:text-white transition-colors">
                    Wybierz ten szablon
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
