"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegulaminPage() {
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
              Regulamin
            </h1>

            <div className="space-y-8 text-gray-300 leading-relaxed">
              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  1. Postanowienia ogólne
                </h2>
                <p>
                  Niniejszy Regulamin określa zasady korzystania z platformy
                  Shopable (zwanej dalej "Platformą"), która umożliwia tworzenie
                  i zarządzanie sklepami internetowymi z wykorzystaniem
                  sztucznej inteligencji.
                </p>
                <p className="mt-3">
                  Administratorem Platformy jest Shopable Sp. z o.o. z siedzibą
                  w Polsce. Korzystanie z Platformy oznacza akceptację
                  niniejszego Regulaminu.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  2. Definicje
                </h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong className="text-white">Platforma</strong> - serwis
                    internetowy dostępny pod adresem shopable.pl
                  </li>
                  <li>
                    <strong className="text-white">Użytkownik</strong> - osoba
                    fizyczna, prawna lub jednostka organizacyjna korzystająca z
                    Platformy
                  </li>
                  <li>
                    <strong className="text-white">Konto</strong> - indywidualne
                    konto użytkownika w systemie Platformy
                  </li>
                  <li>
                    <strong className="text-white">Usługa</strong> - usługi
                    świadczone przez Platformę w zakresie tworzenia i
                    zarządzania sklepami internetowymi
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  3. Rejestracja i konto użytkownika
                </h2>
                <p>
                  Aby korzystać z Platformy, użytkownik musi założyć konto,
                  podając prawdziwe dane osobowe. Użytkownik zobowiązuje się do
                  zachowania poufności danych logowania.
                </p>
                <p className="mt-3">
                  Platforma zastrzega sobie prawo do weryfikacji danych
                  użytkownika oraz zawieszenia lub usunięcia konta w przypadku
                  naruszenia Regulaminu.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  4. Usługi i płatności
                </h2>
                <p>
                  Platforma oferuje różne plany subskrypcyjne (START, PRO, MAX)
                  z różnymi limitami i funkcjami. Szczegóły planów dostępne są w
                  sekcji "Cennik".
                </p>
                <p className="mt-3">
                  Płatności są realizowane z góry za wybrany okres rozliczeniowy
                  (miesięczny lub roczny). W przypadku braku płatności, dostęp
                  do Platformy może zostać zawieszony.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  5. Prawa autorskie
                </h2>
                <p>
                  Wszystkie treści, grafiki, kod i inne elementy Platformy są
                  chronione prawem autorskim. Użytkownik otrzymuje licencję na
                  korzystanie z utworzonych przez siebie sklepów.
                </p>
                <p className="mt-3">
                  Użytkownik zachowuje pełne prawa do treści i produktów
                  umieszczonych w swoim sklepie.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  6. Odpowiedzialność
                </h2>
                <p>
                  Platforma nie ponosi odpowiedzialności za treści umieszczone
                  przez użytkowników w ich sklepach. Użytkownik ponosi pełną
                  odpowiedzialność za zgodność treści z obowiązującym prawem.
                </p>
                <p className="mt-3">
                  Platforma nie gwarantuje nieprzerwanego działania serwisu i
                  zastrzega sobie prawo do czasowego zawieszenia usług w celu
                  konserwacji.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  7. Rezygnacja z usługi
                </h2>
                <p>
                  Użytkownik może w każdej chwili zrezygnować z usługi, anulując
                  subskrypcję. W przypadku rezygnacji w trakcie okresu
                  rozliczeniowego, dostęp do Platformy pozostaje aktywny do
                  końca opłaconego okresu.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  8. Postanowienia końcowe
                </h2>
                <p>
                  Platforma zastrzega sobie prawo do zmiany Regulaminu. O
                  zmianach użytkownicy będą informowani z wyprzedzeniem.
                </p>
                <p className="mt-3">
                  W sprawach nieuregulowanych Regulaminem zastosowanie mają
                  przepisy prawa polskiego.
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
