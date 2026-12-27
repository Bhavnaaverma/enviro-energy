import type { NeedId } from "@/content/needs";

const energyLine =
  "M262 200C340 120 420 130 480 186S640 160 720 190S840 150 850 200S980 140 1060 172S1150 150 1190 210";

// On phones the drawing is wider than the screen, so slide the chosen part to the centre.
// Values are the centre of each part as a share of the drawing's width.
const centre: Record<NeedId, number> = { home: 0.17, business: 0.368, panels: 0.59, ev: 0.868 };

export function HeroScene({ active }: { active: NeedId }) {
  const part = (id: NeedId) => `transition-opacity duration-250 ${active === id ? "opacity-100" : "opacity-45"}`;
  const lit = (id: NeedId) => (active === id ? "#F2A900" : "#0B4F2A");
  const line = { stroke: "#fff", strokeWidth: 2.2, strokeLinejoin: "round", strokeLinecap: "round" } as const;
  const solar = { fill: "#2B6E35", stroke: "#8CC63F", strokeWidth: 1.8, strokeLinejoin: "round" } as const;

  return (
    <div aria-hidden="true" className="overflow-hidden">
      <svg viewBox="0 76 1440 230" style={{ "--shift": `${(-centre[active] * 100).toFixed(1)}%` } as React.CSSProperties}
        className="hero-scene block w-[960px] max-w-none overflow-visible md:mx-auto md:w-full md:max-w-[1440px]">
        <defs>
          <mask id="energy-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="330">
            <path className="hero-reveal" d={energyLine} pathLength={1} fill="none" stroke="#fff" strokeWidth="14" />
          </mask>
          <radialGradient id="sun-glow"><stop stopColor="#F2A900" stopOpacity=".34" /><stop offset="1" stopColor="#F2A900" stopOpacity="0" /></radialGradient>
        </defs>
        <path d="M-1500 300V262H0C180 226 330 252 520 240S860 214 1040 238S1300 252 1440 226H3000V300Z" fill="#8CC63F" opacity=".1" />
        <circle cx="372" cy="132" r="54" fill="url(#sun-glow)" />
        <circle cx="372" cy="132" r="15" fill="#F2A900" />

        <g className={part("home")}>
          <path d="M164 232V300H296V232L230 190Z" fill="#0B4F2A" />
          <path {...line} fill="none" d="M150 240L230 190L310 240M164 232V300H296V232" />
          <path {...line} fill={lit("home")} className="transition-[fill] duration-250" d="M182 250H204V270H182ZM256 250H278V270H256Z" />
          <path {...line} fill="#0B4F2A" d="M219 300V264H242V300" />
          <path {...solar} d="M238 194L264 210L257 221L231 205ZM268 212.500L294 228.500L287 239.500L261 223.500Z" />
        </g>
        <g className={part("business")}>
          <path {...line} fill="#0B4F2A" d="M600 204V150H616V300" />
          <path {...line} fill="#0B4F2A" d="M430 300V222L480 196V222L530 196V222L580 196V222L630 196V300Z" />
          <path {...line} fill={lit("business")} className="transition-[fill] duration-250" d="M508 254H532V272H508ZM544 254H568V272H544ZM580 254H604V272H580Z" />
          <path {...line} fill="#0B4F2A" d="M456 300V258H486V300" />
          <path {...solar} d="M436 220L476 199V210L436 231ZM486 220L526 199V210L486 231ZM536 220L576 199V210L536 231Z" />
        </g>
        <g className={part("panels")}>
          <path {...line} fill="#0B4F2A" d="M770 300V236L850 206L930 236V300ZM770 236H930" />
          <path {...line} fill={lit("panels")} className="transition-[fill] duration-250" d="M843 218H857V228H843Z" />
          <path {...solar} d="M790 282H910V294H790ZM796 268H904V280H796ZM802 254H898V266H802ZM820 282V294M850 282V294M880 282V294M823 268V280M850 268V280M877 268V280M826 254V266M850 254V266M874 254V266" />
        </g>
        <path {...line} fill="none" opacity=".45" d="M1040 300L1060 170L1080 300M1046 214H1074M1042 250H1078M1060 170L1010 186M1060 170L1110 186" />
        <g className={part("ev")}>
          <path {...line} fill="#0B4F2A" d="M1168 300V214a10 10 0 0 1 10-10h26a10 10 0 0 1 10 10V300ZM1176 220H1206V246H1176Z" />
          <path fill="none" stroke="#F2A900" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M1194 224L1186 234H1195L1189 242" />
          <g transform="translate(0 -8)">
          <path {...line} fill="none" d="M1214 262C1226 262 1224 284 1236 284" />
          <path {...line} fill="#0B4F2A" d="M1234 298V280L1256 254H1330L1356 280H1380V298Z" />
          <path {...line} fill={lit("ev")} className="transition-[fill] duration-250" d="M1250 278L1264 262H1290V278ZM1298 262H1324L1340 278H1298Z" />
          <circle {...line} fill="#0B4F2A" cx="1264" cy="298" r="10" />
          <circle {...line} fill="#0B4F2A" cx="1350" cy="298" r="10" />
          </g>
        </g>

        <path d="M-1500 300H3000" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
        <path mask="url(#energy-reveal)" d={energyLine} fill="none" stroke="#8CC63F" strokeWidth="2.6" strokeDasharray="6 10" strokeLinecap="round" />
      </svg>
    </div>
  );
}
