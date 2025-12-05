import { useEffect, useRef } from "react";
import { Spinner } from "./Spinner";

export type ChatMessage = {
  id: number;
  author: string;
  content: string;
  timestamp: string;
  assistant: boolean;
  isLoading?: boolean;
};

type ChatMessagesProps = {
  messages: ChatMessage[];
};

export function ChatMessages({ messages }: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="space-y-4 p-4">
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
          <div className="flex items-center gap-2">
            <p>{message.content}</p>
            {message.isLoading && <Spinner />}
          </div>
        </article>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
