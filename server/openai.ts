import OpenAI from "openai";
import { readEnv } from "./env";

export type OpenAIConfig = {
  apiKey: string;
  baseURL?: string;
};

/**
 * Prefer OPENAI_API_KEY (and optional OPENAI_BASE_URL).
 * If that key is absent, use the Replit AI Integrations names so the
 * existing Express deploy keeps working without new environment variables.
 * A real OpenAI key is never paired with the Replit proxy base URL.
 */
export function resolveOpenAIConfig(): OpenAIConfig {
  const preferredKey = readEnv("OPENAI_API_KEY");
  const legacyKey = readEnv("AI_INTEGRATIONS_OPENAI_API_KEY");
  const apiKey = preferredKey || legacyKey;

  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY must be set (AI_INTEGRATIONS_OPENAI_API_KEY is the Replit fallback).",
    );
  }

  const baseURL = preferredKey
    ? readEnv("OPENAI_BASE_URL")
    : readEnv("AI_INTEGRATIONS_OPENAI_BASE_URL");

  return baseURL ? { apiKey, baseURL } : { apiKey };
}

const globalForOpenAI = globalThis as typeof globalThis & {
  __storyItOpenAI?: OpenAI;
};

export function getOpenAI(): OpenAI {
  if (!globalForOpenAI.__storyItOpenAI) {
    globalForOpenAI.__storyItOpenAI = new OpenAI(resolveOpenAIConfig());
  }
  return globalForOpenAI.__storyItOpenAI;
}
