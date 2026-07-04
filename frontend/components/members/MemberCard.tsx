type MemberCardProps = {
  name: string;
  rank: string;
};

export default function MemberCard({
  name,
  rank,
}: MemberCardProps) {
  return (
    <div
      style={{
        background: "#1f2937",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "15px",
        color: "white",
      }}
    >
      <h3>{name}</h3>

      <p>{rank}</p>
    </div>
  );
}