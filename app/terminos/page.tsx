import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LegalDocView } from "@/components/legal-doc";
import { TERMS } from "@/lib/legal";

export const metadata = { title: "Términos y Condiciones · Raíces Vivas" };

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <LegalDocView doc={TERMS} />
      <SiteFooter />
    </>
  );
}
