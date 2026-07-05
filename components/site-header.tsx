"use client";

import Link from "next/link";
import { useT } from "@/components/language";

export function SiteHeader() {
  const { t, lang, setLang } = useT();

  const langBtn = (on: boolean): React.CSSProperties => ({
    fontFamily: "inherit",
    cursor: "pointer",
    border: "none",
    padding: "7px 12px",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.5px",
    background: on ? "var(--accent)" : "transparent",
    color: on ? "#fff" : "#7A6A5C",
  });

  const navLink: React.CSSProperties = {
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    color: "#5A4636",
    textDecoration: "none",
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        padding: "16px clamp(20px,5vw,64px)",
        background: "rgba(251,244,233,0.86)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(42,26,18,0.1)",
      }}
    >
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <svg width="30" height="30" viewBox="0 0 60 60" style={{ flex: "none" }}>
          <rect width="60" height="60" rx="6" fill="var(--accent)" />
          <path
            d="M30 9 L51 30 L30 51 L9 30 Z"
            fill="none"
            stroke="#F7D45B"
            strokeWidth="3.5"
          />
          <path d="M30 19 L41 30 L30 41 L19 30 Z" fill="#F7D45B" opacity="0.55" />
          <path d="M30 26 L34 30 L30 34 L26 30 Z" fill="#fff" />
        </svg>
        <div style={{ lineHeight: 1 }}>
          <div className="rv-serif" style={{ fontSize: 21, letterSpacing: "0.2px" }}>
            Raíces Vivas
          </div>
          <div
            style={{
              fontSize: 9.5,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#9A6A4A",
              marginTop: 2,
            }}
          >
            Perú · Hecho a mano
          </div>
        </div>
      </Link>

      <nav style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <span
          className="rv-nav-links"
          style={{ display: "flex", alignItems: "center", gap: 22 }}
        >
          <Link href="/#rv-cat" style={navLink}>
            {t.navCat}
          </Link>
          <Link href="/#rv-mission" style={navLink}>
            {t.navAbout}
          </Link>
        </span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            border: "1px solid rgba(42,26,18,0.18)",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <button onClick={() => setLang("es")} style={langBtn(lang === "es")}>
            ES
          </button>
          <button onClick={() => setLang("en")} style={langBtn(lang === "en")}>
            EN
          </button>
        </div>
      </nav>
    </header>
  );
}
