import { images, type ImageName } from "@/lib/images";

const WIDTHS = [480, 768, 1200, 1600];

type Props = {
  name: ImageName;
  sizes: string;
  alt?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** crop to a ratio (w/h) with object-fit: cover; defaults to the photo's own ratio */
  ratio?: number;
};

/** Responsive AVIF/WebP picture with explicit dimensions (no CLS). Server component. */
export default function Picture({ name, sizes, alt, priority, className, imgClassName, ratio }: Props) {
  const meta = images[name];
  const r = ratio ?? meta.w / meta.h;
  const set = (ext: string) => WIDTHS.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(", ");
  const w = 1200;
  const h = Math.round(w / r);
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`/images/${name}-768.webp`}
        alt={alt ?? meta.alt}
        width={w}
        height={h}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={imgClassName ?? "h-full w-full object-cover"}
        style={{ aspectRatio: `${w} / ${h}` }}
      />
    </picture>
  );
}
