import Link from "next/link";
import { getAllProducts } from "@/lib/admin";
import { setProductStatus, adminDeleteProduct } from "@/app/admin/actions";
import { StatusPill, ActionButton, adminCard } from "@/components/admin/bits";
import { DeleteButton } from "@/components/admin/delete-button";

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <h1 style={{ fontSize: 26, margin: "0 0 4px" }} className="rv-serif">
        Piezas
      </h1>
      <p style={{ color: "#7A6A5C", margin: "0 0 24px", fontSize: 15 }}>
        Modera las piezas del catálogo. Una pieza aprobada solo es pública si su
        taller también está aprobado.
      </p>

      {products.length === 0 ? (
        <p style={{ color: "#7A6A5C" }}>Aún no hay piezas.</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {products.map((p) => {
            const artisanApproved = p.artisan?.status === "approved";
            return (
              <div
                key={p.id}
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
                    <strong style={{ fontSize: 16 }}>
                      {p.name?.es || p.name?.en}
                    </strong>
                    <StatusPill status={p.status} />
                  </div>
                  <div style={{ fontSize: 13, color: "#7A6A5C" }}>
                    {p.artisan?.name ?? "—"}
                    {p.price ? ` · ${p.price}` : ""}
                    {p.status === "approved" && !artisanApproved && (
                      <span style={{ color: "#8A5A12" }}>
                        {" · taller no aprobado (no visible)"}
                      </span>
                    )}
                    {" · "}
                    <Link
                      href={`/producto/${p.slug}`}
                      style={{ color: "var(--accent)", fontWeight: 600 }}
                    >
                      Ver ↗
                    </Link>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <Link
                    href={`/admin/pieza/${p.id}`}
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
                  {p.status === "approved" ? (
                    <ActionButton
                      action={setProductStatus}
                      id={p.id}
                      status="pending"
                      label="Ocultar"
                      variant="muted"
                    />
                  ) : (
                    <ActionButton
                      action={setProductStatus}
                      id={p.id}
                      status="approved"
                      label="Aprobar"
                      variant="approve"
                    />
                  )}
                  <DeleteButton
                    action={adminDeleteProduct}
                    id={p.id}
                    confirm={`¿Eliminar la pieza "${p.name?.es || p.name?.en}"? Esta acción no se puede deshacer.`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
