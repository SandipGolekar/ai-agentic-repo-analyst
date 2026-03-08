import { generate } from "./llm.js";
import { searchDocs } from "./rag.js";

export async function runAgent(question) {
  const reasoningLog = [];

  try {
    const context = await searchDocs(question);
    reasoningLog.push(`retrieved context`);

    const prompt = `
You are an AI engineering assistant.
Use the context to answer the question.

Context:
${context}

Question:
${question}
`;
    const answer = await generate(prompt);
    reasoningLog.push(`generated answer`);
    return { answer, reasoning: reasoningLog };
  } catch (e) {
    reasoningLog.push(`error: ${e.message}`);
    return {
      answer: `Error: ${e.message}`,
      reasoning: reasoningLog,
    };
  }
}