import Link from "next/link";
import { getAllReviews } from "@/lib/admin";
import { setReviewStatus } from "@/app/admin/actions";
import { StatusPill, ActionButton, adminCard } from "@/components/admin/bits";
import { Stars } from "@/components/reviews/stars";

export default async function AdminReviewsPage() {
  const reviews = await getAllReviews();
  const pending = reviews.filter((r) => r.status === "pending").length;

  return (
    <div>
      <h1 style={{ fontSize: 26, margin: "0 0 4px" }} className="rv-serif">
        Reseñas
      </h1>
      <p style={{ color: "#7A6A5C", margin: "0 0 24px", fontSize: 15 }}>
        {pending > 0
          ? `${pending} reseña${pending === 1 ? "" : "s"} pendiente${
              pending === 1 ? "" : "s"
            } de moderación.`
          : "No hay reseñas pendientes."}
      </p>

      {reviews.length === 0 ? (
        <p style={{ color: "#7A6A5C" }}>Aún no hay reseñas.</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {reviews.map((r) => (
            <div key={r.id} style={adminCard}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  flexWrap: "wrap",
                  marginBottom: r.comment ? 10 : 0,
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}
                >
                  <strong style={{ fontSize: 15 }}>{r.author_name}</strong>
                  <Stars value={r.rating} />
                  <StatusPill status={r.status} />
                  <span style={{ fontSize: 13, color: "#7A6A5C" }}>
                    en{" "}
                    <Link
                      href={`/producto/${r.product?.slug ?? ""}`}
                      style={{ color: "var(--accent)", fontWeight: 600 }}
                    >
                      {r.product?.name?.es || r.product?.name?.en || "pieza"} ↗
                    </Link>
                  </span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {r.status !== "approved" && (
                    <ActionButton
                      action={setReviewStatus}
                      id={r.id}
                      status="approved"
                      label="Aprobar"
                      variant="approve"
                    />
                  )}
                  {r.status !== "rejected" && (
                    <ActionButton
                      action={setReviewStatus}
                      id={r.id}
                      status="rejected"
                      label="Rechazar"
                      variant="danger"
                    />
                  )}
                </div>
              </div>
              {r.comment && (
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    lineHeight: 1.55,
                    color: "#5A4636",
                  }}
                >
                  “{r.comment}”
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
