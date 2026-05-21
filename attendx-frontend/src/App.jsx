function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#07090F",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "sans-serif"
    }}>
      <div style={{
        background: "#0D1018",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "16px",
        padding: "40px",
        width: "360px",
        textAlign: "center"
      }}>
        <h1 style={{color: "#4A8CFF", fontSize: "28px", marginBottom: "8px"}}>
          AttendX
        </h1>
        <p style={{color: "#5A637A", fontSize: "14px", marginBottom: "32px"}}>
          Less than a samosa. Never miss attendance.
        </p>
        <input placeholder="Email" style={{
          width: "100%", padding: "12px", marginBottom: "12px",
          background: "#131720", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "8px", color: "white", fontSize: "14px"
        }} />
        <input placeholder="Password" type="password" style={{
          width: "100%", padding: "12px", marginBottom: "20px",
          background: "#131720", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "8px", color: "white", fontSize: "14px"
        }} />
        <button style={{
          width: "100%", padding: "12px",
          background: "#4A8CFF", color: "white",
          border: "none", borderRadius: "8px",
          fontSize: "15px", fontWeight: "600", cursor: "pointer"
        }}>
          Login →
        </button>
      </div>
    </div>
  )
}

export default App