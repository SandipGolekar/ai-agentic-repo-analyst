import { searchDocs } from "./rag.js";
import fs from "fs";
import path from "path";

export const tools = {

  async search_tool(input) {
    return await searchDocs(input);
  },

  async list_files(input) {
    const repoRoot = path.resolve("../");
    const results = [];

    function walk(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });

      for (const e of entries) {
        const full = path.join(dir, e.name);

        if (e.isDirectory()) walk(full);

        else if (full.includes(input)) {
          results.push(path.relative(repoRoot, full));
        }
      }
    }

    walk(repoRoot);

    return results.join("\n") || "(no matches)";
  },

  async read_file(input) {
    return fs.readFileSync(input, "utf8").substring(0, 600);
  }

};

export async function callTool(name, input) {
  const tool = tools[name];

  if (!tool) {
    throw new Error(`Tool ${name} not found`);
  }

  return await tool(input);
}