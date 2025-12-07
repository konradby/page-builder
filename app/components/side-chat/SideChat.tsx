import { useState, useMemo } from "react";
import { ChatHeader } from "./ChatHeader";
import { ChatMessages } from "./ChatMessages";
import { PoweredBy } from "./PoweredBy";
import { PromptInput } from "./PromptInput";
import { useBuilderContext } from "../../contexts/BuilderContext";

const PROMPT_SUGGESTIONS = [
  "Zmień kolorystykę na ciemną",
  "Dodaj sekcję z produktami",
  "Zwiększ rozmiar nagłówka głównego",
  "Dodaj sekcję z opiniami klientów",
  "Zmień kolor przycisków na niebieski",
  "Dodaj formularz kontaktowy",
  "Usuń stopkę",
  "Dodaj sekcję z promocjami",
  "Zmień font na bardziej nowoczesny",
  "Dodaj sekcję z najczęściej zadawanymi pytaniami",
  "Zmień tło na gradient",
  "Dodaj sekcję z newsletterem",
  "Zwiększ odstępy między sekcjami",
  "Dodaj animacje do przycisków",
  "Zmień układ na dwukolumnowy",
];

// Funkcja do losowania 3 unikalnych podpowiedzi
function getRandomSuggestions(
  suggestions: string[],
  count: number = 3
): string[] {
  const shuffled = [...suggestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

type SideChatProps = {
  onPromptSelect?: (prompt: string) => void;
};

export function SideChat({ onPromptSelect }: SideChatProps) {
  const { messages, sendMessage } = useBuilderContext();
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [suggestionKey, setSuggestionKey] = useState(0); // Klucz do wymuszenia re-renderu

  // Losuj 3 podpowiedzi - zmienia się gdy zmienia się suggestionKey
  const displayedSuggestions = useMemo(
    () => getRandomSuggestions(PROMPT_SUGGESTIONS, 3),
    [suggestionKey]
  );

  const handlePromptClick = (prompt: string) => {
    setSelectedPrompt(prompt);
    // Automatycznie wyślij wiadomość po kliknięciu w podpowiedź
    if (sendMessage) {
      sendMessage(prompt);
      // Losuj nowe podpowiedzi po wysłaniu
      setSuggestionKey((prev) => prev + 1);
      setSelectedPrompt(null);
    }
  };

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
              {displayedSuggestions.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  aria-pressed={selectedPrompt === prompt}
                  onClick={() => handlePromptClick(prompt)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                    selectedPrompt === prompt
                      ? "border-cyan-400 bg-cyan-100 text-cyan-900 shadow-sm"
                      : "border-gray-300 bg-white text-gray-700 hover:border-cyan-400 hover:bg-cyan-50 hover:shadow-sm"
                  }`}
                >
                  {prompt}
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
