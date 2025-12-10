import { useEffect, useRef } from "react";
import type { Message } from "../types";
import { MessageItem } from "./MessageItem";

interface MessageListProps {
  messages: Message[];
}

/**
 * MessageList
 */
export function MessageList({ messages }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      className="flex-1 overflow-y-auto custom-scrollbar scroll-smooth"
      data-testid="message-list"
    >
      <div className="flex flex-col items-center py-10">
        <div className="w-full max-w-[800px] flex flex-col gap-8">
          {messages.map((message) => (
            <MessageItem
              key={message.id}
              message={message}
            />
          ))}
          <div
            ref={messagesEndRef}
            className="h-4"
          />
        </div>
      </div>
    </div>
  );
}
