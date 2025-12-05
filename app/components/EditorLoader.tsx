export function EditorLoader() {
  return (
    <div className="absolute inset-0 z-[9999] flex items-center justify-center bg-white/10 backdrop-blur-[2px] transition-all duration-500">
      {/* Center loader */}
      <div className="relative z-10 bg-white/95 backdrop-blur-sm px-8 py-6 rounded-2xl shadow-2xl border border-white/60">
        <div className="flex items-center gap-4">
          <svg
            className="animate-spin h-6 w-6 text-gray-900"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span className="text-base font-semibold text-gray-800 tracking-wide">
            Generowanie widoku...
          </span>
        </div>
      </div>
    </div>
  );
}
