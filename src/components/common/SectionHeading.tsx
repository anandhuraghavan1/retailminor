import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  text?: string;
  icon?: React.ReactNode;
  href?: string;
  linkLabel?: string;
}

export function SectionHeading({ title, text, icon, href, linkLabel }: Props) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
          {title}
          {icon}
        </h2>
        {text && <p className="mt-2 text-muted">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-forest hover:underline">
          {linkLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
