import Link from "next/link";
import { Faq } from "@/components/common/Faq";
import { PageShell, textLink } from "@/components/common/PageHeader";

export default function SupportPage() {
  return (
    <PageShell title="Help centre" text="Answers to common questions." narrow>
      <Faq />
      <p className="mt-6 text-sm">Still stuck? Ask a staff member in the store, or see <Link href="/contact" className={textLink}>Contact us</Link>.</p>
    </PageShell>
  );
}
