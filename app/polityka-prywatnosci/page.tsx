"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PolitykaPrywatnosciPage() {
  const router = useRouter();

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
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="text-2xl">🛍️</span>
            <span className="text-xl font-bold text-white">Shopable</span>
          </Link>
          <div className="flex items-center gap-6">
            <button
              onClick={() => router.push("/")}
              className="px-4 py-2 text-sm text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              Powrót
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Polityka prywatności
            </h1>

            <div className="space-y-8 text-gray-300 leading-relaxed">
              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  1. Informacje ogólne
                </h2>
                <p>
                  Niniejsza Polityka Prywatności określa zasady przetwarzania
                  danych osobowych użytkowników Platformy Shopable (zwanej dalej
                  "Platformą").
                </p>
                <p className="mt-3">
                  Administratorem danych osobowych jest Shopable Sp. z o.o. z
                  siedzibą w Polsce. W sprawach dotyczących ochrony danych
                  osobowych można kontaktować się pod adresem:
                  privacy@shopable.pl
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  2. Zakres zbieranych danych
                </h2>
                <p>Platforma zbiera następujące dane osobowe:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                  <li>
                    <strong className="text-white">Dane rejestracyjne:</strong>{" "}
                    imię, nazwisko, adres e-mail, hasło
                  </li>
                  <li>
                    <strong className="text-white">Dane płatnicze:</strong>{" "}
                    informacje niezbędne do realizacji płatności (przetwarzane
                    przez zewnętrznego operatora płatności)
                  </li>
                  <li>
                    <strong className="text-white">Dane techniczne:</strong>{" "}
                    adres IP, typ przeglądarki, system operacyjny, data i czas
                    logowania
                  </li>
                  <li>
                    <strong className="text-white">Dane użytkowania:</strong>{" "}
                    informacje o korzystaniu z Platformy, w tym historię
                    interakcji z AI
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  3. Cel przetwarzania danych
                </h2>
                <p>Dane osobowe są przetwarzane w następujących celach:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                  <li>Świadczenie usług Platformy</li>
                  <li>Obsługa płatności i rozliczeń</li>
                  <li>Komunikacja z użytkownikiem</li>
                  <li>
                    Dostosowanie funkcjonalności Platformy do potrzeb
                    użytkownika
                  </li>
                  <li>Wypełnienie obowiązków prawnych</li>
                  <li>
                    Marketing własnych produktów i usług (za zgodą użytkownika)
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  4. Podstawa prawna przetwarzania
                </h2>
                <p>Przetwarzanie danych osobowych odbywa się na podstawie:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                  <li>
                    Wykonania umowy o świadczenie usług (art. 6 ust. 1 lit. b
                    RODO)
                  </li>
                  <li>Obowiązku prawnego (art. 6 ust. 1 lit. c RODO)</li>
                  <li>
                    Prawnie uzasadnionego interesu administratora (art. 6 ust. 1
                    lit. f RODO)
                  </li>
                  <li>Zgody użytkownika (art. 6 ust. 1 lit. a RODO)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  5. Okres przechowywania danych
                </h2>
                <p>
                  Dane osobowe są przechowywane przez okres niezbędny do
                  realizacji celów, dla których zostały zebrane, lub przez okres
                  wymagany przepisami prawa.
                </p>
                <p className="mt-3">
                  Po zakończeniu okresu przechowywania, dane są usuwane lub
                  anonimizowane w sposób uniemożliwiający identyfikację osoby.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  6. Udostępnianie danych
                </h2>
                <p>
                  Dane osobowe mogą być udostępniane następującym kategoriom
                  odbiorców:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                  <li>Dostawcom usług IT i hostingowych</li>
                  <li>Operatorom płatności</li>
                  <li>Dostawcom narzędzi analitycznych</li>
                  <li>
                    Organom państwowym na podstawie obowiązujących przepisów
                    prawa
                  </li>
                </ul>
                <p className="mt-3">
                  Platforma nie sprzedaje danych osobowych użytkowników osobom
                  trzecim.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  7. Prawa użytkownika
                </h2>
                <p>Użytkownik ma prawo do:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                  <li>Dostępu do swoich danych osobowych</li>
                  <li>Sprostowania nieprawidłowych danych</li>
                  <li>Usunięcia danych ("prawo do bycia zapomnianym")</li>
                  <li>Ograniczenia przetwarzania danych</li>
                  <li>Przenoszenia danych</li>
                  <li>Wniesienia sprzeciwu wobec przetwarzania</li>
                  <li>Wniesienia skargi do organu nadzorczego (UODO)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  8. Pliki cookies
                </h2>
                <p>
                  Platforma wykorzystuje pliki cookies w celu zapewnienia
                  prawidłowego działania serwisu oraz analizy ruchu. Użytkownik
                  może zarządzać ustawieniami cookies w swojej przeglądarce.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  9. Bezpieczeństwo danych
                </h2>
                <p>
                  Platforma stosuje odpowiednie środki techniczne i
                  organizacyjne w celu ochrony danych osobowych przed
                  nieuprawnionym dostępem, utratą, zniszczeniem lub modyfikacją.
                </p>
                <p className="mt-3">
                  Dane są przechowywane na zabezpieczonych serwerach z
                  szyfrowaniem połączeń SSL/TLS.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  10. Zmiany w polityce prywatności
                </h2>
                <p>
                  Platforma zastrzega sobie prawo do wprowadzania zmian w
                  Polityce Prywatności. O istotnych zmianach użytkownicy będą
                  informowani z wyprzedzeniem.
                </p>
                <p className="mt-3">
                  Data ostatniej aktualizacji:{" "}
                  {new Date().toLocaleDateString("pl-PL")}
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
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
                Powrót do strony głównej
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
