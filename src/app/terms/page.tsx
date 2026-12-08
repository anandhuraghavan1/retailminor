import { PageShell } from "@/components/common/PageHeader";

const SECTIONS = [
  ["Using a smart basket", "Scan every item before placing it in the basket."],
  ["Prices", "The price shown on your bill at payment is the price charged."],
  ["Verification", "Store staff may check a basket when the weight does not match the scanned items."],
];

export default function TermsPage() {
  return (
    <PageShell title="Terms and conditions" text="Draft for this project. Have it reviewed before going live." narrow>
      {SECTIONS.map(([heading, text]) => (
        <section key={heading} className="mb-6">
          <h2 className="font-bold">{heading}</h2>
          <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
        </section>
      ))}
    </PageShell>
  );
}
