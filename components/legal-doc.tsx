"use client";

import { useT } from "@/components/language";
import type { LegalDoc } from "@/lib/legal";
import { ContactBlock } from "@/components/contact-block";

export function LegalDocView({ doc }: { doc: LegalDoc }) {
  const { tr } = useT();
  return (
    <main
      style={{
        maxWidth: 820,
        margin: "0 auto",
        padding: "clamp(40px,7vw,80px) clamp(20px,5vw,40px)",
      }}
    >
      <h1
        className="rv-serif"
        style={{ fontSize: "clamp(32px,5vw,52px)", margin: "0 0 10px" }}
      >
        {tr(doc.title)}
      </h1>
      <p style={{ color: "#5A4636", fontSize: 17, margin: "0 0 6px" }}>
        {tr(doc.intro)}
      </p>
      <p style={{ fontSize: 12, color: "#9A6A4A", margin: "0 0 34px" }}>
        {tr({ es: "Actualizado", en: "Updated" })}: {doc.updated}
      </p>

      {doc.sections.map((s, i) => (
        <section key={i} style={{ marginBottom: 26 }}>
          <h2 className="rv-serif" style={{ fontSize: 21, margin: "0 0 8px" }}>
            {tr(s.heading)}
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.7,
              color: "#3A2A1E",
              margin: 0,
            }}
          >
            {tr(s.body)}
          </p>
        </section>
      ))}

      <ContactBlock />
    </main>
  );
}
