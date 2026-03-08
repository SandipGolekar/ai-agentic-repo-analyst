import { generate } from "./llm.js";
import { callTool } from "./tools.js";

export async function runAgent(question) {
  const reasoningLog = [];
  let scratchpad = "";

  for (let step = 0; step < 5; step++) {
    const prompt = `
You are an AI repo analysis agent.

You can use tools.

Available tools:
- search_tool(query)
- list_files(keyword)

When you need a tool respond EXACTLY in this format:

TOOL: tool_name
INPUT: input_text

If you know the final answer respond:

FINAL: your answer

Question:
${question}

Scratchpad:
${scratchpad}
`;

    const response = await generate(prompt);

    reasoningLog.push(response);

    // Final answer
    if (response.includes("FINAL:")) {
      return {
        answer: response.split("FINAL:")[1].trim(),
        reasoning: reasoningLog,
      };
    }

    // Tool call
    if (response.includes("TOOL:")) {
      const toolName = response.match(/TOOL:\s*(.*)/)[1].trim();
      const toolInput = response.match(/INPUT:\s*(.*)/)[1].trim();

      const result = await callTool(toolName, toolInput);

      scratchpad += `
Tool Used: ${toolName}
Input: ${toolInput}
Result: ${result.slice(0, 300)}
`;
      if (scratchpad.length > 1200) {
        scratchpad = scratchpad.slice(-1200);
      }
      reasoningLog.push(`tool ${toolName} executed`);
    }
  }

  return {
    answer: "Agent stopped after max steps",
    reasoning: reasoningLog,
  };
}
