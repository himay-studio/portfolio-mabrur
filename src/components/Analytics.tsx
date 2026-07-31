import Script from "next/script";
import { GTM_ID, META_PIXEL_ID, PORTFOLIO_CATEGORY } from "@/lib/analytics";

/** R36: noscript fallback, rendered immediately after the opening <body> tag. */
export function GtmBodyNoscript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="gtm"
      />
    </noscript>
  );
}

/**
 * R36: Meta Pixel, no-op-safe. Renders nothing when NEXT_PUBLIC_META_PIXEL_ID
 * is unset (owner hasn't activated tracking yet) so the build never depends
 * on the secret being present.
 */
export function MetaPixelScript() {
  if (!META_PIXEL_ID) return null;
  // HIM-356: same portfolio_category payload on both the Pixel PageView
  // params and the CAPI custom_data below, so a category-absent site sends
  // `{}` to both rather than an empty string or a literal "undefined".
  const categoryData = PORTFOLIO_CATEGORY ? { portfolio_category: PORTFOLIO_CATEGORY } : {};
  const categoryJson = JSON.stringify(categoryData);
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');var __himayEventId=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():('ev.'+Date.now()+'.'+Math.random().toString(36).slice(2));fbq('track','PageView',${categoryJson},{eventID:__himayEventId});try{fetch('/api/meta-events',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({eventName:'PageView',eventID:__himayEventId,eventSourceUrl:window.location.href,customData:${categoryJson}})}).catch(function(){});}catch(e){}`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element -- Meta Pixel noscript fallback requires a plain img */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
