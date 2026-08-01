"use client";

/**
 * HIM-360: trackEvent() (src/lib/analytics.ts) was defined for Lead/Contact
 * events but never called anywhere in this repo (found during HIM-356,
 * out of scope there). This component wires it up: a global click listener
 * that fires Lead for WhatsApp links and Contact for email/phone links,
 * mirroring the WA/email/phone -> Lead/Contact convention already live
 * across the rest of the portfolio fleet (e.g. portfolio-kirana).
 */
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const WA_PATTERN = /wa\.me|api\.whatsapp\.com|^whatsapp:/i;

type LeadMethod = "whatsapp" | "email" | "phone";

function leadMethodFromHref(href: string): LeadMethod | null {
  if (WA_PATTERN.test(href)) return "whatsapp";
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";
  return null;
}

function labelFromAnchor(anchor: Element): string {
  const explicit =
    anchor.getAttribute("data-track") || anchor.getAttribute("aria-label");
  if (explicit) return explicit;
  const text = (anchor.textContent || "").replace(/\s+/g, " ").trim();
  if (text) return text.slice(0, 80);
  return "cta";
}

let lastLeadKey = "";
let lastLeadAt = 0;

export default function LeadTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.type === "auxclick" && event.button !== 1) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!anchor) return;
      const method = leadMethodFromHref(anchor.getAttribute("href") || "");
      if (!method) return;

      const sourceLabel = `${labelFromAnchor(anchor)} (${window.location.pathname})`;
      const key = `${method}|${sourceLabel}`;
      const now = Date.now();
      if (key === lastLeadKey && now - lastLeadAt < 1500) return;
      lastLeadKey = key;
      lastLeadAt = now;

      const customData = {
        content_name: sourceLabel,
        content_category: method,
      };
      if (method === "whatsapp") {
        trackEvent("Lead", customData);
      } else {
        trackEvent("Contact", customData);
      }
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
