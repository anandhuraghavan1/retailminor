"use client";

import { useState } from "react";
import { primaryButton } from "@/components/common/PageHeader";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "password" | "textarea";
}

/** Form with no backend yet: validates, then says plainly that nothing was sent. */
export function DemoForm({ fields, submit, notice }: { fields: Field[]; submit: string; notice: string }) {
  const [done, setDone] = useState(false);
  const input = "mt-1.5 w-full rounded-[3px] border border-line bg-white px-3 text-sm outline-none focus:border-forest";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="max-w-md space-y-4"
    >
      {fields.map(({ name, label, type = "text" }) => (
        <label key={name} className="block text-sm font-semibold">
          {label}
          {type === "textarea" ? (
            <textarea name={name} required rows={5} className={`${input} py-2 font-normal`} />
          ) : (
            <input name={name} type={type} required minLength={type === "password" ? 8 : undefined} className={`${input} h-11 font-normal`} />
          )}
        </label>
      ))}
      <button className={`${primaryButton} w-full`}>{submit}</button>
      {done && <p role="status" className="rounded-[3px] bg-gold/30 px-4 py-3 text-sm">{notice}</p>}
    </form>
  );
}
