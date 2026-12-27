/* eslint-disable @next/next/no-img-element -- static export, already optimised */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src="/brand/icon.webp" width={127} height={128} alt="" className="h-12 w-auto md:h-14" />
      <img src="/brand/wordmark.webp" width={279} height={96} alt="Enviro Energy" className="h-8 w-auto md:h-9" />
    </span>
  );
}
