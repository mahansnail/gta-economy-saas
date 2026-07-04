import Link from "next/link";
export default function Sidebar() {
  return (
    <aside
      style={{
        width: "240px",
        background: "#111827",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h2>Overseer</h2>

      <hr />

      <Link href="/">🏠 Dashboard</Link>
      
      <br />
      <br />
      
      <Link href="/members">👥 Members</Link>

      <br />
      <br />
      
      <p>💰 Economy</p>
      <p>📦 Items</p>
      <p>🚗 Vehicles</p>
      <p>⚙️ Settings</p>
    </aside>
  );
}