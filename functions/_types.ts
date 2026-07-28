// =============================================================================
// _types.ts — shared types for functions/ (Cloudflare Pages Functions).
// File prefix `_` = not a route, only a helper imported by sibling functions.
//
// Minimal structural types for the Cloudflare binding we actually use (Meta
// CAPI env vars). No @cloudflare/workers-types dependency, matching the
// production-himaystudio apps/functions/_types.ts convention, so the static
// export build stays clean.
// =============================================================================

export type Env = {
  // Meta Conversions API (R36). Set as Pages env vars/secrets on the
  // himaystudio-portfolio-mabrur project. Until both are set, sendCapiEvent()
  // no-ops and the build/deploy stays green (R36 no-op-safe requirement).
  META_PIXEL_ID?: string;
  META_CAPI_ACCESS_TOKEN?: string;
};

export type AppContext<Params = Record<string, string>> = {
  request: Request;
  env: Env;
  params: Params;
  waitUntil: (promise: Promise<unknown>) => void;
  data: Record<string, unknown>;
};
