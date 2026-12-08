import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { PageShell, primaryButton, textLink } from "@/components/common/PageHeader";

export default function PaymentSuccessPage() {
  return (
    <PageShell title="Payment complete" text="Show your exit pass on the way out." narrow>
      <CircleCheck className="h-12 w-12 text-forest" />
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <Link href="/orders" className={primaryButton}>View purchase history</Link>
        <Link href="/" className={textLink}>Back to home</Link>
      </div>
    </PageShell>
  );
}
