import { useText } from "../locales/useText";

function HeroMap() {
  const text = useText().home;

  return (
    <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M560 0 C 640 120 780 160 860 120 C 980 60 1100 120 1200 90 V760 H430 C 470 640 420 560 500 470 C 580 380 470 260 520 150 Z" fill="var(--land)" opacity=".92"/>
      <g fill="none" stroke="var(--brown-contour)" strokeWidth="1.3" opacity=".65">
        <path d="M640 260 C 720 200 860 210 920 270 C 990 340 960 450 880 490 C 790 535 680 510 630 440 C 590 380 590 300 640 260 Z"/>
        <path d="M680 290 C 740 250 840 255 885 300 C 935 352 910 430 850 458 C 785 488 705 470 670 420 C 640 375 645 318 680 290 Z"/>
        <path d="M720 320 C 765 295 830 298 855 330 C 885 368 865 415 825 430 C 780 447 735 432 715 400 C 698 372 700 336 720 320 Z"/>
        <path d="M755 348 C 780 335 815 338 828 356 C 842 378 830 398 808 404 C 785 410 762 402 752 386 C 744 372 744 356 755 348 Z" strokeWidth="2"/>
        <path d="M600 230 C 700 150 890 160 970 240 C 1060 330 1020 500 900 545 C 780 590 640 560 585 470 C 540 395 545 280 600 230 Z"/>
        <path d="M560 600 C 640 560 760 600 830 640 C 900 680 1000 660 1080 620"/>
        <path d="M520 650 C 620 610 760 650 840 690 C 910 725 1020 705 1200 660"/>
        <path d="M980 120 C 1040 160 1110 150 1200 140"/><path d="M960 170 C 1030 215 1120 200 1200 195"/>
      </g>
      <g fill="none" stroke="var(--ink)" strokeWidth="1" opacity=".25">
        <path d="M0 150 H1200M0 300 H1200M0 450 H1200M0 600 H1200M300 0 V760M600 0 V760M900 0 V760"/>
      </g>
      <path d="M520 720 C 600 640 640 600 700 560 C 760 520 790 470 800 420 L 860 330 C 900 270 980 230 1060 210 L 1200 180" fill="none" stroke="var(--magenta-route)" strokeWidth="4" strokeLinecap="round"/>
      <g fill="var(--land)" stroke="var(--magenta-route)" strokeWidth="3">
        <circle cx="700" cy="560" r="8"/>
        <circle cx="800" cy="420" r="8"/>
        <circle cx="1060" cy="210" r="8"/>
      </g>
      <g fill="none" stroke="var(--ink)" strokeWidth="1.5" opacity=".55" strokeDasharray="4 6">
        <circle cx="800" cy="420" r="40"/>
        <circle cx="800" cy="420" r="70"/>
      </g>
      <g fontFamily="Overpass,sans-serif" fontSize="14" fill="var(--ink)">
        <text x="716" y="580">KP 124+00</text>
        <text x="816" y="414">{text.valveStation}</text>
        <text x="1076" y="230">{text.terminal}</text>
        <text x="790" y="368" fill="var(--brown-contour)" fontSize="12">2600 m</text>
        </g>
</svg>
  )
}

export default HeroMap