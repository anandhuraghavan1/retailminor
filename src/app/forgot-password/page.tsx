import Link from "next/link";
import { DemoForm } from "@/components/common/DemoForm";
import { PageShell, textLink } from "@/components/common/PageHeader";

export default function ForgotPasswordPage() {
  return (
    <PageShell title="Reset password" text="Enter the email associated with your account." narrow>
      <DemoForm
        submit="Request password reset"
        notice="If your email is registered, please contact store support to complete your password reset."
        fields={[{ name: "email", label: "Email", type: "email" }]}
      />
      <p className="mt-6 text-sm"><Link href="/login" className={textLink}>Back to sign in</Link></p>
    </PageShell>
  );
}
