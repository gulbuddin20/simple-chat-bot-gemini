import { useState, useCallback } from "react";
import type { Message } from "../types";
import {
  sendMessage,
  ConfigurationError,
  ApiError,
} from "../services/geminiService";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { LoadingIndicator } from "./LoadingIndicator";

/**
 * Main chat container managing conversation state and API integration
 * - Manages messages, loading, and error states
 * - Handles message sending and receiving
 * - Displays error messages in chat
 */
export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const [_error, setError] = useState<string | null>(null);

  /**
   * Generates a unique ID for messages
   */
  const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  /**
   * Handles sending a message to the Gemini API
   * - Adds user message to chat
   * - Sends to API and displays response
   * - Handles errors gracefully
   */
  const handleSendMessage = useCallback(async (content: string) => {
    // Clear any previous error
    setError(null);

    // Add user message to chat
    const userMessage: Message = {
      id: generateId(),
      content,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    // Set loading state
    setIsLoading(true);

    try {
      // Send to Gemini API
      const response = await sendMessage(content);

      // Add AI response to chat
      const aiMessage: Message = {
        id: generateId(),
        content: response.text,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      // Handle errors and display in chat
      let errorMessage = "Something went wrong. Please try again.";

      if (err instanceof ConfigurationError) {
        errorMessage = err.message;
      } else if (err instanceof ApiError) {
        errorMessage = err.message;
      }

      setError(errorMessage);

      // Add error message to chat as a system message
      const errorChatMessage: Message = {
        id: generateId(),
        content: `⚠️ ${errorMessage}`,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorChatMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const hasMessages = messages.length > 0;

  return (
    <div
      className="flex flex-col h-full relative"
      data-testid="chat-container"
    >
      {/* Wrapper that handles the layout transition */}
      <div
        className={`flex flex-col h-full transition-all duration-700 ease-out gap-6 py-8 ${
          hasMessages ? "justify-start" : "justify-center"
        }`}
      >
        {/* Messages area - slides in from top */}
        {hasMessages && (
          <div className="flex-1 overflow-auto animate-slide-down">
            <MessageList messages={messages} />
            {isLoading && <LoadingIndicator />}
          </div>
        )}

        <div className="w-full shrink-0">
          <ChatInput
            onSendMessage={handleSendMessage}
            isDisabled={isLoading}
            isCentered={!hasMessages}
          />
        </div>
      </div>
    </div>
  );
}
