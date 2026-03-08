import fs from "fs";
import path from "path";
import { pipeline } from "@xenova/transformers";

let documents = [];
let embeddings = [];

let embedder;

async function loadEmbedder() {
  if (!embedder) {
    embedder = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );
  }
}

async function embed(text) {
  const output = await embedder(text, {
    pooling: "mean",
    normalize: true,
  });

  return Array.from(output.data);
}

function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function collectFiles(dir, base = dir) {
  const skipDirs = new Set([
    "node_modules",
    ".git",
    ".next",
    "dist",
    "build",
    ".venv",
    ".env",
    "venv",
  ]);
  let files = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (skipDirs.has(entry.name)) continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        files = files.concat(collectFiles(fullPath, base));
      } else if (/[\.](js|jsx|ts|tsx|md|txt)$/i.test(entry.name)) {
        const text = fs.readFileSync(fullPath, "utf8");
        files.push({
          path: path.relative(base, fullPath),
          text,
        });
      }
    }
  } catch (e) {
    // silently skip permission errors
  }
  return files;
}

function chunkText(text, size = 500) {
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    const chunk = text.slice(start, start + size);
    chunks.push(chunk);
    start += size;
  }
  return chunks;
}

export async function initRAG() {

  await loadEmbedder();

  documents = [];
  embeddings = [];

  const dataDir = "data";
  if (fs.existsSync(dataDir)) {
    const collected = collectFiles(dataDir, dataDir);
    for (const file of collected) {
      const chunks = chunkText(file.text);
      for (const c of chunks) {
        documents.push({ text: c, metadata: { source: file.path } });
      }
    }
  }

  for (const doc of documents) {
    const vector = await embed(doc.text);
    embeddings.push(vector);
  }

  console.log("RAG initialized with", documents.length, "chunks");
}

export async function searchDocs(query, topK = 2) {

  const queryVector = await embed(query);

  const scored = embeddings.map((vector, index) => ({
    score: cosineSimilarity(queryVector, vector),
    doc: documents[index],
  }));

  scored.sort((a, b) => b.score - a.score);

  const topDocs = scored.slice(0, topK).map((s) => {
    const meta = s.doc.metadata?.source ? `(${s.doc.metadata.source})` : "";
    return `${s.doc.text}\n${meta}`;
  });

  return topDocs.join("\n");
}