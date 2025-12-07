"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Ignoruj wpisany input i przejdź do wyboru szablonu
    router.push("/choose-template");
  };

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

        {/* Input Section - Wielka wyspa */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Opisz swoją stronę internetową..."
                className="w-full px-6 py-5 text-lg text-gray-900 placeholder:text-gray-400 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-cyan-600 to-purple-600 text-white text-lg font-semibold rounded-xl hover:from-cyan-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              Rozpocznij
            </button>
          </form>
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
