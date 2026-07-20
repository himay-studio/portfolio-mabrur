import type { CSSProperties } from "react";

/**
 * Media slot. Stage 3: assets now exist on disk, so when no explicit `src` is
 * passed but `media` is set, the component auto-resolves `src = "/" + media`.
 * That lights up every existing <Media media="..."> call site without per-page
 * edits. The placeholder branch is retained only as a safety net for a slot
 * whose asset is genuinely missing (renders an annotated .ph box instead of a
 * broken <img>). object-fit:cover is the default so any source fills its
 * aspect-ratio box cleanly (1:1 source into 16:9 / 4:3 slots crops, no stretch).
 */
export function Media({
  src,
  alt,
  ratio = "1/1",
  media,
  type = "image",
  tag,
  className = "",
  style,
  poster,
}: {
  src?: string;
  alt: string;
  ratio?: string;
  media?: string;
  type?: "image" | "video";
  tag?: string;
  className?: string;
  style?: CSSProperties;
  poster?: string;
}) {
  const resolved = src ?? (media ? `/${media}` : undefined);
  const aspect: CSSProperties = { aspectRatio: ratio.replace(":", "/"), ...style };

  if (resolved) {
    if (type === "video") {
      return (
        <video
          src={resolved}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          className={className}
          style={{ objectFit: "cover", width: "100%", height: "100%", ...aspect }}
          aria-label={alt}
        />
      );
    }
    // plain <img> is the Himaystudio stack convention (static export, no next/image)
    /* eslint-disable @next/next/no-img-element */
    return (
      <img
        src={resolved}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={className}
        style={{ objectFit: "cover", width: "100%", height: "100%", ...aspect }}
      />
    );
    /* eslint-enable @next/next/no-img-element */
  }

  return (
    <div
      className={`ph ${className}`}
      data-media={media}
      data-type={type}
      data-ratio={ratio}
      style={aspect}
      role="img"
      aria-label={`Placeholder: ${alt}`}
    >
      <span className="ph-tag">
        <b>[MEDIA] {type === "video" ? "VIDEO" : "IMAGE"}</b>
        {tag || alt}
      </span>
    </div>
  );
}
