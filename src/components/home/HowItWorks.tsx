import { BadgeCheck, CreditCard, Link2, Scale, ScanBarcode } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const STEPS = [
  { icon: Link2, title: "Connect", text: "Connect your physical smart basket using its QR code or Basket ID." },
  { icon: ScanBarcode, title: "Scan", text: "Scan product barcodes as you shop." },
  { icon: Scale, title: "Verify", text: "The basket's weight sensor verifies products and updates your bill." },
  { icon: CreditCard, title: "Pay", text: "Complete your payment securely using UPI or card." },
  { icon: BadgeCheck, title: "You're Done", text: "Get your digital receipt and skip the checkout queue." },
];

export function HowItWorks() {
  return (
    <section className="reveal mx-auto max-w-[1520px] px-4">
      <SectionHeading title="How RetailMiner Works" />
      <ol className="grid gap-6 lg:grid-cols-5">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="relative flex gap-4 lg:block">
            {i < STEPS.length - 1 && <span aria-hidden className="absolute left-14 right-0 top-7 hidden h-px bg-sage lg:block" />}
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line bg-white text-forest">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-bold text-muted lg:mt-4">STEP 0{i + 1}</p>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
