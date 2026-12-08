import Link from "next/link";
import { DemoForm } from "@/components/common/DemoForm";
import { PageShell, textLink } from "@/components/common/PageHeader";

export default function ContactPage() {
  return (
    <PageShell title="Contact us" text="For anything urgent, ask a staff member in the store." narrow>
      <DemoForm
        submit="Send message"
        notice="Messaging is not connected yet, so your message was not sent."
        fields={[{ name: "name", label: "Name" }, { name: "email", label: "Email", type: "email" }, { name: "message", label: "Message", type: "textarea" }]}
      />
      <p className="mt-6 text-sm"><Link href="/support" className={textLink}>Visit the help centre</Link></p>
    </PageShell>
  );
}
