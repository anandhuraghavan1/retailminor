import Link from "next/link";
import { DemoForm } from "@/components/common/DemoForm";
import { PageShell, textLink } from "@/components/common/PageHeader";

export default function RegisterPage() {
  return (
    <PageShell title="Create account" text="Keep your lists and receipts together." narrow>
      <DemoForm
        submit="Create account"
        notice="Accounts are not available yet, so no account was created."
        fields={[{ name: "name", label: "Name" }, { name: "email", label: "Email", type: "email" }, { name: "password", label: "Password", type: "password" }]}
      />
      <p className="mt-6 text-sm">Already registered? <Link href="/login" className={textLink}>Sign in</Link></p>
    </PageShell>
  );
}
