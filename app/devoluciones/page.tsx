import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LegalDocView } from "@/components/legal-doc";
import { REFUND } from "@/lib/legal";

export const metadata = { title: "Política de devoluciones · Raíces Vivas" };

export default function RefundPage() {
  return (
    <>
      <SiteHeader />
      <LegalDocView doc={REFUND} />
      <SiteFooter />
    </>
  );
}
