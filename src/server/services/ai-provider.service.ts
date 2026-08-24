import OpenAI from "openai";

import { env } from "@/config/env";

export type AIMessageInput = {
  role: "system" | "user" | "assistant";
  content: string;
};

export interface AIProvider {
  chat(messages: AIMessageInput[]): Promise<string>;
}

class OpenAIProvider implements AIProvider {
  private client = new OpenAI({ apiKey: env.OPENAI_API_KEY });

  async chat(messages: AIMessageInput[]) {
    const response = await this.client.responses.create({
      model: env.AI_MODEL,
      input: messages.map((message) => ({ role: message.role, content: message.content })),
    });

    return response.output_text;
  }
}

class GeminiProvider implements AIProvider {
  async chat(): Promise<string> {
    throw new Error("Gemini provider is not configured yet.");
  }
}

export const aiProvider: AIProvider = env.AI_PROVIDER === "openai" ? new OpenAIProvider() : new GeminiProvider();
