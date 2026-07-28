// =============================================================================
// POST /api/meta-events — Meta Conversions API relay (R36 tracking plumbing).
// =============================================================================
// Called by src/lib/analytics.ts alongside the client-side Meta Pixel fbq()
// call, sharing the same eventId for client/server dedup. No-op-safe: when
// META_PIXEL_ID / META_CAPI_ACCESS_TOKEN are absent from the Pages
// environment, this returns 204 immediately without throwing (R36).
// =============================================================================

import type { AppContext } from "../_types";
import { sendCapiEvent } from "../_lib/capi";

type EventPayload = {
  eventName?: unknown;
  eventId?: unknown;
  eventSourceUrl?: unknown;
  customData?: unknown;
};

export const onRequestPost = async (context: AppContext): Promise<Response> => {
  const { env, request } = context;
  const pixelId = (env.META_PIXEL_ID ?? "").trim();
  const accessToken = (env.META_CAPI_ACCESS_TOKEN ?? "").trim();

  // No-op-safe: never block/fail the client when tracking isn't activated yet.
  if (!pixelId || !accessToken) {
    return new Response(null, { status: 204 });
  }

  let body: EventPayload;
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 204 });
  }

  const eventName = typeof body.eventName === "string" ? body.eventName.trim().slice(0, 64) : "";
  const eventId = typeof body.eventId === "string" ? body.eventId.trim().slice(0, 128) : "";
  if (!eventName || !eventId) {
    return new Response(null, { status: 204 });
  }

  const eventSourceUrl = typeof body.eventSourceUrl === "string" ? body.eventSourceUrl.slice(0, 512) : undefined;
  const customData =
    body.customData && typeof body.customData === "object" ? (body.customData as Record<string, unknown>) : undefined;

  context.waitUntil(
    sendCapiEvent(env, {
      eventName,
      eventId,
      eventSourceUrl,
      customData,
      clientIp: request.headers.get("cf-connecting-ip") ?? undefined,
      clientUserAgent: request.headers.get("user-agent") ?? undefined,
    })
  );

  return new Response(null, { status: 204 });
};
