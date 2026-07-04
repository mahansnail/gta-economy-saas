export default function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px",
      }}
    >
      <div>
        <h2>Overseer</h2>
        <p style={{ color: "#9ca3af" }}>
          Welcome back, Mahan 👋
        </p>
      </div>

      <div style={{ fontSize: "24px" }}>
        🔔 👤
      </div>
    </header>
  );
}