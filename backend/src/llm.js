import OpenAI from "openai";

const client = new OpenAI({
  baseURL: process.env.OPENAI_BASE_URL,
  apiKey: "lm-studio",
});

export async function generate(prompt) {
  try {
    console.log("[LLM] Sending request to LM Studio...");
    const completion = await client.chat.completions.create({
      model: "gemma-3-4b",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      timeout: 30000,
    });
    console.log("[LLM] Response received");
    return completion.choices[0].message.content;
  } catch (e) {
    console.error("[LLM] Error:", e.message);
    throw new Error(`LLM request failed: ${e.message}`);
  }
}
