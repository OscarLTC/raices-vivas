"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { submitReview, type ReviewState } from "@/app/producto/[slug]/actions";
import type { MyReview, ReviewSummary } from "@/lib/reviews";
import { Stars, StarInput } from "@/components/reviews/stars";

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        background: "var(--accent)",
        color: "#fff",
        border: "none",
        padding: "12px 24px",
        borderRadius: 999,
        fontFamily: "inherit",
        fontSize: 15,
        fontWeight: 700,
        cursor: pending ? "default" : "pointer",
        opacity: pending ? 0.6 : 1,
      }}
    >
      {pending ? "Enviando…" : "Enviar reseña"}
    </button>
  );
}

const card: React.CSSProperties = {
  background: "#fff",
  borderRadius: 14,
  padding: "18px 20px",
  border: "1px solid rgba(42,26,18,0.08)",
};

export function ReviewsSection({
  productId,
  slug,
  reviews,
  isLoggedIn,
  myReview,
}: {
  productId: string;
  slug: string;
  reviews: ReviewSummary;
  isLoggedIn: boolean;
  myReview: MyReview;
}) {
  const [state, formAction] = useActionState<ReviewState, FormData>(
    submitReview,
    {},
  );

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString("es-PE", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <section
      style={{
        maxWidth: 1000,
        margin: "0 auto",
        padding: "clamp(30px,5vw,56px) clamp(20px,5vw,64px) clamp(50px,7vw,80px)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 24,
        }}
      >
        <h2 className="rv-serif" style={{ fontSize: "clamp(24px,3vw,34px)", margin: 0 }}>
          Reseñas
        </h2>
        {reviews.count > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Stars value={reviews.average} size={18} />
            <span style={{ fontWeight: 800, fontSize: 16 }}>
              {reviews.average.toFixed(1)}
            </span>
            <span style={{ color: "#7A6A5C", fontSize: 14 }}>
              ({reviews.count} reseña{reviews.count === 1 ? "" : "s"})
            </span>
          </div>
        )}
      </div>

      {/* Lista */}
      {reviews.count === 0 ? (
        <p style={{ color: "#7A6A5C", fontSize: 15, marginBottom: 28 }}>
          Aún no hay reseñas de esta pieza. ¡Sé la primera persona en dejar una!
        </p>
      ) : (
        <div style={{ display: "grid", gap: 12, marginBottom: 32 }}>
          {reviews.list.map((r) => (
            <div key={r.id} style={card}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  marginBottom: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <strong style={{ fontSize: 15 }}>{r.author_name}</strong>
                  <Stars value={r.rating} />
                </div>
                <span style={{ fontSize: 12, color: "#9A6A4A" }}>
                  {fmtDate(r.created_at)}
                </span>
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
                  {r.comment}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Formulario / estado */}
      <div
        style={{
          background: "#F3E7D2",
          borderRadius: 16,
          padding: "clamp(20px,3vw,28px)",
        }}
      >
        {!isLoggedIn ? (
          <div>
            <h3 className="rv-serif" style={{ fontSize: 20, margin: "0 0 6px" }}>
              ¿Tienes esta pieza?
            </h3>
            <p style={{ color: "#6A5848", margin: "0 0 16px", fontSize: 15 }}>
              Inicia sesión con Google para dejar tu reseña y calificación.
            </p>
            <Link
              href={`/login?next=/producto/${slug}`}
              style={{
                display: "inline-block",
                background: "var(--accent)",
                color: "#fff",
                textDecoration: "none",
                padding: "12px 24px",
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Iniciar sesión
            </Link>
          </div>
        ) : myReview ? (
          <div>
            <h3 className="rv-serif" style={{ fontSize: 20, margin: "0 0 6px" }}>
              Ya enviaste tu reseña
            </h3>
            <div
              style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}
            >
              <Stars value={myReview.rating} />
              <span style={{ fontSize: 14, color: "#6A5848" }}>
                {myReview.status === "approved"
                  ? "Publicada"
                  : myReview.status === "rejected"
                    ? "No aprobada"
                    : "En revisión"}
              </span>
            </div>
            {myReview.comment && (
              <p style={{ margin: "8px 0 0", color: "#5A4636", fontSize: 15 }}>
                “{myReview.comment}”
              </p>
            )}
          </div>
        ) : state.ok ? (
          <div>
            <h3 className="rv-serif" style={{ fontSize: 20, margin: "0 0 6px" }}>
              ¡Gracias por tu reseña!
            </h3>
            <p style={{ color: "#6A5848", margin: 0, fontSize: 15 }}>
              La revisaremos antes de publicarla en la pieza.
            </p>
          </div>
        ) : (
          <form action={formAction}>
            <h3 className="rv-serif" style={{ fontSize: 20, margin: "0 0 14px" }}>
              Deja tu reseña
            </h3>
            <input type="hidden" name="product_id" value={productId} />
            <input type="hidden" name="slug" value={slug} />

            {state.error && (
              <p
                style={{
                  background: "#FBE3E1",
                  color: "#8A2018",
                  padding: "10px 14px",
                  borderRadius: 10,
                  fontSize: 14,
                  margin: "0 0 14px",
                }}
              >
                {state.error}
              </p>
            )}

            <div style={{ marginBottom: 14 }}>
              <StarInput />
            </div>
            <textarea
              name="comment"
              rows={3}
              placeholder="Cuenta tu experiencia con la pieza (opcional)"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                border: "1px solid rgba(42,26,18,0.18)",
                background: "#fff",
                fontFamily: "inherit",
                fontSize: 15,
                resize: "vertical",
                marginBottom: 16,
              }}
            />
            <SubmitBtn />
          </form>
        )}
      </div>
    </section>
  );
}
