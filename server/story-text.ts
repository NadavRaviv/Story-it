import { isNetlifyRuntime } from "./db";
import { generateGeminiText } from "./gemini";
import { getOpenAI } from "./openai";

/**
 * Netlify Functions use Gemini. The Replit Express process uses the existing
 * OpenAI chat completion, including the Replit AI Integrations env names.
 */
export async function completeText(prompt: string, maxCompletionTokens: number): Promise<string> {
  if (isNetlifyRuntime()) {
    return generateGeminiText(prompt);
  }

  const aiResponse = await getOpenAI().chat.completions.create({
    model: "gpt-5.2",
    messages: [{ role: "user", content: prompt }],
    max_completion_tokens: maxCompletionTokens,
  });
  return aiResponse.choices[0]?.message?.content || "";
}
