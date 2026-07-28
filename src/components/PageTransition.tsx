"use client";

/* R46: every route change animates, never a hard cut. Static export has no
   view-transition-capable SSR hook for Next's client-side navigation, so this
   keys a wrapper on the pathname: React remounts it on every route change,
   restarting the CSS fade/slide-in defined in site.css (.page-enter).
   prefers-reduced-motion is handled in CSS, not here. */

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
