/** `light` turns the lettering white for dark backgrounds. The emblem keeps its colours. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/brand/icon.webp" width={128} height={128} alt="" className="h-12 w-auto md:h-14" />
      <img src="/brand/wordmark.webp" width={279} height={96} alt="Enviro Energy"
        className={`h-8 w-auto transition-[filter] duration-300 md:h-9 ${light ? "brightness-0 invert" : ""}`} />
    </span>
  );
}
