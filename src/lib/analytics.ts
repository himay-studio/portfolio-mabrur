/**
 * R36: tracking plumbing (GTM + GA4 + Meta Pixel/CAPI), env-driven, no-op-safe.
 *
 * GTM container is shared across himaystudio.com + every portfolio subdomain
 * (one GA4 property rollup), so its ID is a fixed constant, not env-gated.
 * GA4 itself is delivered THROUGH that GTM container, no separate gtag.js tag.
 *
 * The Meta Pixel ID is safe to expose to the browser (it is not a secret), so
 * it is read from the NEXT_PUBLIC_ build-time env var. The CAPI access token
 * stays server-only (functions/_lib/capi.ts) and is never sent to the client.
 * When NEXT_PUBLIC_META_PIXEL_ID is unset, trackEvent() and the Pixel script
 * both no-op — build/deploy and render are never blocked (R36).
 */
export const GTM_ID = "GTM-WZJZTSKG";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

/**
 * HIM-356 classification dimension for retargeting audiences. Mabrur is an
 * Umroh & Haji travel agency (see src/data/paket.ts, src/data/pembimbing.ts),
 * so this reads as a travel/pilgrimage services site. There is no dedicated
 * site-config object in this repo (the canonical URL lives inline in
 * layout.tsx as a plain string), so this constant is the single source of
 * truth for the category and is threaded through every tracking channel
 * below under the identical key `portfolio_category`.
 */
export const PORTFOLIO_CATEGORY: string | null = "services";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function newEventId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `evt_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }
}

/**
 * Fire a Meta Pixel event client-side (if the Pixel loaded) and relay the
 * same event to the server CAPI endpoint with a shared eventId for dedup.
 * Safe to call unconditionally: no-ops quietly when tracking isn't active.
 */
export function trackEvent(eventName: string, customData?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const eventId = newEventId();
  // HIM-356: fold portfolio_category into every event's custom_data, never
  // overriding a caller-supplied value, and contributing nothing when the
  // category is absent.
  const payload: Record<string, unknown> = {
    ...(PORTFOLIO_CATEGORY ? { portfolio_category: PORTFOLIO_CATEGORY } : {}),
    ...customData,
  };

  try {
    window.fbq?.("track", eventName, payload, { eventID: eventId });
  } catch {
    /* ignore */
  }

  try {
    fetch("/api/meta-events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventName,
        eventId,
        eventSourceUrl: window.location.href,
        customData: payload,
      }),
      keepalive: true,
    }).catch(() => {
      /* no-op: tracking is not owner-activated yet, or the request failed in transit */
    });
  } catch {
    /* ignore */
  }
}
