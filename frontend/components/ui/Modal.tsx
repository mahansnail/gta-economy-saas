type ModalProps = {
  title: string;
  onClose: () => void;
};

export default function Modal({
  title,
  onClose,
}: ModalProps) {
  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "#1f2937",
        padding: "30px",
        borderRadius: "12px",
        color: "white",
        minWidth: "400px",
        boxShadow: "0 0 20px rgba(0,0,0,.5)",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          background: "transparent",
          border: "none",
          color: "white",
          fontSize: "22px",
          cursor: "pointer",
        }}
      >
        ×
      </button>

      <h2>{title}</h2>

      <p>Here will be the form...</p>
    </div>
  );
}