"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [promptValue, setPromptValue] = useState("");
  const [error, setError] = useState("");

  const MIN_CHARS = 250;

  const handleCreateFromScratch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedPrompt = promptValue.trim();

    if (trimmedPrompt.length < MIN_CHARS) {
      setError(
        `Opis musi zawierać minimum ${MIN_CHARS} znaków. Wpisałeś ${trimmedPrompt.length} znaków.`
      );
      return;
    }

    setError("");
    // Przekieruj do edytora z uniwersalnym szablonem i promptem
    const encodedPrompt = encodeURIComponent(trimmedPrompt);
    router.push(`/ai-editor?variant=universal&prompt=${encodedPrompt}`);
  };

  const handleModifyTemplate = () => {
    router.push("/choose-template");
  };

  const charCount = promptValue.trim().length;
  const isValid = charCount >= MIN_CHARS;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-cyan-200 via-emerald-200 to-white">
      <div className="w-full max-w-4xl px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Stwórz swoją stronę
            <br />
            <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
              w kilka sekund
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            Opisz swoją wizję, a my stworzymy dla Ciebie profesjonalną stronę
            internetową
          </p>
        </div>

        {/* Opcje */}
        <div className="space-y-6">
          {/* Opcja 1: Opisz swój szablon od zera */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Opisz swój szablon od zera
            </h2>
            <p className="text-gray-600 mb-6">
              Wpisz szczegółowy opis swojej strony (minimum {MIN_CHARS} znaków)
            </p>
            <form onSubmit={handleCreateFromScratch} className="space-y-4">
              <div className="relative">
                <textarea
                  value={promptValue}
                  onChange={(e) => {
                    setPromptValue(e.target.value);
                    setError("");
                  }}
                  placeholder="Opisz szczegółowo swoją stronę internetową: jaki to sklep, jakie produkty sprzedajesz, jaki styl preferujesz, jakie sekcje chcesz mieć..."
                  rows={6}
                  className="w-full px-6 py-4 text-base text-gray-900 placeholder:text-gray-400 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all resize-none"
                />
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span
                    className={
                      isValid ? "text-gray-500" : "text-red-500 font-medium"
                    }
                  >
                    {charCount} / {MIN_CHARS} znaków
                  </span>
                  {error && (
                    <span className="text-red-500 text-xs">{error}</span>
                  )}
                </div>
              </div>
              <button
                type="submit"
                disabled={!isValid}
                className="w-full py-5 bg-gradient-to-r from-cyan-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:from-cyan-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg"
              >
                Stwórz od zera
              </button>
            </form>
          </div>

          {/* Opcja 2: Zmodyfikuj gotowy szablon */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Zmodyfikuj gotowy szablon
            </h2>
            <p className="text-gray-600 mb-6">
              Wybierz jeden z gotowych szablonów i dostosuj go do swoich potrzeb
            </p>
            <button
              onClick={handleModifyTemplate}
              className="w-full py-5 bg-white border-2 border-cyan-600 text-cyan-600 text-lg font-semibold rounded-xl hover:bg-cyan-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              Wybierz szablon
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Szybko</h3>
            <p className="text-gray-600">
              Stwórz profesjonalną stronę w kilka minut
            </p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Elastycznie
            </h3>
            <p className="text-gray-600">Edytuj każdy element wizualnie</p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Z AI</h3>
            <p className="text-gray-600">
              Wykorzystaj moc sztucznej inteligencji
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
