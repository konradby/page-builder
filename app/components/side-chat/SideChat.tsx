import type { LandingPresetId } from "../../landing-presets";
import { ChatHeader } from "./ChatHeader";
import { ChatMessages } from "./ChatMessages";
import { PoweredBy } from "./PoweredBy";
import { PromptInput } from "./PromptInput";
import { useBuilderContext } from "../../contexts/BuilderContext";

type Suggestion = {
  id: LandingPresetId;
  label: string;
  active: boolean;
};

type SideChatProps = {
  suggestions: Suggestion[];
  onSuggestionSelect: (id: LandingPresetId) => void;
};

export function SideChat({ suggestions, onSuggestionSelect }: SideChatProps) {
  const { messages, sendMessage } = useBuilderContext();

  return (
    <section className="flex h-screen flex-col border-b border-gray-200 bg-white px-6 py-6 shadow-sm lg:w-[420px] lg:border-b-0 lg:border-r">
      <div className="shrink-0 pb-4">
        <ChatHeader />
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-hidden min-h-0">
        <div className="flex-1 overflow-y-auto rounded-xl bg-gray-50">
          <ChatMessages messages={messages} />
        </div>

        <div className="space-y-3 shrink-0">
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

          <PromptInput onSend={sendMessage} />
          <PoweredBy />
        </div>
      </div>
    </section>
  );
}
