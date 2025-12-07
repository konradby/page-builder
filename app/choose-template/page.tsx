"use client";

import { useRouter } from "next/navigation";
import { TemplateList } from "../components/TemplateList";
import { PoweredBy } from "../components/side-chat/PoweredBy";
import type { LandingPresetId } from "../landing-presets";

export default function ChooseTemplatePage() {
  const router = useRouter();

  const handleSelect = (variant: LandingPresetId) => {
    router.push(`/ai-editor?variant=${variant}`);
  };

  return (
    <div className="flex h-dvh w-dvw flex-col bg-slate-950 text-slate-50 overflow-hidden">
      <main className="flex flex-1 flex-col lg:flex-row overflow-hidden min-h-0">
        {/* Lewy panel informacyjny */}
        <section className="flex h-full flex-col border-b border-gray-200 bg-white px-6 py-6 shadow-sm lg:w-[420px] lg:border-b-0 lg:border-r overflow-hidden">
          <div className="shrink-0 pb-4">
            <header className="mb-6 flex flex-col gap-3">
              <button
                onClick={() => router.push("/")}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors self-start cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
                Powrót do strony głównej
              </button>
              <div className="flex flex-col gap-2">
                <h1 className="text-xl font-semibold text-gray-900 tracking-tight">
                  Shopable Creator
                </h1>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Wybierz szablon startowy, który najbardziej pasuje do Twojej
                  wizji
                </p>
              </div>
            </header>
          </div>

          <div className="flex flex-1 flex-col gap-6 overflow-hidden min-h-0">
            <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-cyan-50 to-emerald-50 p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="white"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    Edytuj z pomocą AI
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Po wybraniu szablonu będziesz mógł edytować każdy element
                    przy użyciu sztucznej inteligencji. Wystarczy opisać co
                    chcesz zmienić, a AI zrobi to za Ciebie.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Jak to działa?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-xs font-semibold">
                    1
                  </span>
                  <span className="text-sm text-gray-600">
                    Wybierz szablon, który Ci się podoba
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-xs font-semibold">
                    2
                  </span>
                  <span className="text-sm text-gray-600">
                    Otwórz edytor i opisz co chcesz zmienić
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-xs font-semibold">
                    3
                  </span>
                  <span className="text-sm text-gray-600">
                    AI automatycznie wprowadzi zmiany
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="shrink-0 pt-4">
            <PoweredBy />
          </div>
        </section>

        {/* Prawa strona - lista szablonów */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-white min-h-0">
          <TemplateList onSelect={handleSelect} />
        </div>
      </main>
    </div>
  );
}
