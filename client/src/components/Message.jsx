// kind: "success" | "error" | "info"
export default function Message({ kind = "info", children, onClose }) {
  return (
    <div className={`message message-${kind}`} role={kind === "error" ? "alert" : "status"}>
      <span>{children}</span>
      {onClose && (
        <button type="button" className="message-close" onClick={onClose} aria-label="Dismiss message">×</button>
      )}
    </div>
  );
}
