import Link from "next/link";
import { Faq } from "@/components/common/Faq";
import { PageShell, primaryButton } from "@/components/common/PageHeader";

const STEPS = [
  ["Connect", "Pick up a smart basket at the entrance. Enter its Basket ID to link it to your phone."],
  ["Scan", "Scan each barcode before the item goes in. Your bill updates straight away."],
  ["Verify", "The basket weighs its contents. This checks that what is inside matches what you scanned."],
  ["Pay", "Pay by UPI or card from your basket. There is no billing counter to queue at."],
  ["Exit", "You get a digital receipt and an exit pass. Show the pass on your way out."],
];

export default function HowItWorksPage() {
  return (
    <PageShell title="How it works" text="Five steps from entrance to exit." narrow>
      <ol className="divide-y divide-line border-y border-line">
        {STEPS.map(([title, text], i) => (
          <li key={title} className="flex gap-5 py-5">
            <span className="font-display text-2xl font-extrabold text-sage">{i + 1}</span>
            <div>
              <h2 className="text-lg font-bold">{title}</h2>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mt-10 text-xl font-bold">When the weight does not match</h2>
      <p className="mt-2 text-muted">You will see a weight mismatch warning and payment is paused. Check for an item that was not scanned, or one that was scanned but not placed in the basket, then try again.</p>
      <h2 className="mb-4 mt-10 text-xl font-bold">Common questions</h2>
      <Faq />
      <Link href="/connect-basket" className={`${primaryButton} mt-8`}>Connect your basket</Link>
    </PageShell>
  );
}
