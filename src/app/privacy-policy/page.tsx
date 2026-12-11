import { PageShell } from "@/components/common/PageHeader";

const SECTIONS = [
  [
    "What is stored",
    "We store your account details, connected Basket ID, shopping list, and digital receipts so you can access them across visits.",
  ],
  [
    "Payments",
    "Self-checkout transactions are processed securely via UPI or Card and recorded with your digital exit pass.",
  ],
  [
    "Managing your data",
    "You can sign out, clear your local basket state, or contact store support to update or remove your account data.",
  ],
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell title="Privacy policy" text="How RetailMiner handles your account and shopping data." narrow>
      {SECTIONS.map(([heading, text]) => (
        <section key={heading} className="mb-6">
          <h2 className="font-bold">{heading}</h2>
          <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
        </section>
      ))}
    </PageShell>
  );
}
