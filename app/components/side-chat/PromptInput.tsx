"use client";

import { useEffect, useState } from "react";
import { useBuilderContext } from "../../contexts/BuilderContext";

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
  const { selectedElement, isProcessing, getEditor } = useBuilderContext();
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

  // Pobierz nazwę elementu dla badge
  const getElementLabel = () => {
    try {
      // Najpierw spróbuj pobrać aktualnie zaznaczony element bezpośrednio z edytora
      let element = selectedElement;
      const editor = getEditor();

      if (editor) {
        const selected = editor.getSelected();
        const selectedComponent = Array.isArray(selected)
          ? selected[0]
          : selected;

        if (selectedComponent) {
          element = selectedComponent;
        }
      }

      if (!element) {
        return "Cała strona";
      }

      const tagName = element.get?.("tagName") || element.tagName || "element";
      const type = element.get?.("type") || element.type || "";
      const componentName = element.getName?.() || element.name || "";
      const label = element.get?.("label") || element.label || "";

      if (label) {
        return label;
      }

      if (componentName) {
        return componentName;
      }

      if (type && type !== "default") {
        return `${tagName}.${type}`;
      }

      return tagName || "Element";
    } catch (error) {
      console.error("Error getting element label:", error);
      return "Element";
    }
  };

  return (
    <div className="space-y-2">
      {/* Badge kontekstu */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs font-medium text-cyan-800">
          <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-cyan-600"></span>
          {getElementLabel()}
        </span>
      </div>

      <form className="flex items-center gap-3" onSubmit={handleSubmit}>
        <input
          className="h-12 flex-1 rounded-xl border border-gray-300 bg-white px-4 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-gray-400 focus:shadow-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
          placeholder={inputValue ? "" : placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isProcessing}
        />
        <button
          type="submit"
          disabled={isProcessing || !inputValue.trim()}
          className="h-12 rounded-xl bg-cyan-600 px-4 text-sm font-medium text-white transition-all hover:bg-cyan-700 active:scale-[0.98] shadow-sm cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400"
        >
          Wyślij
        </button>
      </form>
    </div>
  );
}
