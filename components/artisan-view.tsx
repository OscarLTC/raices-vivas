"use client";

import Link from "next/link";
import type { Artisan, Product } from "@/lib/catalog";
import { imageOrMotif } from "@/lib/motif";
import { useT } from "@/components/language";
import { waArtisan } from "@/lib/whatsapp";
import { WhatsappIcon } from "@/components/whatsapp-icon";

export function ArtisanView({
  artisan,
  products,
}: {
  artisan: Artisan;
  products: Product[];
}) {
  const { t, tr, lang } = useT();

  const storyBlock = (label: string, body: string | null | undefined) => (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "clamp(20px,4vw,48px)",
          alignItems: "start",
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "#E8B23A",
            whiteSpace: "nowrap",
            paddingTop: 6,
          }}
        >
          {label}
        </div>
        <p
          style={{
            fontSize: "clamp(15px,1.4vw,18px)",
            lineHeight: 1.7,
            color: "rgba(251,244,233,0.85)",
            margin: 0,
          }}
        >
          {body}
        </p>
      </div>
    </>
  );

  const divider = (
    <div style={{ height: 1, background: "rgba(251,244,233,0.14)" }} />
  );

  return (
    <main>
      <div
        style={{
          maxWidth: 1100,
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
          ← {t.backPiece}
        </Link>
      </div>

      <section
        className="rv-two-col"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "14px clamp(20px,5vw,64px) clamp(36px,5vw,56px)",
          display: "grid",
          gridTemplateColumns: "0.9fr 1.1fr",
          gap: "clamp(28px,4vw,56px)",
          alignItems: "center",
        }}
      >
        <div
          style={{
            ...imageOrMotif(
              artisan.photo_url,
              artisan.palette,
              artisan.motif,
              "1 / 1",
              "80px 80px",
            ),
            border: "7px solid #fff",
            boxShadow: "0 24px 50px -22px rgba(42,26,18,0.4)",
          }}
        />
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
            <span style={{ width: 24, height: 2, background: "var(--accent)" }} />
            {tr(artisan.role)}
          </div>
          <h1
            className="rv-serif"
            style={{
              fontSize: "clamp(38px,5vw,62px)",
              lineHeight: 1,
              margin: "0 0 12px",
            }}
          >
            {artisan.name}
          </h1>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 15,
              color: "#7A6A5C",
              marginBottom: 22,
            }}
          >
            <span style={{ color: "var(--accent)" }}>◆</span>
            {artisan.region}
          </div>
          <p
            className="rv-serif"
            style={{
              fontStyle: "italic",
              fontSize: "clamp(19px,2.2vw,26px)",
              lineHeight: 1.35,
              color: "#2A1A12",
              margin: 0,
              textWrap: "balance",
            }}
          >
            “{tr(artisan.quote)}”
          </p>
        </div>
      </section>

      <section
        style={{
          background: "#2A1A12",
          color: "#FBF4E9",
          padding: "clamp(40px,6vw,72px) clamp(20px,5vw,64px)",
        }}
      >
        <div
          style={{
            maxWidth: 920,
            margin: "0 auto",
            display: "grid",
            gap: 36,
          }}
        >
          {storyBlock(t.aStory, tr(artisan.story))}
          {divider}
          {storyBlock(t.secInspiration, tr(artisan.inspiration))}
          {divider}
          {storyBlock(t.secValue, tr(artisan.value))}
          <a
            href={waArtisan(artisan, lang)}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              justifySelf: "start",
              display: "inline-flex",
              alignItems: "center",
              gap: 11,
              background: "#25D366",
              color: "#0A2E17",
              textDecoration: "none",
              padding: "15px 26px",
              borderRadius: 999,
              fontWeight: 800,
              fontSize: 16,
              marginTop: 4,
            }}
          >
            <WhatsappIcon />
            {t.contactArtisan}
          </a>
        </div>
      </section>

      <section
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(40px,6vw,70px) clamp(20px,5vw,64px)",
        }}
      >
        <h2
          className="rv-serif"
          style={{
            fontSize: "clamp(26px,3.4vw,40px)",
            margin: "0 0 26px",
          }}
        >
          {t.aProducts}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(248px,1fr))",
            gap: 24,
          }}
        >
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/producto/${p.slug}`}
              className="rv-card"
              style={{
                display: "block",
                textDecoration: "none",
                color: "inherit",
                background: "#fff",
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid rgba(42,26,18,0.08)",
              }}
            >
              <div style={imageOrMotif(p.images?.[0], p.palette, p.motif)} />
              <div style={{ padding: "16px 18px 18px" }}>
                <h3
                  className="rv-serif"
                  style={{ fontSize: 20, margin: "0 0 8px" }}
                >
                  {tr(p.name)}
                </h3>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontWeight: 800, fontSize: 15 }}>{p.price}</span>
                  <span
                    style={{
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
          ))}
        </div>
      </section>
    </main>
  );
}
