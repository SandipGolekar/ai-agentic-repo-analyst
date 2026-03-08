import { generate } from "./llm.js";

export async function evaluate(question, answer) {
  try {
    const prompt = `
Score the answer from 1-10. Return only a number.
Question: ${question}
Answer: ${answer.slice(0, 200)}
`;
    const rawScore = await generate(prompt);
    const match = rawScore.match(/\d+/);
    const score = match ? parseInt(match[0]) : 5;
    return { overall: Math.min(10, Math.max(1, score)) };
  } catch (e) {
    return { overall: 5, error: e.message };
  }
}
