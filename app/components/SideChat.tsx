import type { LandingPresetId } from "../landing-presets";
import { ChatHeader } from "./ChatHeader";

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
    <section className="flex h-1/2 flex-col border-b border-gray-200 bg-white px-6 py-6 shadow-sm lg:h-auto lg:w-[420px] lg:border-b-0 lg:border-r">
      <ChatHeader />

      <div className="flex flex-1 flex-col gap-4 overflow-hidden">
        <div className="space-y-4 overflow-y-auto rounded-xl bg-gray-50 p-4">
          {chatHistory.map((message) => (
            <article
              key={message.id}
              className={`rounded-xl p-4 text-sm leading-relaxed ${
                message.assistant
                  ? "bg-gray-100 text-gray-800"
                  : "bg-white text-gray-900 shadow-sm"
              }`}
            >
              <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-widest text-gray-500">
                <span>{message.author}</span>
                <time className="text-gray-400">{message.timestamp}</time>
              </div>
              <p>{message.content}</p>
            </article>
          ))}
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
              Podpowiedzi
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  type="button"
                  aria-pressed={suggestion.active}
                  onClick={() => onSuggestionSelect(suggestion.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    suggestion.active
                      ? "border-gray-400 bg-gray-200 text-gray-900 shadow-sm"
                      : "border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50 hover:shadow-sm"
                  }`}
                >
                  {suggestion.label}
                </button>
              ))}
            </div>
          </div>

          <form className="flex items-center gap-3">
            <input
              className="h-12 flex-1 rounded-xl border border-gray-300 bg-white px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-gray-400 focus:shadow-sm"
              placeholder="Opowiedz o kolejnej sekcji…"
            />
            <button
              type="button"
              className="h-12 rounded-xl bg-gray-900 px-4 text-sm font-medium text-white transition-all hover:bg-gray-800 active:scale-[0.98] shadow-sm"
            >
              Wyślij
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
