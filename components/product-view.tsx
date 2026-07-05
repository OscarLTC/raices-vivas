"use client";

import Link from "next/link";
import type { Artisan, Product } from "@/lib/catalog";
import { imageOrMotif } from "@/lib/motif";
import { useT } from "@/components/language";
import { waProduct } from "@/lib/whatsapp";
import { WhatsappIcon } from "@/components/whatsapp-icon";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import type { MyReview, ReviewSummary } from "@/lib/reviews";

export function ProductView({
  product,
  artisan,
  reviews,
  isLoggedIn,
  myReview,
}: {
  product: Product;
  artisan: Artisan;
  reviews: ReviewSummary;
  isLoggedIn: boolean;
  myReview: MyReview;
}) {
  const { t, tr, lang } = useT();

  const swatch = (color: string): React.CSSProperties => ({
    width: 46,
    height: 46,
    borderRadius: 10,
    background: color,
    border: "2px solid #fff",
    boxShadow: "0 4px 10px -4px rgba(0,0,0,0.3)",
  });

  const cell: React.CSSProperties = { background: "#fff", padding: "15px 18px" };
  const cellK: React.CSSProperties = {
    fontSize: 10.5,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    color: "#9A6A4A",
    marginBottom: 5,
  };
  const secTitle: React.CSSProperties = {
    fontSize: 21,
    margin: "0 0 8px",
    color: "#2A1A12",
  };
  const secBody: React.CSSProperties = {
    fontSize: 15,
    lineHeight: 1.65,
    color: "#5A4636",
    margin: 0,
  };

  const intro = tr(artisan.story).split(". ")[0];

  return (
    <main>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "24px clamp(20px,5vw,64px) 0",
        }}
      >
        <Link
          href="/#rv-cat"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 14,
            fontWeight: 600,
            color: "#7A6A5C",
            textDecoration: "none",
            padding: "8px 0",
          }}
        >
          ← {t.back}
        </Link>
      </div>

      <section
        className="rv-two-col"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "14px clamp(20px,5vw,64px) clamp(40px,6vw,70px)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(30px,4vw,60px)",
          alignItems: "start",
        }}
      >
        <div className="rv-sticky-col" style={{ position: "sticky", top: 84 }}>
          <div
            style={{
              ...imageOrMotif(
                product.images?.[0],
                product.palette,
                product.motif,
                "4 / 5",
                "90px 90px",
              ),
              boxShadow: "0 24px 50px -22px rgba(42,26,18,0.45)",
              border: "6px solid #fff",
            }}
          />
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <div style={swatch(product.palette[0])} />
            <div style={swatch(product.palette[1])} />
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                fontSize: 12,
                color: "#9A6A4A",
                lineHeight: 1.3,
              }}
            >
              {t.swatchNote}
            </div>
          </div>
          {product.images?.[1] && (
            <div style={{ marginTop: 18 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#9A6A4A",
                  marginBottom: 8,
                }}
              >
                {tr({ es: "En uso", en: "In use" })}
              </div>
              <div
                style={{
                  ...imageOrMotif(
                    product.images[1],
                    product.palette,
                    product.motif,
                    "4 / 3",
                    "70px 70px",
                  ),
                  border: "5px solid #fff",
                  boxShadow: "0 14px 34px -18px rgba(42,26,18,0.4)",
                }}
              />
            </div>
          )}
        </div>

        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 14,
            }}
          >
            {tr(product.craft_label)}
          </div>
          <h1
            className="rv-serif"
            style={{
              fontSize: "clamp(34px,4.6vw,56px)",
              lineHeight: 1.04,
              margin: "0 0 18px",
              textWrap: "balance",
            }}
          >
            {tr(product.name)}
          </h1>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              color: "#5A4636",
              margin: "0 0 26px",
            }}
          >
            {tr(product.blurb)}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 1,
              background: "rgba(42,26,18,0.1)",
              border: "1px solid rgba(42,26,18,0.1)",
              borderRadius: 12,
              overflow: "hidden",
              marginBottom: 28,
            }}
          >
            <div style={cell}>
              <div style={cellK}>{t.lblRegion}</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{product.region}</div>
            </div>
            <div style={cell}>
              <div style={cellK}>{t.priceRef}</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{product.price}</div>
            </div>
            <div style={{ ...cell, gridColumn: "span 2" }}>
              <div style={cellK}>{t.lblMat}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#3A2A1E" }}>
                {tr(product.materials)}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <h3 className="rv-serif" style={secTitle}>
              {t.secTradition}
            </h3>
            <p style={secBody}>{tr(product.tradition)}</p>
          </div>
          <div style={{ marginBottom: 30 }}>
            <h3 className="rv-serif" style={secTitle}>
              {t.secTechnique}
            </h3>
            <p style={secBody}>{tr(product.technique)}</p>
          </div>

          <div
            style={{
              background: "#2A1A12",
              borderRadius: 16,
              padding: "22px 24px",
              color: "#FBF4E9",
            }}
          >
            <div className="rv-serif" style={{ fontSize: 19, marginBottom: 4 }}>
              {t.ctaTitle}
            </div>
            <p
              style={{
                fontSize: 13.5,
                color: "rgba(251,244,233,0.7)",
                margin: "0 0 16px",
              }}
            >
              {t.contactNote}
            </p>
            <a
              href={waProduct(product, artisan, lang)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 11,
                background: "#25D366",
                color: "#0A2E17",
                textDecoration: "none",
                padding: 15,
                borderRadius: 999,
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              <WhatsappIcon />
              {t.contact}
            </a>
          </div>
        </div>
      </section>

      {/* MEET THE ARTISAN */}
      <section
        style={{
          background: "#F3E7D2",
          padding: "clamp(40px,6vw,72px) clamp(20px,5vw,64px)",
        }}
      >
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 22,
            }}
          >
            {t.meetK}
          </div>
          <Link
            href={`/artesano/${artisan.slug}`}
            className="rv-meet rv-stack"
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr auto",
              gap: "clamp(20px,3vw,34px)",
              alignItems: "center",
              background: "#fff",
              borderRadius: 18,
              padding: "clamp(20px,3vw,30px)",
              textDecoration: "none",
              color: "inherit",
              boxShadow: "0 14px 34px -20px rgba(42,26,18,0.4)",
            }}
          >
            <div
              style={{
                ...imageOrMotif(
                  artisan.photo_url,
                  artisan.palette,
                  artisan.motif,
                  "1 / 1",
                  "52px 52px",
                ),
                width: 92,
                height: 92,
                flex: "none",
                borderRadius: 14,
                boxShadow: "0 8px 20px -10px rgba(0,0,0,0.4)",
              }}
            />
            <div>
              <div
                style={{
                  fontSize: 12,
                  color: "#9A6A4A",
                  fontWeight: 600,
                  marginBottom: 5,
                }}
              >
                {tr(artisan.role)} · {artisan.region}
              </div>
              <h3
                className="rv-serif"
                style={{
                  fontSize: "clamp(24px,3vw,34px)",
                  margin: "0 0 10px",
                  lineHeight: 1.05,
                }}
              >
                {artisan.name}
              </h3>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: "#5A4636",
                  margin: "0 0 14px",
                  maxWidth: "40em",
                }}
              >
                {intro}.
              </p>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "var(--accent)",
                }}
              >
                {t.meetCta} →
              </span>
            </div>
            <div
              className="rv-serif rv-hide-sm"
              style={{
                fontSize: 54,
                color: "rgba(42,26,18,0.12)",
                alignSelf: "flex-start",
              }}
            >
              “
            </div>
          </Link>
        </div>
      </section>

      <ReviewsSection
        productId={product.id}
        slug={product.slug}
        reviews={reviews}
        isLoggedIn={isLoggedIn}
        myReview={myReview}
      />
    </main>
  );
}
