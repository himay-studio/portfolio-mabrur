import type { CSSProperties } from "react";

/**
 * Media slot. Stage 2 (this stage): renders an annotated placeholder (`.ph`)
 * carrying data-media / data-type / data-ratio / .ph-tag so MEDIA.md and the
 * human media gate know exactly what to generate. Stage 3 (Frontend Builder)
 * passes `src` once the owner-supplied asset lands on disk, and this same
 * component renders a real <img>/<video>. The CSS rule `.ph:has(img)` clears
 * the dashed border automatically when an image is present.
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
}: {
  src?: string;
  alt: string;
  ratio?: string;
  media?: string;
  type?: "image" | "video";
  tag?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const aspect: CSSProperties = { aspectRatio: ratio.replace(":", "/"), ...style };

  if (src) {
    if (type === "video") {
      return (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          className={className}
          style={aspect}
          aria-label={alt}
        />
      );
    }
    // eslint-disable-next-line @next/next/no-img-element -- plain <img> is the Himaystudio stack convention (static export, no next/image)
    return <img src={src} alt={alt} className={className} style={aspect} />;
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
