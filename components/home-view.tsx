"use client";

import { useMemo, useState } from "react";
import type { Category, Product } from "@/lib/catalog";
import { motif, WEAVE_BG } from "@/lib/motif";
import { useT } from "@/components/language";
import { ProductCard } from "@/components/product-card";
import { HeroSlideshow } from "@/components/hero-slideshow";

const HERO_SWATCH = motif("rombos", ["#22386b", "#5d77b0", "#E8B23A"]);

export function HomeView({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const { t, tr } = useT();
  const [filter, setFilter] = useState<string>("all");

  const regionCount = useMemo(
    () => new Set(products.map((p) => p.region).filter(Boolean)).size,
    [products],
  );

  // Fotos principales ya registradas, para el fundido del hero.
  const heroImages = useMemo(
    () =>
      products
        .map((p) => p.images?.[0])
        .filter((u): u is string => !!u)
        .slice(0, 6),
    [products],
  );

  // Solo categorías que tienen piezas.
  const present = useMemo(
    () =>
      categories.filter((c) => products.some((p) => p.category_id === c.id)),
    [categories, products],
  );

  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => p.category_id === filter);

  const chip = (active: boolean): React.CSSProperties => ({
    fontFamily: "inherit",
    cursor: "pointer",
    fontSize: 13.5,
    fontWeight: 700,
    padding: "9px 16px",
    borderRadius: 999,
    transition: "all .2s",
    border: `1px solid ${active ? "var(--accent)" : "rgba(42,26,18,0.16)"}`,
    background: active ? "var(--accent)" : "transparent",
    color: active ? "#fff" : "#5A4636",
  });

  return (
    <main>
      {/* HERO */}
      <section
        style={{
          position: "relative",
          padding:
            "clamp(48px,8vw,96px) clamp(20px,5vw,64px) clamp(40px,6vw,72px)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.16,
            backgroundImage: WEAVE_BG,
            backgroundSize: "104px 104px",
            maskImage:
              "radial-gradient(120% 90% at 75% 30%,#000,transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(120% 90% at 75% 30%,#000,transparent 75%)",
          }}
        />
        <div
          style={{
            position: "relative",
            maxWidth: 1180,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: "clamp(28px,5vw,64px)",
            alignItems: "center",
          }}
          className="rv-hero-grid"
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 9,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 22,
              }}
            >
              <span
                style={{
                  width: 26,
                  height: 2,
                  background: "var(--accent)",
                  display: "block",
                }}
              />
              {t.kicker}
            </div>
            <h1
              className="rv-serif"
              style={{
                fontSize: "clamp(40px,6.4vw,76px)",
                lineHeight: 1.02,
                margin: "0 0 22px",
                letterSpacing: "-0.5px",
                textWrap: "balance",
              }}
            >
              {t.heroTitle}
            </h1>
            <p
              style={{
                fontSize: "clamp(16px,1.5vw,19px)",
                lineHeight: 1.6,
                color: "#5A4636",
                maxWidth: "30em",
                margin: "0 0 32px",
              }}
            >
              {t.heroBody}
            </p>
            <a
              href="#rv-cat"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "var(--accent)",
                color: "#fff",
                border: "none",
                padding: "15px 26px",
                borderRadius: 999,
                fontFamily: "inherit",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                textDecoration: "none",
                boxShadow: "0 8px 22px rgba(192,54,44,0.28)",
              }}
            >
              {t.heroCta}
              <span style={{ fontSize: 18 }}>→</span>
            </a>
          </div>
          <div style={{ position: "relative" }}>
            <HeroSlideshow images={heroImages} fallback={HERO_SWATCH} />
            <div
              style={{
                position: "absolute",
                bottom: -22,
                right: -14,
                background: "#fff",
                borderRadius: 12,
                padding: "14px 18px",
                boxShadow: "0 14px 30px -10px rgba(42,26,18,0.3)",
                transform: "rotate(1.5deg)",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "#9A6A4A",
                }}
              >
                {t.heroChipK}
              </div>
              <div
                className="rv-serif"
                style={{ fontSize: 24, color: "var(--accent)", lineHeight: 1 }}
              >
                {regionCount}{" "}
                <span
                  style={{
                    fontSize: 14,
                    color: "#2A1A12",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {t.heroChipV}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section
        id="rv-mission"
        style={{
          background: "#2A1A12",
          color: "#FBF4E9",
          padding: "clamp(48px,7vw,86px) clamp(20px,5vw,64px)",
          scrollMarginTop: 70,
        }}
      >
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: "clamp(28px,5vw,60px)",
            alignItems: "start",
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              color: "#E8B23A",
              whiteSpace: "nowrap",
              paddingTop: 10,
            }}
          >
            {t.missionK}
          </div>
          <div>
            <h2
              className="rv-serif"
              style={{
                fontSize: "clamp(28px,3.6vw,46px)",
                lineHeight: 1.1,
                margin: "0 0 20px",
                textWrap: "balance",
              }}
            >
              {t.missionT}
            </h2>
            <p
              style={{
                fontSize: "clamp(15px,1.4vw,18px)",
                lineHeight: 1.65,
                color: "rgba(251,244,233,0.75)",
                maxWidth: "42em",
                margin: 0,
              }}
            >
              {t.missionB}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 14,
                marginTop: 30,
              }}
            >
              {[t.m1, t.m2, t.m3].map((m) => (
                <div
                  key={m}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 14,
                    color: "rgba(251,244,233,0.9)",
                  }}
                >
                  <span style={{ color: "#7DB89A", fontSize: 18 }}>✓</span>
                  {m}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATALOG */}
      <section
        id="rv-cat"
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "clamp(48px,7vw,80px) clamp(20px,5vw,64px)",
          scrollMarginTop: 70,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 14,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 10,
              }}
            >
              {t.gridK}
            </div>
            <h2
              className="rv-serif"
              style={{
                fontSize: "clamp(30px,4vw,50px)",
                lineHeight: 1,
                margin: 0,
              }}
            >
              {t.gridT}
            </h2>
          </div>
          <p
            style={{
              fontSize: 15,
              color: "#7A6A5C",
              maxWidth: "24em",
              margin: "0 0 6px",
            }}
          >
            {t.gridB}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            margin: "24px 0 34px",
          }}
        >
          <button onClick={() => setFilter("all")} style={chip(filter === "all")}>
            {t.filterAll}
          </button>
          {present.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              style={chip(filter === c.id)}
            >
              {tr(c.label)}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(264px,1fr))",
            gap: "clamp(18px,2vw,30px)",
          }}
        >
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
