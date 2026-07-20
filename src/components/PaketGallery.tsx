"use client";

import { useState, type KeyboardEvent } from "react";
import { Media } from "@/components/Media";

/**
 * R18 ecommerce-style paket gallery. This is the Komodrift HIM-118 fix made
 * durable: clickable thumbnails swap the main image with a CROSSFADE (not an
 * instant jump, not a scroll-snap carousel), the active thumbnail carries a
 * visible gold-ring selected state, thumbnails are real <button>s reachable
 * by Tab and activated by Enter/Space, and ArrowLeft/Right on the stage also
 * navigates. Each slide is a <Media> so Stage 2 shows annotated placeholders
 * and Stage 3 shows real <img> with the same crossfade.
 */
export default function PaketGallery({
  images,
  alts,
  ratio = "4/3",
  labels,
}: {
  images: string[];
  alts: string[];
  ratio?: string;
  labels?: string[];
}) {
  const [active, setActive] = useState(0);

  const go = (i: number) => setActive((i + images.length) % images.length);

  const onStageKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  };

  return (
    <div className="pg">
      <div
        className="pg-stage"
        style={{ aspectRatio: ratio }}
        tabIndex={0}
        role="group"
        aria-label="Galeri foto paket, gunakan panah kiri kanan untuk berpindah"
        onKeyDown={onStageKey}
      >
        {images.map((src, i) => (
          <div key={i} className={`pg-slide${i === active ? " active" : ""}`} aria-hidden={i !== active}>
            <Media
              src={undefined}
              media={src.replace(/^\//, "")}
              ratio={ratio}
              tag={`${labels?.[i] || alts[i] || `Foto ${i + 1}`}. Golden hour, suasana ibadah, Kaaba / Nabawi / hotel. Rasio ${ratio}.`}
              alt={alts[i] || `Foto ${i + 1}`}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        ))}
        <span className="pg-badge">{active + 1} / {images.length}</span>
      </div>

      <div className="pg-thumbs" role="tablist" aria-label="Thumbnail galeri">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Lihat ${labels?.[i] || alts[i] || `foto ${i + 1}`}`}
            className={`pg-thumb${i === active ? " active" : ""}`}
            onClick={() => go(i)}
          >
            <Media
              src={undefined}
              media={src.replace(/^\//, "")}
              ratio="1/1"
              tag=""
              alt={alts[i] || `Thumbnail ${i + 1}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
