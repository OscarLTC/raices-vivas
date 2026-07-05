import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ClaimForm } from "@/components/claim-form";
import { ContactBlock } from "@/components/contact-block";

export const metadata = { title: "Reclamos y reembolsos · Raíces Vivas" };

export default function ClaimPage() {
  return (
    <>
      <SiteHeader />
      <main
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "clamp(40px,7vw,72px) clamp(20px,5vw,40px)",
        }}
      >
        <h1
          className="rv-serif"
          style={{ fontSize: "clamp(32px,5vw,52px)", margin: "0 0 10px" }}
        >
          Reclamos y reembolsos
        </h1>
        <p style={{ color: "#5A4636", fontSize: 17, lineHeight: 1.6, margin: "0 0 8px" }}>
          Registra aquí tu solicitud. Una persona de nuestro equipo la revisará
          y verificará antes de responder. Todo queda registrado para su
          seguimiento.
        </p>
        <p style={{ fontSize: 14, color: "#7A6A5C", margin: "0 0 28px" }}>
          Revisa antes nuestra{" "}
          <Link
            href="/devoluciones"
            style={{ color: "var(--accent)", fontWeight: 600 }}
          >
            Política de devoluciones
          </Link>
          .
        </p>

        <ClaimForm />

        <div style={{ marginTop: 28 }}>
          <ContactBlock showCta={false} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
