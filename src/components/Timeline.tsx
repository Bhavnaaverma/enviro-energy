import type { CSSProperties } from "react";
import { Icon, type IconName } from "./Icon";

type Step = { icon: IconName; title: string; text: string; result: string };

/** Steps joined by a line that fills in on scroll (CSS only, see globals.css). Without support or motion it shows complete. */
export function Timeline({ steps, resultLabel }: { steps: Step[]; resultLabel: string }) {
  return (
    <ol className="timeline">
      {steps.map((s, i) => (
        <li key={s.title} className="timeline-step" style={{ "--i": i } as CSSProperties}>
          <span aria-hidden="true" className="timeline-node">
            <Icon name={s.icon} size={26} />
            <span className="timeline-number">{i + 1}</span>
          </span>
          <div className="flex flex-1 flex-col rounded-[20px] border border-line bg-white p-5 shadow-[0_18px_40px_-28px_rgba(8,61,32,.4)]">
            <h3 className="text-h3">{s.title}</h3>
            <p className="mt-2 mb-5 text-ink-muted">{s.text}</p>
            <p className="mt-auto border-t border-line pt-4 text-small">
              <span className="block text-ink-muted">{resultLabel}</span>
              <strong className="mt-0.5 flex gap-1.5 lg:min-h-[3em] font-semibold text-forest"><Icon name="check" size={18} className="mt-0.5" />{s.result}</strong>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
