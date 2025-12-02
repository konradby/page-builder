import type { LandingPresetId } from "../landing-presets";

type ChatMessage = {
  id: number;
  author: string;
  content: string;
  timestamp: string;
  assistant: boolean;
};

type Suggestion = {
  id: LandingPresetId;
  label: string;
  active: boolean;
};

type SideChatProps = {
  chatHistory: ChatMessage[];
  suggestions: Suggestion[];
  onSuggestionSelect: (id: LandingPresetId) => void;
};

export function SideChat({
  chatHistory,
  suggestions,
  onSuggestionSelect,
}: SideChatProps) {
  return (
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
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  type="button"
                  aria-pressed={suggestion.active}
                  onClick={() => onSuggestionSelect(suggestion.id)}
                  className={`rounded-full border px-4 py-2 text-xs transition ${
                    suggestion.active
                      ? "border-emerald-400/80 bg-emerald-400/10 text-emerald-100"
                      : "border-white/20 text-white hover:border-emerald-400/60 hover:text-emerald-200"
                  }`}
                >
                  {suggestion.label}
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
  );
}
