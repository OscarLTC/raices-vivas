const PILL: Record<string, { bg: string; fg: string; label: string }> = {
  pending: { bg: "#F3E3C6", fg: "#8A5A12", label: "Pendiente" },
  approved: { bg: "#DDEEE3", fg: "#1E6B45", label: "Aprobado" },
  rejected: { bg: "#FBE3E1", fg: "#8A2018", label: "Rechazado" },
};

export function StatusPill({ status }: { status: string }) {
  const s = PILL[status] ?? PILL.pending;
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 999,
        textTransform: "uppercase",
        letterSpacing: "0.4px",
        background: s.bg,
        color: s.fg,
      }}
    >
      {s.label}
    </span>
  );
}

type Variant = "approve" | "danger" | "muted";

const BTN: Record<Variant, React.CSSProperties> = {
  approve: { background: "#1E6B45", color: "#fff", border: "none" },
  danger: {
    background: "transparent",
    color: "var(--accent)",
    border: "1px solid rgba(192,54,44,0.4)",
  },
  muted: {
    background: "transparent",
    color: "#2A1A12",
    border: "1px solid rgba(42,26,18,0.18)",
  },
};

// Botón de moderación: envía (id, status) a una server action.
export function ActionButton({
  action,
  id,
  status,
  label,
  variant = "muted",
}: {
  action: (fd: FormData) => void | Promise<void>;
  id: string;
  status: string;
  label: string;
  variant?: Variant;
}) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button
        type="submit"
        style={{
          ...BTN[variant],
          padding: "7px 14px",
          borderRadius: 999,
          fontSize: 13,
          fontWeight: 600,
          fontFamily: "inherit",
          cursor: "pointer",
        }}
      >
        {label}
      </button>
    </form>
  );
}

export const adminCard: React.CSSProperties = {
  background: "#fff",
  borderRadius: 14,
  padding: 16,
  border: "1px solid rgba(42,26,18,0.08)",
  boxShadow: "0 12px 30px -22px rgba(42,26,18,0.4)",
};
