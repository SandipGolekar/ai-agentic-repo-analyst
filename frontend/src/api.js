export async function askAgent(question) {
  const res = await fetch("http://localhost:3000/ask", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({ question }),
  });

  return res.json();
}
