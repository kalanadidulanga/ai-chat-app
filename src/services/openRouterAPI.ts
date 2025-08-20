import { OpenRouterResponse } from "../types";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "moonshotai/kimi-k2:free";

export class OpenRouterAPI {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async *streamChatCompletion(
    messages: { role: string; content: string }[]
  ): AsyncGenerator<string, void, unknown> {
    try {
      console.log(
        "Starting streamChatCompletion with messages:",
        messages.length
      );

      // React Native doesn't support ReadableStream properly
      // So we'll use a fallback approach for mobile
      if (this.isReactNative()) {
        console.log("Using React Native fallback streaming");
        // Use non-streaming request but simulate streaming for UI
        const fullResponse = await this.getChatCompletion(messages);

        // Simulate streaming by yielding chunks
        const words = fullResponse.split(" ");
        for (let i = 0; i < words.length; i++) {
          const chunk = i === 0 ? words[i] : " " + words[i];
          yield chunk;
          // Add small delay to simulate streaming
          await new Promise((resolve) => setTimeout(resolve, 50));
        }
        return;
      }

      console.log("Using web streaming");
      // Web version - use actual streaming
      const response = await fetch(OPENROUTER_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:8081",
          "X-Title": "AI Chat App",
        },
        body: JSON.stringify({
          model: MODEL,
          messages,
          stream: true,
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorData}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        // Fallback to non-streaming if reader is not available
        const fullResponse = await this.getChatCompletion(messages);
        yield fullResponse;
        return;
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.trim() === "") continue;
          if (line.trim() === "data: [DONE]") return;

          if (line.startsWith("data: ")) {
            try {
              const jsonData = line.slice(6);
              const parsed: OpenRouterResponse = JSON.parse(jsonData);

              const content = parsed.choices[0]?.delta?.content;
              if (content) {
                yield content;
              }
            } catch (e) {
              console.warn("Failed to parse streaming response:", e);
            }
          }
        }
      }
    } catch (error) {
      console.error("OpenRouter API Error:", error);
      throw error;
    }
  }

  async getChatCompletion(
    messages: { role: string; content: string }[]
  ): Promise<string> {
    try {
      console.log("Making non-streaming API call to:", MODEL);
      console.log("Messages:", JSON.stringify(messages, null, 2));

      const response = await fetch(OPENROUTER_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:8081",
          "X-Title": "AI Chat App",
        },
        body: JSON.stringify({
          model: MODEL,
          messages,
          stream: false,
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error("API Error Response:", errorData);
        throw new Error(`API Error: ${response.status} - ${errorData}`);
      }

      const data: OpenRouterResponse = await response.json();
      const content = data.choices[0]?.message?.content || "";
      console.log("API Response received, content length:", content.length);
      return content;
    } catch (error) {
      console.error("OpenRouter API Error:", error);
      throw error;
    }
  }

  private isReactNative(): boolean {
    return (
      typeof navigator !== "undefined" && navigator.product === "ReactNative"
    );
  }

  static validateApiKey(apiKey: string): boolean {
    return apiKey.length > 0 && apiKey.startsWith("sk-or-");
  }
}
