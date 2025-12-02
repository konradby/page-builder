const chatHistory = [
  {
    id: 1,
    author: "shopable AI",
    content:
      "Cześć! Opowiedz proszę, co chcesz zbudować – pomogę przygotować strukturę strony.",
    timestamp: "12:02",
    assistant: true,
  },
  {
    id: 2,
    author: "Ty",
    content:
      "Potrzebuję prostego landing page z wielkim hero i sekcją funkcji pod spodem.",
    timestamp: "12:03",
    assistant: false,
  },
  {
    id: 3,
    author: "shopable AI",
    content:
      "Brzmi dobrze. Dodajmy CTA w hero i trzy kafle funkcji – mogę też dorzucić sekcję opinii klientów.",
    timestamp: "12:03",
    assistant: true,
  },
];

const builderBlocks = [
  { id: "hero", label: "Hero primary CTA" },
  { id: "features", label: "3 kolumny funkcji" },
  { id: "testimonials", label: "Opinie klientów" },
  { id: "cta", label: "Sekcja call-to-action" },
];

export default function Home() {
  return (
    <div className="flex h-dvh w-dvw flex-col bg-slate-950 text-slate-50">
      <main className="flex flex-1 flex-col lg:flex-row">
        {/* Panel chatu */}
        <section className="flex h-1/2 flex-col border-b border-white/10 bg-slate-900/70 px-6 py-6 shadow-2xl shadow-black/20 lg:h-auto lg:w-[420px] lg:border-b-0 lg:border-r">
          <header className="mb-6 flex flex-col gap-2">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">
              shopable Chat
            </p>
            <h1 className="text-2xl font-semibold">Krótki briefing projektu</h1>
            <p className="text-sm text-slate-400">
              Pisz swobodnie — podpowiem kolejne kroki i zaktualizuję canvas po
              prawej stronie.
            </p>
          </header>

          <div className="flex flex-1 flex-col gap-4 overflow-hidden">
            <div className="space-y-4 overflow-y-auto rounded-2xl bg-slate-900/60 p-4 backdrop-blur">
              {chatHistory.map((message) => (
                <article
                  key={message.id}
                  className={`rounded-2xl p-4 text-sm leading-relaxed ${
                    message.assistant
                      ? "bg-emerald-500/10 text-emerald-100"
                      : "bg-white/10 text-white"
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-widest text-slate-300">
                    <span>{message.author}</span>
                    <time className="text-slate-400">{message.timestamp}</time>
                  </div>
                  <p>{message.content}</p>
                </article>
              ))}
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  Podpowiedzi
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Dodaj sekcję pricing",
                    "Zmień kolory hero",
                    "Wstaw formularz lead",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      className="rounded-full border border-white/20 px-4 py-2 text-xs text-white transition hover:border-emerald-400/60 hover:text-emerald-200"
                      type="button"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              <form className="flex items-center gap-3">
                <input
                  className="h-12 flex-1 rounded-2xl border border-transparent bg-white/10 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-emerald-400/70"
                  placeholder="Opowiedz o kolejnej sekcji…"
                />
                <button
                  type="button"
                  className="h-12 rounded-2xl bg-emerald-400/90 px-4 text-sm font-medium text-slate-900 transition hover:bg-emerald-300"
                >
                  Wyślij
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Canvas buildera */}
        <section className="flex flex-1 flex-col gap-6 bg-slate-950/95 px-8 py-10">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
                Shopable Builder
              </p>
              <h2 className="text-3xl font-semibold">
                Billboard projektu landing page
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-white/40">
                Resetuj
              </button>
              <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-emerald-200">
                Podgląd
              </button>
            </div>
          </header>

          <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
            <aside className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-slate-900/40 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Bloki
              </p>
              <div className="flex flex-col gap-3">
                {builderBlocks.map((block) => (
                  <button
                    key={block.id}
                    className="rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3 text-left text-sm font-medium text-white/90 transition hover:border-emerald-400/60 hover:text-emerald-200"
                  >
                    {block.label}
                  </button>
                ))}
              </div>
            </aside>

            <div className="flex flex-col gap-6 rounded-3xl border border-dashed border-white/15 bg-slate-900/30 p-8">
              <div className="rounded-2xl bg-linear-to-br from-emerald-400/20 via-emerald-500/10 to-transparent p-6 text-white">
                <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">
                  Hero section
                </p>
                <h3 className="mt-3 text-4xl font-semibold leading-tight">
                  Tytuł, który od razu tłumaczy korzyść produktu
                </h3>
                <p className="mt-3 text-base text-slate-200">
                  Krótkie zdanie rozwijające obietnicę i kierujące wzrok na CTA
                  poniżej.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  <button className="rounded-full bg-white px-5 py-2 font-semibold text-slate-900">
                    Zacznij budowę
                  </button>
                  <button className="rounded-full border border-white/40 px-5 py-2 text-white/80">
                    Zobacz demo
                  </button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {["Automatyzacja", "Analiza danych", "Integracje"].map(
                  (feature) => (
                    <div
                      key={feature}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                        Funkcja
                      </p>
                      <h4 className="mt-2 text-lg font-semibold">{feature}</h4>
                      <p className="mt-2 text-sm text-slate-300">
                        Krótkie objaśnienie, dlaczego ta funkcja zwiększa
                        konwersję w Twoim lejku.
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
