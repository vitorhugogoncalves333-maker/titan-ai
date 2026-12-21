
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b14",
      color: "white",
      fontFamily: "Arial",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <h1 style={{
        fontSize: "48px",
        color: "#8b5cf6"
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
        border: "1px solid #34304f"
      }}>
        <h2>Olá! Eu sou a TITAN.</h2>
        <p>Como posso ajudar você hoje?</p>

        <input
          placeholder="Converse com a TITAN..."
          style={{
            width: "100%",
            padding: "16px",
            marginTop: "20px",
            borderRadius: "10px",
            border: "1px solid #555",
            background: "#080b14",
            color: "white",
            boxSizing: "border-box"
          }}
        />

        <button style={{
          marginTop: "15px",
          padding: "13px 25px",
          background: "#7c3aed",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}>
          Enviar mensagem
        </button>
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
