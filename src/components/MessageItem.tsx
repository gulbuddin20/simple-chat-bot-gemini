import type { Message } from "../types";
import ReactMarkdown from "react-markdown";

interface MessageItemProps {
  message: Message;
}

/**
 * Individual message component
 */
export function MessageItem({ message }: MessageItemProps) {
  const isUser = message.sender === "user";

  if (isUser) {
    // User message - small pill on the RIGHT
    return (
      <div
        className="flex w-full justify-end"
        data-testid="message-item"
      >
        <div
          className="bg-gemini-surface-light text-gemini-text-primary-light rounded-[28px] px-6 py-3.5 shadow-sm hover:shadow-md transition-shadow duration-200"
          style={{ padding: "10px" }}
        >
          <p className="whitespace-pre-wrap text-[0.95rem] leading-relaxed">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  // AI message - icon + text on the LEFT, no bubble
  return (
    <div
      className="flex w-full gap-5"
      data-testid="message-item"
    >
      {/* Gemini Sparkle Icon */}
      <div className="shrink-0 mt-1">
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 4L14.1213 9.87868L20 12L14.1213 14.1213L12 20L9.87868 14.1213L4 12L9.87868 9.87868L12 4Z"
            fill="url(#paint0_linear)"
            stroke="none"
          />
          <defs>
            <linearGradient
              id="paint0_linear"
              x1="12"
              y1="4"
              x2="12"
              y2="20"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4285F4" />
              <stop
                offset="0.5"
                stopColor="#9B72CB"
              />
              <stop
                offset="1"
                stopColor="#D96570"
              />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* AI Response - Plain text, no bubble */}
      <div className="flex-1 text-gemini-text-primary-light pt-0.5">
        <div className="prose prose-slate max-w-none prose-p:my-4 prose-p:leading-relaxed prose-p:text-[0.95rem] prose-pre:bg-[#f0f4f9] prose-pre:rounded-xl prose-pre:border prose-pre:border-gray-200 prose-code:text-sm prose-headings:font-semibold prose-headings:text-[#1f1f1f] prose-ul:my-3 prose-ol:my-3 prose-li:my-1">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
