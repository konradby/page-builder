export type ChatMessage = {
  id: number;
  author: string;
  content: string;
  timestamp: string;
  assistant: boolean;
};

type ChatMessagesProps = {
  messages: ChatMessage[];
};

export function ChatMessages({ messages }: ChatMessagesProps) {
  return (
    <div className="space-y-4 overflow-y-auto rounded-xl bg-gray-50 p-4">
      {messages.map((message) => (
        <article
          key={message.id}
          className={`rounded-xl p-4 text-sm leading-relaxed ${
            message.assistant
              ? "bg-gray-100 text-gray-800"
              : "bg-white text-gray-900 shadow-sm"
          }`}
        >
          <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-widest text-gray-500">
            <span>{message.author}</span>
            <time className="text-gray-400">{message.timestamp}</time>
          </div>
          <p>{message.content}</p>
        </article>
      ))}
    </div>
  );
}
