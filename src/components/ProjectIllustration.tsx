import type { ProjectScene } from "@/content/projects";

const panels = (x: number, y: number, n: number) =>
  Array.from({ length: n }, (_, i) => (
    <path key={i} d={`M${x + i * 58} ${y}l14-34h38l-14 34zM${x + 7 + i * 58} ${y - 17}h38M${x + 19 + i * 58} ${y}l14-34`} />
  ));

const buildings: Record<ProjectScene, { walls: string; details: string; roofY: number; x: number; count: number }> = {
  factory: { walls: "M50 250V130H350V250Z", details: "M80 250V185H140V250M170 185H320V210H170ZM207 185V210M245 185V210M282 185V210", roofY: 128, x: 60, count: 5 },
  school: { walls: "M60 250V120H340V250Z", details: "M180 250V205H220V250M85 145H115V170H85ZM145 145H175V170H145ZM225 145H255V170H225ZM285 145H315V170H285ZM85 195H115V220H85ZM285 195H315V220H285Z", roofY: 118, x: 88, count: 4 },
  home: { walls: "M110 250V140H290V250Z", details: "M180 250V200H220V250M130 165H160V190H130ZM240 165H270V190H240Z", roofY: 138, x: 118, count: 3 },
};

/** Stand-in until site photos arrive. Drawn, so it cannot be mistaken for the real site. */
export function ProjectIllustration({ scene }: { scene: ProjectScene }) {
  const b = buildings[scene];
  return (
    <div className="relative overflow-hidden rounded-card bg-mint">
      <svg viewBox="0 0 400 300" aria-hidden="true" className="block w-full" strokeLinejoin="round" strokeWidth="2">
        <circle cx="338" cy="52" r="20" fill="#F2A900" />
        <path d="M0 250H400V300H0Z" fill="#408030" opacity=".25" />
        <path d={b.walls} fill="#fff" stroke="#0B4F2A" />
        <path d={b.details} fill="#F4FAF1" stroke="#0B4F2A" />
        <g fill="#0B4F2A" stroke="#8CC63F">{panels(b.x, b.roofY, b.count)}</g>
        <path d="M0 250H400" stroke="#0B4F2A" />
      </svg>
      <span className="absolute bottom-3 left-4 text-small text-ink">Illustration. Site photo to follow.</span>
    </div>
  );
}
