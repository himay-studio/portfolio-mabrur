// =============================================================================
// _lib/capi.ts — Meta Conversions API (CAPI) helper (R36 tracking plumbing).
// =============================================================================
// Mirrors the production-himaystudio apps/functions/_lib/capi.ts pattern.
// No-op-safe: if META_PIXEL_ID or META_CAPI_ACCESS_TOKEN is missing, the
// build and deploy MUST stay green and the client Pixel/server CAPI must skip
// silently, never throw or block render (R36).
// =============================================================================

import type { Env } from "../_types";

export const GRAPH_API_VERSION = "v23.0";

export type CapiEventInput = {
  eventName: string;
  eventId: string;
  eventSourceUrl?: string;
  customData?: Record<string, unknown>;
  clientIp?: string;
  clientUserAgent?: string;
};

export async function sendCapiEvent(env: Env, input: CapiEventInput): Promise<void> {
  const pixelId = (env.META_PIXEL_ID ?? "").trim();
  const accessToken = (env.META_CAPI_ACCESS_TOKEN ?? "").trim();
  if (!pixelId || !accessToken) return;
  if (!input.eventName || !input.eventId) return;

  const userData: Record<string, string> = {};
  if (input.clientIp) userData.client_ip_address = input.clientIp;
  if (input.clientUserAgent) userData.client_user_agent = input.clientUserAgent;

  const event: Record<string, unknown> = {
    event_name: input.eventName,
    event_id: input.eventId,
    event_time: Math.floor(Date.now() / 1000),
    action_source: "website",
    user_data: userData,
  };
  if (input.eventSourceUrl) event.event_source_url = input.eventSourceUrl;
  if (input.customData && Object.keys(input.customData).length > 0) {
    event.custom_data = input.customData;
  }

  try {
    const response = await fetch(`https://graph.facebook.com/${GRAPH_API_VERSION}/${pixelId}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: [event], access_token: accessToken }),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error(`Meta CAPI ${response.status} for ${input.eventName}: ${detail.slice(0, 500)}`);
    }
  } catch (error) {
    console.error(`Meta CAPI failed for ${input.eventName}:`, error);
  }
}
