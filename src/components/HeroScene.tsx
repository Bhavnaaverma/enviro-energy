import type { NeedId } from "@/content/needs";

// left and width are percentages of the scene; w and h are the original image sizes.
const objects: { id: NeedId; left: number; width: number; w: number; h: number }[] = [
  { id: "business", left: 1.5, width: 35, w: 1837, h: 452 },
  { id: "home", left: 38.5, width: 18, w: 1200, h: 871 },
  { id: "panels", left: 58, width: 15, w: 1289, h: 813 },
  { id: "ev", left: 74, width: 24.5, w: 1789, h: 587 },
];
const widths = [400, 800, 1200]; // keep in step with scripts/scene.mjs

/** Realistic objects on a lit stage. Clicking one selects it, like the matching choice in the card. */
export function HeroScene({ active }: { active: NeedId }) {
  const current = objects.find((o) => o.id === active)!;
  // On phones the scene is wider than the screen, so slide the chosen object to the centre.
  const shift = `${-(current.left + current.width / 2)}%`;

  return (
    <div className="hero-stage relative overflow-x-clip">
      <div className="hero-scene relative mx-auto aspect-[1440/262] w-[1000px] max-w-[1440px] md:w-full" style={{ "--shift": shift } as React.CSSProperties}>
        {objects.map((o) => {
          const on = o.id === active;
          const set = (ext: string) => widths.map((w) => `/scene/${o.id}-${w}.${ext} ${w}w`).join(", ");
          const sizes = `(max-width: 767px) ${o.width * 10}px, ${o.width}vw`;
          return (
            <label key={o.id} htmlFor={`need-${o.id}`} className="absolute bottom-[15%] cursor-pointer" style={{ left: `${o.left}%`, width: `${o.width}%` }}>
              <span className={`hero-glow absolute -inset-x-[12%] -top-[28%] -bottom-[4%] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
              <span className="hero-shadow absolute inset-x-[1%] -bottom-[7%] h-[15%]" />
              <picture>
                <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
                <img src={`/scene/${o.id}-800.webp`} srcSet={set("webp")} sizes={sizes} width={o.w} height={o.h} alt=""
                  className={`relative h-auto w-full transition-[filter] duration-500 ${on ? "" : "brightness-[.62] saturate-[.8] hover:brightness-90"}`} />
              </picture>
            </label>
          );
        })}
      </div>
    </div>
  );
}
