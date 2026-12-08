export function PageShell({ title, text, narrow, children }: { title: string; text?: string; narrow?: boolean; children: React.ReactNode }) {
  return (
    <div className={`mx-auto px-4 py-8 ${narrow ? "max-w-3xl" : "max-w-[1520px]"}`}>
      <h1 className="text-3xl font-extrabold">{title}</h1>
      {text && <p className="mt-1 text-muted">{text}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

export const primaryButton = "inline-flex h-12 items-center justify-center rounded-[3px] bg-forest px-6 text-sm font-semibold text-white hover:bg-ink";
export const textLink = "font-medium underline underline-offset-4 hover:text-forest";
export const panel = "rounded-[10px] border border-line bg-white";
