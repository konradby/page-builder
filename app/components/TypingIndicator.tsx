export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 rounded-xl bg-gray-100 p-4 text-gray-500 w-fit">
      <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
      <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
      <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
    </div>
  );
}
