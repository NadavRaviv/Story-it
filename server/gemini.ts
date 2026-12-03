import { readEnv } from "./env";

/**
 * Everyday Gemini model from the models page, and the model in the API key
 * guide's sample. https://ai.google.dev/gemini-api/docs/models
 * https://ai.google.dev/gemini-api/docs/api-key
 */
export const GEMINI_TEXT_MODEL = "gemini-4-hydrogen";

/** Current getting-started REST method. https://ai.google.dev/gemini-api/docs/get-started */
export const GEMINI_INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";

/**
 * Gemini TTS does not offer audio/mpeg. Unary speech is audio/wav; the other
 * documented encodings are audio/l16, audio/mulaw, and audio/alaw.
 * https://ai.google.dev/gemini-api/docs/speech-generation
 */
export const NETLIFY_TTS_UNSUPPORTED_MESSAGE =
  "Gemini text-to-speech returns audio/wav, audio/l16, audio/mulaw, or audio/alaw, not audio/mpeg. This route does not synthesize audio on Netlify.";

/**
 * https://ai.google.dev/gemini-api/docs/api-key
 * Set GEMINI_API_KEY or GOOGLE_API_KEY. If both are set, GOOGLE_API_KEY wins.
 */
export function resolveGeminiApiKey(): string {
  const googleKey = readEnv("GOOGLE_API_KEY");
  const geminiKey = readEnv("GEMINI_API_KEY");
  const apiKey = googleKey || geminiKey;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY must be set. GOOGLE_API_KEY is also accepted and takes precedence when both are set.",
    );
  }
  return apiKey;
}

type InteractionContent = { type?: string; text?: string };
type InteractionStep = { type?: string; content?: InteractionContent[] };

export function textFromInteraction(body: unknown): string {
  const steps = (body as { steps?: InteractionStep[] } | null)?.steps;
  if (!Array.isArray(steps)) return "";
  const chunks: string[] = [];
  for (const step of steps) {
    if (step?.type !== "model_output" || !Array.isArray(step.content)) continue;
    for (const part of step.content) {
      if (part?.type === "text" && typeof part.text === "string") chunks.push(part.text);
    }
  }
  return chunks.join("");
}

export async function generateGeminiText(
  prompt: string,
  fetchImpl: typeof fetch = globalThis.fetch,
): Promise<string> {
  const apiKey = resolveGeminiApiKey();
  const response = await fetchImpl(GEMINI_INTERACTIONS_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      model: GEMINI_TEXT_MODEL,
      input: prompt,
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini interactions request failed (${response.status})`);
  }

  const payload: unknown = await response.json();
  const text = textFromInteraction(payload);
  const status = (payload as { status?: string } | null)?.status;
  if (!text && status && status !== "completed") {
    throw new Error(`Gemini interaction status ${status}`);
  }
  return text;
}
