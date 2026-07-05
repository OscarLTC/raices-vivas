import Link from "next/link";
import { getAllArtisans } from "@/lib/admin";
import { setArtisanStatus, adminDeleteArtisan } from "@/app/admin/actions";
import { StatusPill, ActionButton, adminCard } from "@/components/admin/bits";
import { DeleteButton } from "@/components/admin/delete-button";

export default async function AdminArtisansPage() {
  const artisans = await getAllArtisans();
  const pending = artisans.filter((a) => a.status === "pending").length;

  return (
    <div>
      <h1 style={{ fontSize: 26, margin: "0 0 4px" }} className="rv-serif">
        Talleres
      </h1>
      <p style={{ color: "#7A6A5C", margin: "0 0 24px", fontSize: 15 }}>
        {pending > 0
          ? `${pending} taller${pending === 1 ? "" : "es"} pendiente${
              pending === 1 ? "" : "s"
            } de revisión.`
          : "No hay talleres pendientes."}
      </p>

      {artisans.length === 0 ? (
        <p style={{ color: "#7A6A5C" }}>Aún no hay talleres registrados.</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {artisans.map((a) => (
            <div
              key={a.id}
              style={{
                ...adminCard,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 4,
                  }}
                >
                  <strong style={{ fontSize: 16 }}>{a.name}</strong>
                  <StatusPill status={a.status} />
                </div>
                <div style={{ fontSize: 13, color: "#7A6A5C" }}>
                  {a.role?.es} · {a.region}
                  {a.status === "approved" && (
                    <>
                      {" · "}
                      <Link
                        href={`/artesano/${a.slug}`}
                        style={{ color: "var(--accent)", fontWeight: 600 }}
                      >
                        Ver perfil ↗
                      </Link>
                    </>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Link
                  href={`/admin/artesano/${a.id}`}
                  style={{
                    border: "1px solid rgba(42,26,18,0.18)",
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: "none",
                    color: "#2A1A12",
                  }}
                >
                  Editar
                </Link>
                {a.status === "pending" && (
                  <>
                    <ActionButton
                      action={setArtisanStatus}
                      id={a.id}
                      status="approved"
                      label="Aprobar"
                      variant="approve"
                    />
                    <ActionButton
                      action={setArtisanStatus}
                      id={a.id}
                      status="rejected"
                      label="Rechazar"
                      variant="danger"
                    />
                  </>
                )}
                {a.status === "approved" && (
                  <ActionButton
                    action={setArtisanStatus}
                    id={a.id}
                    status="pending"
                    label="Revocar"
                    variant="muted"
                  />
                )}
                {a.status === "rejected" && (
                  <ActionButton
                    action={setArtisanStatus}
                    id={a.id}
                    status="approved"
                    label="Aprobar"
                    variant="approve"
                  />
                )}
                <DeleteButton
                  action={adminDeleteArtisan}
                  id={a.id}
                  confirm={`¿Eliminar el taller "${a.name}"? Se borrarán también sus piezas y reseñas. Esta acción no se puede deshacer.`}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
