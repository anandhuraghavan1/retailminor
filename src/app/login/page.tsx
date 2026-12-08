import Link from "next/link";
import { DemoForm } from "@/components/common/DemoForm";
import { PageShell, textLink } from "@/components/common/PageHeader";

export default function LoginPage() {
  return (
    <PageShell title="Sign in" text="See your lists and purchases." narrow>
      <DemoForm
        submit="Sign in"
        notice="Accounts are not available yet, so you have not been signed in."
        fields={[{ name: "email", label: "Email", type: "email" }, { name: "password", label: "Password", type: "password" }]}
      />
      <p className="mt-6 text-sm"><Link href="/register" className={textLink}>Create an account</Link> · <Link href="/forgot-password" className={textLink}>Forgot password</Link></p>
    </PageShell>
  );
}
