function trimPrompt(prompt, max = 6000) {
  if (prompt.length > max) {
    return prompt.slice(-max);
  }
  return prompt;
}

export async function askAgent(question) {
  const res = await fetch("http://localhost:3000/ask", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({ question: trimPrompt(question) }),
  });

  return res.json();
}
