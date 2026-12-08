import { FAQS } from "@/constants/faqs";

export function Faq() {
  return (
    <div className="divide-y divide-line rounded-[10px] border border-line bg-white">
      {FAQS.map(([question, answer]) => (
        <details key={question} className="px-5">
          <summary className="cursor-pointer py-4 font-semibold">{question}</summary>
          <p className="pb-4 text-sm leading-relaxed text-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}
