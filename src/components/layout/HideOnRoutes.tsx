"use client";

import { usePathname } from "next/navigation";

/** Routes that bring their own header and footer, so the app's chrome is hidden there. */
const STANDALONE_ROUTES = ["/beauty"];

export function HideOnRoutes({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const hidden = STANDALONE_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));
  return hidden ? null : <>{children}</>;
}
