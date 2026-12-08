import Link from "next/link";
import { DemoForm } from "@/components/common/DemoForm";
import { PageShell, textLink } from "@/components/common/PageHeader";

export default function ForgotPasswordPage() {
  return (
    <PageShell title="Reset password" text="Enter the email on your account." narrow>
      <DemoForm
        submit="Send reset link"
        notice="Password reset is not available yet, so no email was sent."
        fields={[{ name: "email", label: "Email", type: "email" }]}
      />
      <p className="mt-6 text-sm"><Link href="/login" className={textLink}>Back to sign in</Link></p>
    </PageShell>
  );
}
