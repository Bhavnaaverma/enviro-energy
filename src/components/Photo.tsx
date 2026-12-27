const widths = [640, 960, 1280, 1920, 2560]; // keep in step with scripts/photos.mjs

export type PhotoName = "business" | "home" | "panels" | "ev";

type Props = { name: PhotoName; alt: string; sizes: string; priority?: boolean; className?: string; onLoad?: () => void };

export function Photo({ name, alt, sizes, priority = false, className = "", onLoad }: Props) {
  const set = (ext: string) => widths.map((w) => `/photos/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/photos/${name}-1280.webp`} srcSet={set("webp")} sizes={sizes} alt={alt} width={1280} height={720}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding={priority ? "auto" : "async"}
        onLoad={onLoad} className={`object-cover ${className}`} />
    </picture>
  );
}
