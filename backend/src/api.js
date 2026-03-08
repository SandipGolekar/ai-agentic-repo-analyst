import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const { runAgent } = await import("./agent.js");
const { reflect } = await import("./reflection.js");
const { evaluate } = await import("./evaluator.js");
const { initRAG } = await import("./rag.js");

const app = express();
app.use(cors());
app.use(express.json());

console.log("[API] Starting RAG initialization...");
await initRAG();
console.log("[API] RAG initialized.");

app.post("/ask", async (req, res) => {
  const { question } = req.body;
  console.log(`[API] /ask received: ${question}`);

  const agentResult = await runAgent(question);

  const reflectionResult = await reflect(question, agentResult.answer);

  const metrics = await evaluate(question, reflectionResult.improved);

  res.json({
    answer: reflectionResult.improved,
    reasoning: agentResult.reasoning,
    reflection: reflectionResult.log,
    metrics,
  });
});

app.listen(3000, () => {
  console.log("[API] Agent API running on port 3000");
});
