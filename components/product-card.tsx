"use client";

import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { imageOrMotif } from "@/lib/motif";
import { useT } from "@/components/language";

export function ProductCard({ product }: { product: Product }) {
  const { t, tr } = useT();
  return (
    <Link
      href={`/producto/${product.slug}`}
      className="rv-card"
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        background: "#fff",
        borderRadius: 14,
        overflow: "hidden",
        border: "1px solid rgba(42,26,18,0.08)",
        boxShadow: "0 2px 0 rgba(42,26,18,0.04)",
      }}
    >
      <div style={imageOrMotif(product.images?.[0], product.palette, product.motif)}>
        {product.images?.[1] && (
          <div
            className="rv-card-alt"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url("${product.images[1]}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: 12,
            }}
          />
        )}
        {product.craft_label && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: "rgba(251,244,233,0.94)",
              color: "#2A1A12",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.5px",
              padding: "5px 11px",
              borderRadius: 999,
              textTransform: "uppercase",
            }}
          >
            {tr(product.craft_label)}
          </span>
        )}
      </div>
      <div style={{ padding: "18px 18px 20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 12,
            color: "#9A6A4A",
            fontWeight: 600,
            marginBottom: 7,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "var(--accent)",
            }}
          />
          {product.region}
        </div>
        <h3
          className="rv-serif"
          style={{ fontSize: 22, lineHeight: 1.1, margin: "0 0 9px" }}
        >
          {tr(product.name)}
        </h3>
        <p
          style={{
            fontSize: 13.5,
            lineHeight: 1.55,
            color: "#6A5848",
            margin: "0 0 16px",
          }}
        >
          {tr(product.blurb)}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(42,26,18,0.08)",
            paddingTop: 14,
          }}
        >
          <span style={{ fontWeight: 800, fontSize: 16 }}>{product.price}</span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 13,
              fontWeight: 700,
              color: "var(--accent)",
            }}
          >
            {t.cardCta} →
          </span>
        </div>
      </div>
    </Link>
  );
}
