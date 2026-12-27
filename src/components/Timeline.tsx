import type { CSSProperties } from "react";
import { Icon, type IconName } from "./Icon";

type Step = { icon: IconName; title: string; text: string };

/** Steps joined by a line that fills in on scroll (CSS only, see globals.css). Without support or motion it shows complete. */
export function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="timeline">
      {steps.map((s, i) => (
        <li key={s.title} className="timeline-step" style={{ "--i": i } as CSSProperties}>
          <span aria-hidden="true" className="timeline-node">
            <Icon name={s.icon} size={26} />
            <span className="timeline-number">{i + 1}</span>
          </span>
          <div className="flex-1 rounded-[20px] border border-line bg-white p-5 shadow-[0_18px_40px_-28px_rgba(8,61,32,.4)]">
            <h3 className="text-h3">{s.title}</h3>
            <p className="mt-1.5 text-ink-muted">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
