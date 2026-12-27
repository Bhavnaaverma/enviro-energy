import { brands } from "@/content/brands";
import { Icon } from "./Icon";

export type BrandText = { title: string; lead: string; pause: string };

/** Slow, endless row of brand logos. CSS only: it stops on hover, with the pause button, and for reduced motion. */
export function BrandMarquee({ t }: { t: BrandText }) {
  return (
    <div className="marquee border-t border-line py-14 md:py-16">
      <div className="shell mb-8 flex items-end justify-between gap-6">
        <div>
          <h2 className="text-h3">{t.title}</h2>
          <p className="mt-1.5 text-ink-muted">{t.lead}</p>
        </div>
        <label className="marquee-pause">
          <input type="checkbox" aria-label={t.pause} className="sr-only" />
          <Icon name="pause" className="when-moving" />
          <Icon name="play" className="when-paused" />
        </label>
      </div>
      <div className="marquee-view">
        <div className="marquee-track">
          {/* Copies fill wide screens and make the loop seamless. Only the first is read aloud. */}
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="marquee-set">
              {brands.map((b) => (
                <li key={b.name} className="shrink-0">
                  <img src={b.logo} width={b.width} height={b.height} alt={b.name} loading="lazy" style={{ height: b.show }} className="w-auto max-w-none" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
