import { generate } from "./llm.js";

export async function reflect(question, answer) {
  try {
    const prompt = `
Review and improve the answer if needed:

Question: ${question}
Answer: ${answer}
`;
    const improved = await generate(prompt);
    return { improved, log: [] };
  } catch (e) {
    return { improved: answer, log: [`reflection error: ${e.message}`] };
  }
}
