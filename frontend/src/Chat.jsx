import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { askAgent } from "./api";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const send = async () => {
    if (!question.trim()) return;

    const userQuestion = question;
    setQuestion("");
    setLoading(true);

    try {
      const res = await askAgent(userQuestion);
      setMessages([
        ...messages,
        {
          q: userQuestion,
          a: res.answer,
          metrics: res.metrics,
          reasoning: res.reasoning,
          reflection: res.reflection,
        },
      ]);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>AI Repo Assistant</h1>
        <p>Analyze your repository with AI-powered insights</p>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💬</div>
            <h2>Start a conversation</h2>
            <p>Ask questions about your repository and get intelligent answers</p>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className="message-pair">
              <div className="user-message">
                <div className="message-bubble user">
                  {m.q}
                </div>
              </div>
              <div className="assistant-message">
                <div className="message-bubble assistant">
                  <ReactMarkdown>{m.a}</ReactMarkdown>
                </div>
                {m.metrics && (
                  <div className="score-badge">
                    Accuracy: {m.metrics.accuracy} ⚖️ Relevance: {m.metrics.relevance} 🧠 Clarity: {m.metrics.clarity}
                    {m.metrics.overall && ` – overall ${m.metrics.overall}`}
                  </div>
                )}
                {m.reasoning && (
                  <details className="log-details">
                    <summary>Reasoning log</summary>
                    <pre>{m.reasoning.join("\n")}</pre>
                  </details>
                )}
                {m.reflection && (
                  <details className="log-details">
                    <summary>Reflection passes</summary>
                    <pre>{JSON.stringify(m.reflection, null, 2)}</pre>
                  </details>
                )}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="message-pair">
            <div className="assistant-message">
              <div className="message-bubble assistant loading">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <div className="input-wrapper">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your repository..."
            className="chat-input"
            disabled={loading}
            rows="1"
          />
          <button
            onClick={send}
            disabled={loading || !question.trim()}
            className="send-button"
          >
            {loading ? "..." : "⬆"}
          </button>
        </div>
        <p className="disclaimer">AI Repo Assistant can make mistakes. Verify important information.</p>
      </div>
    </div>
  );
}
