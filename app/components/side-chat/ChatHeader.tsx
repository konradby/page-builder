"use client";

import { useRouter } from "next/navigation";

export function ChatHeader() {
  const router = useRouter();

  return (
    <header className="mb-6 flex flex-col gap-3">
      <button
        onClick={() => router.push("/choose-template")}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors self-start cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
        Powrót (szablony)
      </button>
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-semibold text-gray-900 tracking-tight">
          Shopable Creator
        </h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Stwórz swój własny sklep przy użyciu AI w kilka minut
        </p>
      </div>
    </header>
  );
}
