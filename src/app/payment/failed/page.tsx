import Link from "next/link";
import { CircleX } from "lucide-react";
import { PageShell, primaryButton, textLink } from "@/components/common/PageHeader";

export default function PaymentFailedPage() {
  return (
    <PageShell title="Payment failed" text="Nothing was charged. Your basket is unchanged." narrow>
      <CircleX className="h-12 w-12 text-red-700" />
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <Link href="/checkout" className={primaryButton}>Try again</Link>
        <Link href="/support" className={textLink}>Get help</Link>
      </div>
    </PageShell>
  );
}
