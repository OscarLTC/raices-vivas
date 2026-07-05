"use client";

import Link from "next/link";
import { useT } from "@/components/language";

export function SiteFooter() {
  const { t, tr } = useT();
  const footerLink: React.CSSProperties = {
    color: "rgba(251,244,233,0.75)",
    textDecoration: "none",
    fontWeight: 600,
  };
  return (
    <footer
      style={{
        background: "#1E120B",
        color: "#FBF4E9",
        padding: "clamp(44px,6vw,72px) clamp(20px,5vw,64px)",
      }}
    >
      <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
        <svg width="38" height="38" viewBox="0 0 60 60" style={{ marginBottom: 20 }}>
          <path
            d="M30 4 L56 30 L30 56 L4 30 Z"
            fill="none"
            stroke="#E8B23A"
            strokeWidth="3"
          />
          <path d="M30 16 L44 30 L30 44 L16 30 Z" fill="#E8B23A" opacity="0.45" />
          <path d="M30 25 L35 30 L30 35 L25 30 Z" fill="var(--accent)" />
        </svg>
        <h2
          className="rv-serif"
          style={{
            fontSize: "clamp(24px,3.4vw,40px)",
            lineHeight: 1.15,
            margin: "0 auto 18px",
            maxWidth: "18em",
            textWrap: "balance",
          }}
        >
          {t.footerT}
        </h2>
        <p
          style={{
            fontSize: 13,
            letterSpacing: "1px",
            color: "rgba(251,244,233,0.5)",
            margin: 0,
          }}
        >
          {t.footerB}
        </p>
        <nav
          style={{
            display: "flex",
            gap: 18,
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: 22,
            fontSize: 13,
          }}
        >
          <Link href="/terminos" style={footerLink}>
            {tr({ es: "Términos y Condiciones", en: "Terms & Conditions" })}
          </Link>
          <Link href="/devoluciones" style={footerLink}>
            {tr({ es: "Política de devoluciones", en: "Refund Policy" })}
          </Link>
          <Link href="/reclamo" style={footerLink}>
            {tr({ es: "Reclamos y reembolsos", en: "Claims & refunds" })}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
