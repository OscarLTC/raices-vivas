"use client";

import Link from "next/link";
import { useT } from "@/components/language";

const EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL;
const PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE;
const WA = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/[^0-9]/g, "");

export function ContactBlock({ showCta = true }: { showCta?: boolean }) {
  const { tr } = useT();
  const row: React.CSSProperties = {
    display: "flex",
    gap: 8,
    fontSize: 15,
    color: "#3A2A1E",
  };
  const k: React.CSSProperties = { color: "#9A6A4A", minWidth: 90 };

  return (
    <div
      style={{
        background: "#2A1A12",
        color: "#FBF4E9",
        borderRadius: 16,
        padding: "clamp(20px,3vw,28px)",
        marginTop: 12,
      }}
    >
      <h3 className="rv-serif" style={{ fontSize: 20, margin: "0 0 14px" }}>
        {tr({ es: "Contacto", en: "Contact" })}
      </h3>
      <div style={{ display: "grid", gap: 8 }}>
        {EMAIL && (
          <div style={{ ...row, color: "rgba(251,244,233,0.9)" }}>
            <span style={{ ...k, color: "#E8B23A" }}>
              {tr({ es: "Correo", en: "Email" })}
            </span>
            <a href={`mailto:${EMAIL}`} style={{ color: "inherit" }}>
              {EMAIL}
            </a>
          </div>
        )}
        {PHONE && (
          <div style={{ ...row, color: "rgba(251,244,233,0.9)" }}>
            <span style={{ ...k, color: "#E8B23A" }}>
              {tr({ es: "Teléfono", en: "Phone" })}
            </span>
            <a href={`tel:${PHONE}`} style={{ color: "inherit" }}>
              {PHONE}
            </a>
          </div>
        )}
        {WA && (
          <div style={{ ...row, color: "rgba(251,244,233,0.9)" }}>
            <span style={{ ...k, color: "#E8B23A" }}>WhatsApp</span>
            <a
              href={`https://wa.me/${WA}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit" }}
            >
              +{WA}
            </a>
          </div>
        )}
      </div>
      {showCta && (
        <Link
          href="/reclamo"
          style={{
            display: "inline-block",
            marginTop: 18,
            background: "var(--accent)",
            color: "#fff",
            textDecoration: "none",
            padding: "11px 22px",
            borderRadius: 999,
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          {tr({
            es: "Registrar un reclamo o reembolso",
            en: "File a claim or refund request",
          })}
        </Link>
      )}
    </div>
  );
}
