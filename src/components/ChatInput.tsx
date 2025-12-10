import {
  useState,
  type FormEvent,
  type KeyboardEvent,
  useRef,
  useEffect,
} from "react";

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  isDisabled: boolean;
  isCentered?: boolean;
}

export function ChatInput({
  onSendMessage,
  isDisabled,
  isCentered = false,
}: ChatInputProps) {
  const [inputValue, setInputValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        200
      )}px`;
    }
  }, [inputValue]);

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;

    onSendMessage(trimmedValue);
    setInputValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div
      className="w-full shrink-0 px-4 bg-transparent z-10 flex justify-center pt-4 pb-8"
      data-testid="chat-input-form"
    >
      <div className="w-full max-w-[800px] relative">
        <div
          className={`text-center transition-all duration-500 ease-out overflow-hidden ${
            isCentered ? "opacity-100 max-h-96 mb-12" : "opacity-0 max-h-0 mb-0"
          }`}
        >
          <h1 className="text-5xl sm:text-6xl font-medium tracking-tight mb-3 gemini-gradient-text">
            Hello, User
          </h1>
          <h2 className="text-5xl sm:text-6xl font-normal text-[#444746] tracking-tight opacity-90">
            How can I help you today?
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className={`
            relative flex items-center gap-2 px-5 py-3 rounded-[32px] 
            bg-gemini-surface-light shadow-gemini-input
            transition-all duration-200 ease-in-out
            ${isFocused ? "bg-white shadow-md" : ""}
            ${isDisabled ? "opacity-70 cursor-not-allowed" : ""}
          `}
        >
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={isDisabled}
            placeholder="Ask Gemini"
            rows={1}
            className="flex-1 max-h-[200px] bg-transparent border-0 focus:ring-0 focus:outline-none resize-none py-2 text-[1.05rem] text-gemini-text-primary-light placeholder-[#444746] leading-relaxed font-normal tracking-wide"
            style={{ scrollbarWidth: "none" }}
          />

          {/* Send Button - only show when there's text */}
          {inputValue.trim() && (
            <button
              type="submit"
              disabled={isDisabled}
              className="p-2 text-white bg-[#1f1f1f] rounded-full hover:opacity-90 transition-transform active:scale-95 duration-200 shrink-0"
            >
              <svg
                className="w-5 h-5 transform rotate-90 translate-x-px"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          )}
        </form>

        <div className="text-center! mt-3!">
          <p className="text-[11px] text-[#444746] tracking-wide">
            Gemini may display inaccurate info, including about people, so
            double-check its responses.
          </p>
        </div>
      </div>
    </div>
  );
}
