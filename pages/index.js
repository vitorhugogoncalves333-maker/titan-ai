
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages((old) => [
      ...old,
      { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erro ao conversar.");
      }

      setMessages((old) => [
        ...old,
        { role: "ai", text: data.answer }
      ]);

    } catch (error) {
      setMessages((old) => [
        ...old,
        {
          role: "ai",
          text: "Erro: " + error.message
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b14",
      color: "white",
      fontFamily: "Arial",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "30px 20px",
      boxSizing: "border-box"
    }}>

      <h1 style={{
        fontSize: "48px",
        color: "#8b5cf6",
        marginBottom: "5px"
      }}>
        TITAN AI
      </h1>

      <p style={{ color: "#aaa" }}>
        Sua inteligência. Seu futuro.
      </p>

      <div style={{
        marginTop: "35px",
        width: "100%",
        maxWidth: "650px",
        background: "#151a2b",
        padding: "25px",
        borderRadius: "18px",
        border: "1px solid #34304f",
        boxSizing: "border-box"
      }}>

        <h2>Olá! Eu sou a TITAN.</h2>

        <p style={{ color: "#bbb" }}>
          Como posso ajudar você hoje?
        </p>

        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "20px",
          marginBottom: "20px"
        }}>
          {messages.map((item, index) => (
            <div key={index} style={{
              alignSelf:
                item.role === "user" ? "flex-end" : "flex-start",
              background:
                item.role === "user" ? "#7040d8" : "#252b40",
              padding: "13px",
              borderRadius: "12px",
              maxWidth: "90%",
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              lineHeight: "1.5"
            }}>
              <strong>
                {item.role === "user" ? "Você" : "TITAN"}
              </strong>
              <p style={{ marginBottom: 0 }}>
                {item.text}
              </p>
            </div>
          ))}

          {loading && (
            <p style={{ color: "#a78bfa" }}>
              TITAN está pensando...
            </p>
          )}
        </div>

        <form onSubmit={sendMessage}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Converse com a TITAN..."
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "10px",
              borderRadius: "10px",
              border: "1px solid #555",
              background: "#080b14",
              color: "white",
              boxSizing: "border-box",
              fontSize: "15px"
            }}
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            style={{
              marginTop: "15px",
              padding: "13px 25px",
              background: "#7c3aed",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              opacity: loading ? 0.6 : 1
            }}
          >
            {loading ? "Pensando..." : "Enviar mensagem"}
          </button>
        </form>
      </div>

      <p style={{
        marginTop: "40px",
        color: "#666",
        fontSize: "12px"
      }}>
        TITAN AI © 2026
      </p>

    </main>
  );
}
