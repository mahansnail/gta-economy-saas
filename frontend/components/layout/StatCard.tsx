type StatCardProps = {
  title: string;
  value: string;
  description: string;
};

export default function StatCard({
  title,
  value,
  description,
}: StatCardProps) {
  return (
    <div
      style={{
        background: "#1f2937",
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        minWidth: "220px",
      }}
    >
      <h3>{title}</h3>

      <h1>{value}</h1>

      <p style={{ color: "#9ca3af" }}>{description}</p>
    </div>
  );
}