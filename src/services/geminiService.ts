import { GoogleGenerativeAI } from "@google/generative-ai";
import type { GeminiResponse } from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * Error thrown when the API key is missing or invalid
 */
export class ConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigurationError";
  }
}

/**
 * Error thrown when the API request fails
 */
export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Sends a message to the Gemini API and returns the response
 * @param content - The message content to send
 * @returns Promise resolving to the AI response text
 * @throws ConfigurationError if API key is missing
 * @throws ApiError if the API request fails
 */
export async function sendMessage(content: string): Promise<GeminiResponse> {
  if (!API_KEY) {
    throw new ConfigurationError(
      "Invalid API configuration. Please check your API key."
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(content);
    const response = result.response;
    const text = response.text();

    return { text };
  } catch (error) {
    if (error instanceof ConfigurationError) {
      throw error;
    }

    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        throw new ConfigurationError(
          "Invalid API configuration. Please check your API key."
        );
      }
      if (error.message.includes("rate") || error.message.includes("quota")) {
        throw new ApiError("Too many requests. Please wait a moment.");
      }
      if (
        error.message.includes("network") ||
        error.message.includes("fetch")
      ) {
        throw new ApiError(
          "Failed to connect. Please check your internet connection."
        );
      }
    }

    throw new ApiError("Something went wrong. Please try again.");
  }
}
