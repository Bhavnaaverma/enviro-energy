const energyLine =
  "M 262 200 C 340 120 420 130 480 186 S 640 160 720 190 S 840 150 850 200 S 980 140 1060 172 S 1150 150 1190 210";

export function HeroDrawing() {
  return (
    <svg viewBox="0 0 1440 330" role="img" aria-label="Line drawing: a home and a factory with rooftop solar, stacked solar panels, the power grid and an EV charging, joined by one energy line"
      className="block w-[210%] max-w-none md:w-full">
      <defs>
        <mask id="energy-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="330">
          <path className="hero-reveal" d={energyLine} pathLength={1} fill="none" stroke="#fff" strokeWidth="14" />
        </mask>
      </defs>
      <path d="M0 300H1440" stroke="rgba(255,255,255,.28)" strokeWidth="1.5" />
      <path d="M60 300A660 280 0 0 1 1380 300" fill="none" stroke="rgba(140,198,63,.4)" strokeWidth="1.5" strokeDasharray="3 9" />
      <circle cx="390" cy="57" r="30" fill="rgba(242,169,0,.18)" />
      <circle cx="390" cy="57" r="13" fill="#F2A900" />
      <g fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M150 240L230 190L310 240M164 232V300H296V232M220 300V266H244V300" />
        <path d="M430 300V222L480 196V222L530 196V222L580 196V222L630 196V300M600 196V150H616V204M456 300V262H484V300M520 270H600" />
        <path d="M770 300V236H930V300M770 236L850 206L930 236" />
        <path d="M1040 300L1060 170L1080 300M1046 214H1074M1042 250H1078M1060 170L1010 186M1060 170L1110 186" />
        <path d="M1168 300V214a10 10 0 0 1 10-10h26a10 10 0 0 1 10 10V300M1176 226H1206V246H1176Z" />
        <path d="M1234 296V280L1256 254H1330L1356 280H1380V296M1214 262C1226 262 1226 284 1240 284" />
      </g>
      <g fill="rgba(140,198,63,.22)" stroke="#8CC63F" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M238 196L262 211L256 220L232 205ZM266 214L290 229L284 238L260 223Z" />
        <path d="M436 220L476 200V210L436 230ZM486 220L526 200V210L486 230ZM536 220L576 200V210L536 230Z" />
        <path d="M790 270H910V280H790ZM796 258H904V268H796ZM802 246H898V256H802Z" />
      </g>
      <g fill="#0B4F2A" stroke="rgba(255,255,255,.8)" strokeWidth="2">
        <circle cx="1262" cy="298" r="10" />
        <circle cx="1352" cy="298" r="10" />
      </g>
      <path d="M1196 230L1188 240H1196L1190 250" fill="none" stroke="#F2A900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path mask="url(#energy-reveal)" d={energyLine} fill="none" stroke="#8CC63F" strokeWidth="2.5" strokeDasharray="6 10" strokeLinecap="round" />
    </svg>
  );
}
