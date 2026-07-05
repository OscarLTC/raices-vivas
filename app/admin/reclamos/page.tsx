import { getAllClaims } from "@/lib/admin";
import { updateClaim } from "@/app/admin/actions";
import { adminCard } from "@/components/admin/bits";

const CLAIM_PILL: Record<string, { bg: string; fg: string; label: string }> = {
  nuevo: { bg: "#DCE7F3", fg: "#2E4A7D", label: "Nuevo" },
  en_revision: { bg: "#F3E3C6", fg: "#8A5A12", label: "En revisión" },
  resuelto: { bg: "#DDEEE3", fg: "#1E6B45", label: "Resuelto" },
  rechazado: { bg: "#FBE3E1", fg: "#8A2018", label: "Rechazado" },
};

function ClaimPill({ status }: { status: string }) {
  const s = CLAIM_PILL[status] ?? CLAIM_PILL.nuevo;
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

export default async function AdminClaimsPage() {
  const claims = await getAllClaims();
  const open = claims.filter(
    (c) => c.status === "nuevo" || c.status === "en_revision",
  ).length;

  const kv = (label: string, value: string) => (
    <div style={{ fontSize: 13, color: "#5A4636" }}>
      <span style={{ color: "#9A6A4A" }}>{label}: </span>
      {value}
    </div>
  );

  return (
    <div>
      <h1 style={{ fontSize: 26, margin: "0 0 4px" }} className="rv-serif">
        Reclamos y reembolsos
      </h1>
      <p style={{ color: "#7A6A5C", margin: "0 0 24px", fontSize: 15 }}>
        {open > 0
          ? `${open} solicitud${open === 1 ? "" : "es"} abierta${
              open === 1 ? "" : "s"
            }.`
          : "No hay solicitudes abiertas."}
      </p>

      {claims.length === 0 ? (
        <p style={{ color: "#7A6A5C" }}>Aún no hay solicitudes.</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {claims.map((c) => (
            <div key={c.id} style={adminCard}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                  }}
                >
                  {c.type === "reembolso" ? "Reembolso" : "Reclamo"}
                </span>
                <strong style={{ fontSize: 16 }}>{c.name}</strong>
                <ClaimPill status={c.status} />
                <span style={{ fontSize: 12, color: "#9A6A4A", marginLeft: "auto" }}>
                  {new Date(c.created_at).toLocaleDateString("es-PE", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>

              <div style={{ display: "grid", gap: 3, marginBottom: 10 }}>
                {kv("Correo", c.email)}
                {c.phone && kv("Teléfono", c.phone)}
                {c.reference && kv("Referencia", c.reference)}
              </div>

              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.55,
                  color: "#3A2A1E",
                  margin: "0 0 14px",
                  background: "#FBF4E9",
                  padding: "12px 14px",
                  borderRadius: 10,
                }}
              >
                {c.message}
              </p>

              <form
                action={updateClaim}
                className="rv-stack"
                style={{
                  display: "grid",
                  gap: 10,
                  gridTemplateColumns: "180px 1fr auto",
                  alignItems: "start",
                }}
              >
                <input type="hidden" name="id" value={c.id} />
                <select
                  name="status"
                  defaultValue={c.status}
                  style={{
                    padding: "9px 10px",
                    borderRadius: 10,
                    border: "1px solid rgba(42,26,18,0.18)",
                    background: "#fff",
                    fontFamily: "inherit",
                    fontSize: 14,
                  }}
                >
                  <option value="nuevo">Nuevo</option>
                  <option value="en_revision">En revisión</option>
                  <option value="resuelto">Resuelto</option>
                  <option value="rechazado">Rechazado</option>
                </select>
                <textarea
                  name="admin_notes"
                  defaultValue={c.admin_notes ?? ""}
                  placeholder="Notas internas (opcional)"
                  rows={2}
                  style={{
                    padding: "9px 10px",
                    borderRadius: 10,
                    border: "1px solid rgba(42,26,18,0.18)",
                    background: "#fff",
                    fontFamily: "inherit",
                    fontSize: 14,
                    resize: "vertical",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: "#2A1A12",
                    color: "#fff",
                    border: "none",
                    padding: "9px 18px",
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Guardar
                </button>
              </form>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
