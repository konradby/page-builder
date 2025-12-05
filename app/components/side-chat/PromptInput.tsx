"use client";

import { useState, useEffect } from "react";

const SUGGESTIONS = [
  "Zmień kolorystykę na ciemną",
  "Dodaj sekcję z produktem",
  "Usuń adres email ze stopki",
  'Zmień napis w głównej sekcji na "Jesienna kolekcja"',
  "Dodaj opinie zadowolonych klientów",
  "Dodaj formularz kontaktowy na dole",
];

interface PromptInputProps {
  onSend?: (message: string) => void;
}

export function PromptInput({ onSend }: PromptInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [placeholder, setPlaceholder] = useState("");
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // Don't animate if user is typing
    if (inputValue) return;

    const currentSuggestion = SUGGESTIONS[suggestionIndex];

    const timeout = setTimeout(
      () => {
        if (isPaused) {
          setIsPaused(false);
          setIsDeleting(true);
          return;
        }

        if (!isDeleting) {
          // Typing
          if (charIndex < currentSuggestion.length) {
            setPlaceholder((prev) => prev + currentSuggestion[charIndex]);
            setCharIndex((prev) => prev + 1);
          } else {
            // Finished typing, pause before deleting
            setIsPaused(true);
          }
        } else {
          // Deleting
          if (charIndex > 0) {
            setPlaceholder((prev) => prev.slice(0, -1));
            setCharIndex((prev) => prev - 1);
          } else {
            // Finished deleting, move to next suggestion
            setIsDeleting(false);
            setSuggestionIndex((prev) => (prev + 1) % SUGGESTIONS.length);
          }
        }
      },
      isPaused ? 2000 : isDeleting ? 30 : 50
    ); // Paused: 2s, Deleting: 30ms, Typing: 50ms

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, isPaused, suggestionIndex, inputValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && onSend) {
      onSend(inputValue);
      setInputValue("");
    }
  };

  return (
    <form className="flex items-center gap-3" onSubmit={handleSubmit}>
      <input
        className="h-12 flex-1 rounded-xl border border-gray-300 bg-white px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-gray-400 focus:shadow-sm"
        placeholder={inputValue ? "" : placeholder}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        type="submit"
        className="h-12 rounded-xl bg-gray-900 px-4 text-sm font-medium text-white transition-all hover:bg-gray-800 active:scale-[0.98] shadow-sm"
      >
        Wyślij
      </button>
    </form>
  );
}
