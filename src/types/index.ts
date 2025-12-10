/**
 * Represents a single message in the chat conversation
 */
export interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

/**
 * Response structure from the Gemini API
 */
export interface GeminiResponse {
  text: string;
}
