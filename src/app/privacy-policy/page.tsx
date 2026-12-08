import { PageShell } from "@/components/common/PageHeader";

const SECTIONS = [
  ["What is stored", "This version keeps your connected Basket ID, basket contents and shopping list in your own browser."],
  ["Payments", "Payment is simulated in this version. No money is taken."],
  ["Removing your data", "Clearing this site's data in your browser removes what is stored."],
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell title="Privacy policy" text="Draft for this project. Have it reviewed before going live." narrow>
      {SECTIONS.map(([heading, text]) => (
        <section key={heading} className="mb-6">
          <h2 className="font-bold">{heading}</h2>
          <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
        </section>
      ))}
    </PageShell>
  );
}
