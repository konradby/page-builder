"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function HomePage() {
  const router = useRouter();
  const [promptValue, setPromptValue] = useState("");
  const [error, setError] = useState("");
  const [showValidationError, setShowValidationError] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const MIN_CHARS = 250;

  const handleCreateFromScratch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedPrompt = promptValue.trim();

    if (trimmedPrompt.length < MIN_CHARS) {
      setError(
        `Opis musi zawierać minimum ${MIN_CHARS} znaków. Wpisałeś ${trimmedPrompt.length} znaków.`
      );
      // Podświetl input na żółto
      setShowValidationError(true);
      setTimeout(() => {
        setShowValidationError(false);
      }, 2000);
      return;
    }

    setError("");
    // Przekieruj do edytora z uniwersalnym szablonem i promptem
    const encodedPrompt = encodeURIComponent(trimmedPrompt);
    router.push(`/ai-editor?variant=universal&prompt=${encodedPrompt}`);
  };

  const handleUseTemplate = () => {
    router.push("/choose-template");
  };

  const charCount = promptValue.trim().length;
  const isValid = charCount >= MIN_CHARS;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      {/* Gradient Background with Noise Texture */}
      <div className="fixed inset-0 bg-gradient-to-b from-slate-950 via-purple-950/50 to-orange-950/30 -z-10" />
      <div
        className="fixed inset-0 opacity-[0.03] -z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛍️</span>
            <span className="text-xl font-bold text-white">Shopable</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-gray-300 hover:text-white transition-colors cursor-pointer text-sm"
            >
              Cennik
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-gray-300 hover:text-white transition-colors cursor-pointer text-sm"
            >
              Jak to działa
            </button>
            <button className="px-4 py-2 text-sm text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer">
              Zaloguj się
            </button>
            <button className="px-4 py-2 text-sm text-white bg-black hover:bg-gray-900 rounded-lg transition-colors cursor-pointer">
              Rozpocznij
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - 100vh */}
      <section className="flex h-screen items-center justify-center px-6 pt-20">
        <div className="w-full max-w-4xl mx-auto">
          {/* Hero Content */}
          <div className="text-center mb-10">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 tracking-tight">
              Stwórz swój sklep z AI w Shopable
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
              Twórz sklepy internetowe poprzez rozmowę z AI
            </p>
          </div>

          {/* Wyspa z inputem w stylu Lovable */}
          <div className="bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-6">
            <form onSubmit={handleCreateFromScratch} className="space-y-6">
              <div className="relative">
                {showValidationError && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="text-xs font-medium text-yellow-500 transition-colors">
                      Uzupełnij
                    </span>
                  </div>
                )}
                <textarea
                  value={promptValue}
                  onChange={(e) => {
                    setPromptValue(e.target.value);
                    setError("");
                    setShowValidationError(false);
                  }}
                  placeholder="Poproś Shopable, aby stworzył sklep internetowy, który..."
                  rows={4}
                  className={`w-full px-4 py-4 pt-8 text-base text-white placeholder:text-gray-500 bg-transparent border-0 rounded-xl focus:outline-none transition-all resize-none ${
                    showValidationError ? "ring-2 ring-yellow-500/50" : ""
                  }`}
                />
                <div className="mt-2 flex items-center justify-end text-xs">
                  <div className="flex items-center gap-2">
                    {error && (
                      <span
                        className={`text-xs font-medium transition-colors ${
                          showValidationError
                            ? "text-yellow-500"
                            : "text-gray-500"
                        }`}
                      >
                        {error}
                      </span>
                    )}
                    <span
                      className={`text-xs transition-colors ${
                        showValidationError
                          ? "text-yellow-500 font-medium"
                          : "text-gray-500"
                      }`}
                    >
                      {charCount} / {MIN_CHARS}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium rounded-xl transition-all cursor-pointer backdrop-blur-sm"
                >
                  Stwórz od zera
                </button>
                <button
                  type="button"
                  onClick={handleUseTemplate}
                  className="flex-1 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 text-white text-sm font-medium rounded-xl hover:from-cyan-700 hover:to-purple-700 transition-all cursor-pointer"
                >
                  Wybierz szablon
                </button>
              </div>
            </form>
          </div>

          {/* Features */}
          <div className="hidden grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold text-white mb-2">Szybko</h3>
              <p className="text-gray-400">
                Stwórz profesjonalny sklep w kilka minut
              </p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Elastycznie
              </h3>
              <p className="text-gray-400">Edytuj każdy element wizualnie</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-lg font-semibold text-white mb-2">Z AI</h3>
              <p className="text-gray-400">
                Wykorzystaj moc sztucznej inteligencji
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-24 px-6 bg-slate-900 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Cennik
            </h2>
            <p className="text-xl text-gray-400">
              Wybierz plan dopasowany do Twoich potrzeb
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* START */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 hover:border-cyan-500/50 transition-all">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">START</h3>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-white">0 zł</span>
                  <span className="text-gray-400">/miesiąc</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-gray-300">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>1 projekt</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Podstawowe funkcje AI</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Wsparcie społeczności</span>
                </li>
              </ul>
              <button
                onClick={handleUseTemplate}
                className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all cursor-pointer"
              >
                Rozpocznij
              </button>
            </div>

            {/* PRO */}
            <div className="bg-gradient-to-br from-cyan-600/20 to-purple-600/20 backdrop-blur-xl rounded-3xl border-2 border-cyan-500/50 p-8 hover:border-cyan-400 transition-all transform hover:scale-105 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 text-white text-xs font-bold px-4 py-1 rounded-full">
                  NAJPOPULARNIEJSZE
                </span>
              </div>
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">PRO</h3>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-white">99 zł</span>
                  <span className="text-gray-300">/miesiąc</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-gray-200">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Nielimitowane projekty</span>
                </li>
                <li className="flex items-start gap-3 text-gray-200">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Zaawansowane funkcje AI</span>
                </li>
                <li className="flex items-start gap-3 text-gray-200">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Priorytetowe wsparcie</span>
                </li>
                <li className="flex items-start gap-3 text-gray-200">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Eksport kodu źródłowego</span>
                </li>
              </ul>
              <button
                onClick={handleUseTemplate}
                className="w-full py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-semibold rounded-xl hover:from-cyan-700 hover:to-purple-700 transition-all shadow-lg cursor-pointer"
              >
                Wybierz PRO
              </button>
            </div>

            {/* MAX */}
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 hover:border-cyan-500/50 transition-all">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">MAX</h3>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-white">299 zł</span>
                  <span className="text-gray-400">/miesiąc</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-gray-300">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Wszystko z PRO</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Dedykowany account manager</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Custom integracje</span>
                </li>
                <li className="flex items-start gap-3 text-gray-300">
                  <svg
                    className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>SLA 99.9%</span>
                </li>
              </ul>
              <button
                onClick={handleUseTemplate}
                className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all cursor-pointer"
              >
                Wybierz MAX
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="py-24 px-6 bg-slate-800/50 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Jak to działa?
            </h2>
            <p className="text-xl text-gray-400">
              Prosty proces w trzech krokach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-600 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                1
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Opisz swoją wizję
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Wpisz szczegółowy opis swojego sklepu lub wybierz gotowy
                szablon. Nasza AI zrozumie Twoje potrzeby i stworzy
                profesjonalny sklep.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-600 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                2
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Edytuj z pomocą AI
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Użyj naturalnego języka, aby modyfikować każdy element sklepu.
                AI automatycznie wprowadzi zmiany zgodnie z Twoimi instrukcjami.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-600 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                3
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Publikuj i ciesz się
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Gdy wszystko jest gotowe, opublikuj swój sklep. Możesz
                kontynuować edycję w dowolnym momencie.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-slate-800/50 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Często zadawane pytania
            </h2>
            <p className="text-xl text-gray-400">
              Odpowiedzi na najczęstsze pytania
            </p>
          </div>

          <div className="space-y-4">
            <details className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer">
              <summary className="flex items-center justify-between text-white font-semibold text-lg cursor-pointer list-none">
                <span>Jak działa tworzenie sklepu z AI?</span>
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Wystarczy opisać swoją wizję sklepu w języku naturalnym. Nasza
                AI zrozumie Twoje potrzeby i automatycznie stworzy profesjonalny
                sklep internetowy z wszystkimi niezbędnymi sekcjami i funkcjami.
              </p>
            </details>

            <details className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer">
              <summary className="flex items-center justify-between text-white font-semibold text-lg cursor-pointer list-none">
                <span>Czy mogę edytować sklep po jego utworzeniu?</span>
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Tak! Możesz edytować każdy element sklepu w dowolnym momencie.
                Wystarczy opisać zmiany, które chcesz wprowadzić, a AI
                automatycznie je zastosuje.
              </p>
            </details>

            <details className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer">
              <summary className="flex items-center justify-between text-white font-semibold text-lg cursor-pointer list-none">
                <span>Ile czasu zajmuje stworzenie sklepu?</span>
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Tworzenie podstawowego sklepu zajmuje zaledwie kilka minut. Po
                wprowadzeniu opisu, AI generuje gotowy sklep, który możesz od
                razu dostosować do swoich potrzeb.
              </p>
            </details>

            <details className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer">
              <summary className="flex items-center justify-between text-white font-semibold text-lg cursor-pointer list-none">
                <span>Czy mogę użyć własnej domeny?</span>
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Tak, wszystkie plany oferują możliwość podpięcia własnej domeny.
                W planie PRO i MAX otrzymujesz również pomoc w konfiguracji DNS.
              </p>
            </details>

            <details className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer">
              <summary className="flex items-center justify-between text-white font-semibold text-lg cursor-pointer list-none">
                <span>Jakie metody płatności są obsługiwane?</span>
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Sklepy stworzone w Shopable obsługują wszystkie popularne metody
                płatności, w tym karty kredytowe, przelewy bankowe, PayPal, BLIK
                i inne. Integracje są konfigurowane automatycznie.
              </p>
            </details>

            <details className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 cursor-pointer">
              <summary className="flex items-center justify-between text-white font-semibold text-lg cursor-pointer list-none">
                <span>Czy mogę zmienić plan w późniejszym czasie?</span>
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-gray-300 leading-relaxed">
                Oczywiście! Możesz zmienić plan w dowolnym momencie. Upgrade
                następuje natychmiast, a downgrade na koniec bieżącego okresu
                rozliczeniowego.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 bg-slate-800/50 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Co mówią nasi użytkownicy
            </h2>
            <p className="text-xl text-gray-400">
              Zobacz opinie zadowolonych klientów
            </p>
          </div>

          <div className="relative">
            {/* Testimonials Carousel */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentTestimonial * 100}%)`,
                }}
              >
                {[
                  {
                    name: "Anna Kowalska",
                    role: "Właścicielka sklepu z biżuterią",
                    content:
                      "Shopable pozwoliło mi stworzyć profesjonalny sklep w zaledwie 15 minut! AI zrozumiało moją wizję i stworzyło dokładnie to, czego potrzebowałam. Polecam każdemu!",
                    rating: 5,
                  },
                  {
                    name: "Marek Nowak",
                    role: "Założyciel marki odzieżowej",
                    content:
                      "Jako osoba bez doświadczenia technicznego, myślałem że stworzenie sklepu będzie koszmarem. Shopable sprawiło, że było to przyjemnością. Edycja przez chat z AI to rewolucja!",
                    rating: 5,
                  },
                  {
                    name: "Katarzyna Wiśniewska",
                    role: "E-commerce Manager",
                    content:
                      "Używam Shopable do zarządzania kilkoma sklepami. Integracje działają bezproblemowo, a możliwość szybkiej edycji przez AI oszczędza mi godziny pracy każdego tygodnia.",
                    rating: 5,
                  },
                  {
                    name: "Tomasz Zieliński",
                    role: "Właściciel sklepu z elektroniką",
                    content:
                      "Najlepsza inwestycja w moim biznesie. Sklep wygląda profesjonalnie, działa szybko, a klienci są zadowoleni. Wsparcie techniczne również na najwyższym poziomie.",
                    rating: 5,
                  },
                  {
                    name: "Magdalena Szymańska",
                    role: "Freelancer - sprzedaż online",
                    content:
                      "Przeszłam z innej platformy do Shopable i nie żałuję. AI pomaga mi dostosować sklep do każdego klienta w kilka minut. To oszczędza mi tygodnie pracy!",
                    rating: 5,
                  },
                ].map((testimonial, index) => (
                  <div
                    key={index}
                    className="min-w-full px-4 md:px-8 flex-shrink-0"
                  >
                    <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 md:p-12 text-center">
                      <div className="flex justify-center gap-1 mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-6 h-6 text-yellow-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-3xl mx-auto">
                        "{testimonial.content}"
                      </p>
                      <div>
                        <p className="text-white font-semibold text-lg">
                          {testimonial.name}
                        </p>
                        <p className="text-gray-400 text-sm mt-1">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {[...Array(5)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentTestimonial === index
                      ? "w-8 bg-cyan-500"
                      : "w-2 bg-gray-600 hover:bg-gray-500"
                  }`}
                  aria-label={`Przejdź do opinii ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() =>
                setCurrentTestimonial((prev) => (prev - 1 + 5) % 5)
              }
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition-all cursor-pointer backdrop-blur-sm"
              aria-label="Poprzednia opinia"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() => setCurrentTestimonial((prev) => (prev + 1) % 5)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition-all cursor-pointer backdrop-blur-sm"
              aria-label="Następna opinia"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Stopka */}
      <footer className="py-8 border-t border-white/10 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex items-center gap-6">
                <a
                  href="/regulamin"
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  Regulamin
                </a>
                <a
                  href="/polityka-prywatnosci"
                  className="text-sm text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  Polityka prywatności
                </a>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400">
                <a
                  href="tel:+48123456789"
                  className="hover:text-cyan-400 transition-colors cursor-pointer flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>+48 123 456 789</span>
                  <span className="text-xs text-gray-500">(8-15)</span>
                </a>
                <a
                  href="mailto:kontakt@shopable.pl"
                  className="hover:text-cyan-400 transition-colors cursor-pointer flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>kontakt@shopable.pl</span>
                </a>
              </div>
            </div>
            <a
              href="https://shopable.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 tracking-wider hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Powered by Shopable
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
