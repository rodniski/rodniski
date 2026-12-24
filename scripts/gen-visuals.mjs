// Generates animated dark/light SVGs for the GitHub profile README.
// Zero <script> tags: pure CSS @keyframes + prefers-reduced-motion support.
//
// Usage: node scripts/gen-visuals.mjs

import { mkdirSync, writeFileSync } from "node:fs";

const MONO = "ui-monospace, 'JetBrains Mono', SFMono-Regular, Menlo, Consolas, monospace";
const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const SERIF = "'Fraunces', Georgia, 'Times New Roman', serif";

// Exact canonical paths from RDNSK src/ui/primitives/logo-shape.ts
const LOGO = {
  columns:
    "M5.25 5H24.75C21.75 8.17 20.75 12.92 20.75 19.4V80.6C20.75 87.08 21.75 91.83 24.75 95H5.25C8.25 91.83 9.25 87.08 9.25 80.6V19.4C9.25 12.92 8.25 8.17 5.25 5ZM75.25 5H94.75C91.75 8.17 90.75 12.92 90.75 19.4V80.6C90.75 87.08 91.75 91.83 94.75 95H75.25C78.25 91.83 79.25 87.08 79.25 80.6V19.4C79.25 12.92 78.25 8.17 75.25 5Z",
  sun: "M26 62a24 24 0 0 1 48 0Z",
  water: ["M26 68h48v4.6h-48Z", "M33.5 77.5h33v4.6h-33Z", "M41 87h18v4.6h-18Z"],
};

const WORDMARK_PATH =
  "M14.71 57.04L14.71 72.73Q14.71 78.66 14.89 83.09Q15.06 87.52 15.31 90.73Q15.55 93.93 15.93 96.09Q16.32 98.26 16.74 99.72L16.74 99.72L16.74 100L0 100L0 99.72Q0.42 98.26 0.80 96.09Q1.19 93.93 1.43 90.73Q1.67 87.52 1.85 83.12Q2.02 78.73 2.02 72.73L2.02 72.73L2.02 27.34Q2.02 21.41 1.85 16.98Q1.67 12.55 1.43 9.34Q1.19 6.14 0.80 3.94Q0.42 1.74 0 0.28L0 0.28L0 0L2.93 0.28Q4.25 0.42 5.89 0.45Q7.53 0.49 9.27 0.49L9.27 0.49Q11.99 0.49 16.63-0.17Q21.27-0.84 28.45-0.84L28.45-0.84Q35.15-0.84 40.83 0.98Q46.51 2.79 50.70 6.28Q54.88 9.76 57.22 14.82Q59.55 19.87 59.55 26.29L59.55 26.29Q59.55 31.31 58.26 35.60Q56.97 39.89 54.64 43.38Q52.30 46.86 49.02 49.55Q45.75 52.23 41.70 54.04L41.70 54.04L66.18 88.42Q67.99 91.00 69.56 92.89Q71.13 94.77 72.56 96.13Q73.99 97.49 75.31 98.36Q76.64 99.23 78.03 99.72L78.03 99.72L78.03 100L57.88 100Q57.67 98.68 56.52 96.48Q55.37 94.28 53.84 92.12L53.84 92.12L29.15 57.32Q27.55 57.46 25.94 57.57Q24.34 57.67 22.66 57.67L22.66 57.67Q20.71 57.67 18.72 57.53Q16.74 57.39 14.71 57.04L14.71 57.04ZM14.71 5.44L14.71 51.60Q16.60 52.02 18.55 52.20Q20.50 52.37 22.32 52.37L22.32 52.37Q27.55 52.37 31.87 50.80Q36.19 49.23 39.23 46.03Q42.26 42.82 43.93 38.04Q45.61 33.26 45.61 26.85L45.61 26.85Q45.61 21.62 44.42 17.36Q43.24 13.11 40.90 10.15Q38.56 7.18 35.01 5.54Q31.45 3.91 26.71 3.91L26.71 3.91Q21.90 3.91 19.04 4.39Q16.18 4.88 14.71 5.44L14.71 5.44ZM113.31 6.00L113.31 6.00Q113.17 13.81 113.03 21.13L113.03 21.13Q112.96 24.27 112.92 27.55Q112.89 30.82 112.85 34.00Q112.82 37.17 112.78 40.06Q112.75 42.96 112.75 45.19L112.75 45.19Q112.75 49.86 112.82 56.49Q112.89 63.11 112.99 70.08Q113.10 77.06 113.31 83.47Q113.51 89.89 113.79 94.14L113.79 94.14Q114.77 94.28 116.41 94.46Q118.05 94.63 119.86 94.74Q121.67 94.84 123.42 94.91Q125.16 94.98 126.35 94.98L126.35 94.98Q131.23 94.98 136.35 94.32Q141.48 93.65 146.26 91.84Q151.03 90.03 155.25 86.85Q159.47 83.68 162.64 78.66Q165.82 73.64 167.63 66.56Q169.44 59.48 169.44 49.86L169.44 49.86Q169.44 39.19 166.86 30.86Q164.28 22.52 159.30 16.81Q154.31 11.09 146.95 8.12Q139.60 5.16 130.04 5.16L130.04 5.16Q128.16 5.16 125.79 5.26Q123.42 5.37 121.08 5.47Q118.74 5.58 116.69 5.75Q114.63 5.93 113.31 6.00ZM98.03 0L98.03-0.28Q99.64-0.21 101.03-0.14L101.03-0.14Q102.22-0.07 103.47-0.03Q104.73 0 105.50 0L105.50 0Q106.82 0 109.92-0.14Q113.03-0.28 117.00-0.42Q120.98-0.56 125.26-0.70Q129.55-0.84 133.32-0.84L133.32-0.84Q143.43-0.84 152.57 1.67Q161.70 4.18 168.61 9.90Q175.51 15.62 179.55 24.90Q183.60 34.17 183.60 47.70L183.60 47.70Q183.60 57.39 181.47 65.13Q179.34 72.87 175.51 78.80Q171.67 84.73 166.34 88.95Q161.00 93.17 154.55 95.89Q148.10 98.61 140.78 99.86Q133.46 101.12 125.65 101.12L125.65 101.12Q122.86 101.12 118.92 100.94Q114.98 100.77 111.00 100.56Q107.03 100.35 103.51 100.17Q99.99 100 98.03 100L98.03 100L98.03 99.72Q98.45 98.26 98.84 96.09Q99.22 93.93 99.50 90.73Q99.78 87.52 99.92 83.09Q100.06 78.66 100.06 72.73L100.06 72.73L100.06 27.34Q100.06 21.41 99.92 16.91Q99.78 12.41 99.50 9.17Q99.22 5.93 98.84 3.70Q98.45 1.46 98.03 0L98.03 0ZM203.60 0L208.06 0L279.89 76.43L279.89 27.34Q279.89 21.41 279.75 16.98Q279.61 12.55 279.33 9.31Q279.05 6.07 278.67 3.91Q278.28 1.74 277.87 0.28L277.87 0.28L277.87 0L290.28 0L290.28 0.28Q289.86 1.74 289.51 3.91Q289.16 6.07 288.88 9.31Q288.61 12.55 288.47 16.98Q288.33 21.41 288.33 27.34L288.33 27.34L288.33 101.39L285.89 101.39L214.06 25.03L214.06 72.73Q214.06 78.66 214.20 83.09Q214.34 87.52 214.62 90.73Q214.90 93.93 215.24 96.09Q215.59 98.26 216.01 99.72L216.01 99.72L216.01 100L203.60 100L203.60 99.72Q204.02 98.26 204.40 96.09Q204.78 93.93 205.06 90.73Q205.34 87.52 205.48 83.09Q205.62 78.66 205.62 72.73L205.62 72.73L205.62 27.34Q205.62 21.41 205.48 16.98Q205.34 12.55 205.06 9.31Q204.78 6.07 204.40 3.91Q204.02 1.74 203.60 0.28L203.60 0.28L203.60 0ZM355.33 2.86L354.84 15.90L353.31 15.90Q352.75 14.30 351.53 12.27Q350.31 10.25 348.32 8.47Q346.33 6.69 343.51 5.51Q340.68 4.32 336.85 4.32L336.85 4.32Q333.43 4.32 330.78 5.37Q328.13 6.42 326.35 8.30Q324.57 10.18 323.67 12.76Q322.76 15.34 322.76 18.48L322.76 18.48Q322.76 23.50 325.59 28.07Q328.41 32.64 332.66 37.10Q336.92 41.56 341.87 46.03Q346.82 50.49 351.07 55.30Q355.33 60.11 358.15 65.38Q360.98 70.64 360.98 76.71L360.98 76.71Q360.98 81.24 359.41 85.81Q357.84 90.38 354.56 94.00Q351.28 97.63 346.12 99.90Q340.96 102.16 333.85 102.16L333.85 102.16Q329.87 102.16 326.28 101.43Q322.69 100.70 319.66 99.62Q316.62 98.54 314.22 97.28Q311.81 96.03 310.28 94.98L310.28 94.98L311.88 79.57L313.63 79.57Q314.39 82.85 316.14 85.81Q317.88 88.77 320.43 91.04Q322.97 93.31 326.25 94.67Q329.53 96.03 333.43 96.03L333.43 96.03Q336.99 96.03 339.81 94.94Q342.64 93.86 344.66 91.95Q346.68 90.03 347.76 87.38Q348.84 84.73 348.84 81.59L348.84 81.59Q348.84 77.20 347.24 73.47Q345.63 69.74 343.02 66.39Q340.40 63.04 337.09 59.90Q333.78 56.76 330.29 53.59Q326.81 50.42 323.49 47.07Q320.18 43.72 317.57 39.92Q314.95 36.12 313.35 31.76Q311.74 27.41 311.74 22.18L311.74 22.18Q311.74 16.67 313.87 12.24Q316.00 7.81 319.52 4.67Q323.04 1.53 327.50-0.14Q331.97-1.81 336.71-1.81L336.71-1.81Q340.20-1.81 343.12-1.26Q346.05-0.70 348.39 0.07Q350.73 0.84 352.47 1.60Q354.21 2.37 355.33 2.86L355.33 2.86ZM380.98 100L380.98 99.72Q381.39 98.26 381.78 96.09Q382.16 93.93 382.44 90.73Q382.72 87.52 382.86 83.09Q383.00 78.66 383.00 72.73L383.00 72.73L383.00 27.34Q383.00 21.41 382.86 16.98Q382.72 12.55 382.44 9.31Q382.16 6.07 381.78 3.91Q381.39 1.74 380.98 0.28L380.98 0.28L380.98 0L397.71 0L397.71 0.28Q397.29 1.74 396.91 3.91Q396.53 6.07 396.28 9.31Q396.04 12.55 395.86 16.98Q395.69 21.41 395.69 27.34L395.69 27.34L395.69 42.89L436.42 9.62Q443.25 4.04 443.25 0L443.25 0L462.85 0L462.85 0.28Q458.73 1.26 454.51 4.01Q450.29 6.76 445.55 10.74L445.55 10.74L409.57 40.86L452.87 88.42Q455.59 91.21 457.51 93.06Q459.43 94.91 460.89 96.13Q462.36 97.35 463.58 98.15Q464.80 98.95 466.12 99.72L466.12 99.72L466.12 100L445.69 100Q445.41 99.37 444.75 98.40Q444.09 97.42 443.21 96.37Q442.34 95.33 441.33 94.21Q440.32 93.10 439.41 92.12L439.41 92.12L395.69 44.14L395.69 72.73Q395.69 78.66 395.86 83.09Q396.04 87.52 396.28 90.73Q396.53 93.93 396.91 96.09Q397.29 98.26 397.71 99.72L397.71 99.72L397.71 100L380.98 100Z";

const THEMES = {
  dark: {
    bg: "#161B1A",
    surface: "#1E2523",
    surfaceAlt: "#1A201F",
    line: "#2A312F",
    ink: "#E9E5DC",
    muted: "#8B928C",
    gold: "#D2B05A",
    warmGold: "#B9A87E",
    goldTint: "rgba(210,176,90,0.10)",
    goldBorder: "rgba(210,176,90,0.42)",
    teal: "#37A88C",
    tealTint: "rgba(55,168,140,0.12)",
    tealBorder: "rgba(55,168,140,0.40)",
    copper: "#C2814B",
  },
  light: {
    bg: "#F5F2EB",
    surface: "#FCFBF7",
    surfaceAlt: "#EFEBE1",
    line: "#DCD6C8",
    ink: "#1C1915",
    muted: "#646058",
    gold: "#9B782E",
    warmGold: "#846A39",
    goldTint: "rgba(155,120,46,0.08)",
    goldBorder: "rgba(155,120,46,0.42)",
    teal: "#1F7D66",
    tealTint: "rgba(31,125,102,0.09)",
    tealBorder: "rgba(31,125,102,0.38)",
    copper: "#A46431",
  },
};

function renderBanner(mode) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="156" viewBox="0 0 880 156" role="img" aria-label="RDNSK — Guilherme Rodniski, Product and Design Engineer. I design what I build.">
<title>RDNSK — Guilherme Rodniski</title>
<desc>Animated RDNSK seal: a half sun over its reflection between two stone columns, beside the wordmark, name, role, and location.</desc>
<style>
  .col-draw {
    fill: ${t.ink};
    fill-opacity: 0;
    stroke: ${t.ink};
    stroke-width: 1.6;
    stroke-dasharray: 290;
    stroke-dashoffset: 290;
    animation: trace 1.15s cubic-bezier(.22,1,.36,1) .05s forwards, fillIn .5s ease .85s forwards;
  }
  .sun-rise {
    transform-box: fill-box;
    transform-origin: center bottom;
    opacity: 0;
    transform: translateY(8px) scale(.94);
    animation: rise .9s cubic-bezier(.22,1,.36,1) .35s forwards;
  }
  .w-bar {
    opacity: 0;
    animation: fadeIn .6s ease forwards, shimmer 5.4s ease-in-out infinite;
  }
  .w0 { animation-delay: .65s, 1.3s; }
  .w1 { animation-delay: .82s, 2.0s; }
  .w2 { animation-delay: .98s, 2.7s; }
  .wordmark {
    opacity: 0;
    transform: translateY(5px);
    animation: settle .7s cubic-bezier(.22,1,.36,1) .28s forwards;
  }
  .meta-1 { opacity: 0; animation: fadeIn .6s ease .48s forwards; }
  .meta-2 { opacity: 0; animation: fadeIn .6s ease .64s forwards; }
  .live-dot {
    transform-box: fill-box;
    transform-origin: center;
    animation: pulse 2.8s ease-in-out infinite;
  }
  .live-ring {
    transform-box: fill-box;
    transform-origin: center;
    animation: ping 2.8s ease-out infinite;
  }
  @keyframes trace { to { stroke-dashoffset: 0; } }
  @keyframes fillIn { to { fill-opacity: 1; } }
  @keyframes rise { to { opacity: 1; transform: translateY(0) scale(1); } }
  @keyframes fadeIn { to { opacity: 1; } }
  @keyframes settle { to { opacity: 1; transform: translateY(0); } }
  @keyframes shimmer {
    0%, 100% { opacity: .94; }
    50% { opacity: .48; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: .65; transform: scale(.9); }
  }
  @keyframes ping {
    0% { opacity: .55; transform: scale(1); }
    75%, 100% { opacity: 0; transform: scale(2.8); }
  }
  @media (prefers-reduced-motion: reduce) {
    .col-draw, .sun-rise, .w-bar, .wordmark, .meta-1, .meta-2, .live-dot, .live-ring {
      animation: none !important;
      opacity: 1 !important;
      fill-opacity: 1 !important;
      stroke-dashoffset: 0 !important;
      transform: none !important;
    }
    .live-ring { opacity: 0 !important; }
  }
</style>
<rect x="0.5" y="0.5" width="879" height="155" rx="16" fill="${t.bg}" stroke="${t.line}"/>
<!-- RDNSK Seal -->
<g transform="translate(34, 28)">
  <path class="col-draw" d="${LOGO.columns}"/>
  <path class="sun-rise" fill="${t.gold}" d="${LOGO.sun}"/>
  <path class="w-bar w0" fill="${t.warmGold}" d="${LOGO.water[0]}"/>
  <path class="w-bar w1" fill="${t.warmGold}" d="${LOGO.water[1]}"/>
  <path class="w-bar w2" fill="${t.warmGold}" d="${LOGO.water[2]}"/>
</g>
<!-- Divider -->
<line x1="166" y1="30" x2="166" y2="126" stroke="${t.line}" stroke-width="1"/>
<!-- Right Identity -->
<g transform="translate(196, 36) scale(0.35)">
  <g class="wordmark">
    <path fill="${t.ink}" d="${WORDMARK_PATH}"/>
  </g>
</g>
<!-- Location pill -->
<g class="meta-1">
  <circle class="live-ring" cx="676" cy="51" r="3.5" fill="${t.teal}"/>
  <circle class="live-dot" cx="676" cy="51" r="3.5" fill="${t.teal}"/>
  <text x="844" y="55" text-anchor="end" fill="${t.muted}" font-size="10.5" letter-spacing="1.8" font-family="${MONO}">CURITIBA, BR · UTC-3</text>
</g>
<!-- Name + signature -->
<text class="meta-1" x="196" y="96" fill="${t.warmGold}" font-size="11.5" letter-spacing="2.2" font-family="${MONO}">GUILHERME RODNISKI</text>
<text class="meta-1" x="384" y="96" fill="${t.line}" font-size="13" font-family="${SANS}">|</text>
<text class="meta-1" x="400" y="96" fill="${t.gold}" font-size="14" font-style="italic" font-family="${SERIF}">I design what I build.</text>
<!-- Stack summary -->
<text class="meta-2" x="196" y="121" fill="${t.muted}" font-size="13.5" font-family="${SANS}">Product &amp; Design Engineer · TypeScript, React, Go, Zig/WebGPU, Swift, Kotlin, Rust</text>
</svg>
`;
}

function renderArch(mode) {
  const t = THEMES[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="288" viewBox="0 0 880 288" role="img" aria-label="M4Labs single-contract architecture: proto schema generating TypeScript, Swift and Kotlin clients, talking via Connect to Go BFFs, gRPC to a modular Go backend, and onward to legacy hospital ERP and cloud services.">
<title>M4Labs Architecture</title>
<desc>One Protobuf schema generates typed clients for web, iOS, and Android. Runtime requests flow from clients via Connect to Go BFFs, over gRPC to a modular Go backend (10 services consolidated to 1), and out to the legacy hospital ERP and cloud services, with 32 to 4 to 0 core Postgres databases.</desc>
<style>
  .flow {
    stroke-dasharray: 5 6;
    animation: march 2.6s linear infinite;
  }
  .packet {
    opacity: 0;
    animation: travel 3.6s ease-in-out infinite;
  }
  .p1 { animation-delay: 0s; }
  .p2 { animation-delay: .85s; }
  .p3 { animation-delay: 1.7s; }
  .stat-in {
    opacity: 0;
    animation: fadeIn .55s ease forwards;
  }
  .s1 { animation-delay: .2s; }
  .s2 { animation-delay: .4s; }
  .s3 { animation-delay: .6s; }
  .live-dot {
    transform-box: fill-box;
    transform-origin: center;
    animation: pulse 2.6s ease-in-out infinite;
  }
  @keyframes march {
    to { stroke-dashoffset: -22; }
  }
  @keyframes travel {
    0% { opacity: 0; transform: translateX(0); }
    18%, 78% { opacity: 1; }
    100% { opacity: 0; transform: translateX(46px); }
  }
  @keyframes fadeIn { to { opacity: 1; } }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: .45; }
  }
  @media (prefers-reduced-motion: reduce) {
    .flow, .packet, .stat-in, .live-dot {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
    .packet { opacity: 0 !important; }
  }
</style>
<rect x="0.5" y="0.5" width="879" height="287" rx="16" fill="${t.bg}" stroke="${t.line}"/>

<!-- Header -->
<text x="28" y="30" fill="${t.warmGold}" font-size="11" letter-spacing="2" font-family="${MONO}">M4LABS · SINGLE-CONTRACT PLATFORM ARCHITECTURE</text>
<rect x="698" y="15" width="154" height="22" rx="11" fill="${t.tealTint}" stroke="${t.tealBorder}"/>
<circle class="live-dot" cx="712" cy="26" r="3.2" fill="${t.teal}"/>
<text x="722" y="30" fill="${t.teal}" font-size="10" letter-spacing="1.2" font-family="${MONO}">NO CORE POSTGRES</text>

<!-- Band 1: Build-time codegen -->
<rect x="28" y="54" width="160" height="58" rx="10" fill="${t.goldTint}" stroke="${t.goldBorder}"/>
<text x="108" y="79" text-anchor="middle" fill="${t.gold}" font-size="14" font-weight="600" font-family="${MONO}">proto/</text>
<text x="108" y="99" text-anchor="middle" fill="${t.muted}" font-size="11.5" font-family="${SANS}">One Buf schema</text>

<!-- Connector: proto -> typed clients -->
<line class="flow" x1="188" y1="83" x2="294" y2="83" stroke="${t.gold}" stroke-width="1.6"/>
<polygon points="292,78 302,83 292,88" fill="${t.gold}"/>
<text x="243" y="74" text-anchor="middle" fill="${t.warmGold}" font-size="10.5" font-family="${MONO}">buf generate</text>

<!-- Typed Clients Group -->
<rect x="304" y="49" width="548" height="68" rx="12" fill="${t.surfaceAlt}" stroke="${t.line}" stroke-dasharray="4 4"/>
<text x="320" y="64" fill="${t.muted}" font-size="9.5" letter-spacing="1.6" font-family="${MONO}">GENERATED TYPED CLIENTS</text>

<rect x="318" y="71" width="164" height="36" rx="8" fill="${t.surface}" stroke="${t.line}"/>
<text x="400" y="93" text-anchor="middle" fill="${t.ink}" font-size="12.5" font-weight="600" font-family="${SANS}">TypeScript <tspan fill="${t.muted}" font-weight="400">· web</tspan></text>

<rect x="496" y="71" width="164" height="36" rx="8" fill="${t.surface}" stroke="${t.line}"/>
<text x="578" y="93" text-anchor="middle" fill="${t.ink}" font-size="12.5" font-weight="600" font-family="${SANS}">Swift <tspan fill="${t.muted}" font-weight="400">· iOS</tspan></text>

<rect x="674" y="71" width="164" height="36" rx="8" fill="${t.surface}" stroke="${t.line}"/>
<text x="756" y="93" text-anchor="middle" fill="${t.ink}" font-size="12.5" font-weight="600" font-family="${SANS}">Kotlin <tspan fill="${t.muted}" font-weight="400">· Android</tspan></text>

<!-- Band 2: Runtime flow -->
<text x="28" y="138" fill="${t.muted}" font-size="9.5" letter-spacing="1.6" font-family="${MONO}">RUNTIME REQUEST PATH</text>

<rect x="28" y="148" width="164" height="60" rx="10" fill="${t.surface}" stroke="${t.line}"/>
<text x="110" y="174" text-anchor="middle" fill="${t.ink}" font-size="13.5" font-weight="600" font-family="${SERIF}">Clients</text>
<text x="110" y="194" text-anchor="middle" fill="${t.muted}" font-size="11" font-family="${SANS}">Web · iOS · Android · Tablet</text>

<line class="flow" x1="192" y1="178" x2="241" y2="178" stroke="${t.teal}" stroke-width="1.6"/>
<polygon points="239,173 248,178 239,183" fill="${t.teal}"/>
<circle class="packet p1" cx="195" cy="178" r="3" fill="${t.teal}"/>
<text x="220" y="168" text-anchor="middle" fill="${t.teal}" font-size="10" font-family="${MONO}">Connect</text>

<rect x="250" y="148" width="146" height="60" rx="10" fill="${t.surface}" stroke="${t.line}"/>
<text x="323" y="174" text-anchor="middle" fill="${t.ink}" font-size="13.5" font-weight="600" font-family="${SERIF}">Go BFFs</text>
<text x="323" y="194" text-anchor="middle" fill="${t.muted}" font-size="11" font-family="${SANS}">Edge per surface</text>

<line class="flow" x1="396" y1="178" x2="445" y2="178" stroke="${t.teal}" stroke-width="1.6"/>
<polygon points="443,173 452,178 443,183" fill="${t.teal}"/>
<circle class="packet p2" cx="399" cy="178" r="3" fill="${t.teal}"/>
<text x="424" y="168" text-anchor="middle" fill="${t.teal}" font-size="10" font-family="${MONO}">gRPC</text>

<rect x="454" y="148" width="174" height="60" rx="10" fill="${t.tealTint}" stroke="${t.tealBorder}"/>
<text x="541" y="174" text-anchor="middle" fill="${t.ink}" font-size="13.5" font-weight="600" font-family="${SERIF}">Modular Go Backend</text>
<text x="541" y="194" text-anchor="middle" fill="${t.muted}" font-size="11" font-family="${SANS}">10 domain services → 1</text>

<line class="flow" x1="628" y1="178" x2="677" y2="178" stroke="${t.gold}" stroke-width="1.6"/>
<polygon points="675,173 684,178 675,183" fill="${t.gold}"/>
<circle class="packet p3" cx="631" cy="178" r="3" fill="${t.gold}"/>
<text x="656" y="168" text-anchor="middle" fill="${t.warmGold}" font-size="10" font-family="${MONO}">gRPC</text>

<rect x="686" y="148" width="166" height="60" rx="10" fill="${t.surface}" stroke="${t.line}"/>
<text x="769" y="174" text-anchor="middle" fill="${t.ink}" font-size="13.5" font-weight="600" font-family="${SERIF}">ERP &amp; Cloud</text>
<text x="769" y="194" text-anchor="middle" fill="${t.muted}" font-size="11" font-family="${SANS}">Legacy ERP · GCP</text>

<!-- Bottom Proof Strip -->
<line x1="28" y1="227" x2="852" y2="227" stroke="${t.line}" stroke-width="1"/>

<g class="stat-in s1">
  <text x="28" y="253" fill="${t.gold}" font-size="17" font-weight="600" font-family="${MONO}">32 → 4 → 0</text>
  <text x="28" y="271" fill="${t.muted}" font-size="11.5" font-family="${SANS}">core Postgres databases retired</text>
</g>

<line x1="306" y1="238" x2="306" y2="274" stroke="${t.line}" stroke-width="1"/>

<g class="stat-in s2">
  <text x="330" y="253" fill="${t.teal}" font-size="17" font-weight="600" font-family="${MONO}">55 → 6</text>
  <text x="330" y="271" fill="${t.muted}" font-size="11.5" font-family="${SANS}">CI workflows (zero API changes)</text>
</g>

<line x1="590" y1="238" x2="590" y2="274" stroke="${t.line}" stroke-width="1"/>

<g class="stat-in s3">
  <text x="614" y="253" fill="${t.copper}" font-size="17" font-weight="600" font-family="${MONO}">1.6 s → 8 ms</text>
  <text x="614" y="271" fill="${t.muted}" font-size="11.5" font-family="${SANS}">slowest web asset TTFB (local)</text>
</g>
</svg>
`;
}

mkdirSync("assets", { recursive: true });
for (const mode of ["dark", "light"]) {
  writeFileSync(`assets/banner-${mode}.svg`, renderBanner(mode));
  writeFileSync(`assets/arch-${mode}.svg`, renderArch(mode));
}
console.log("Generated banner-dark.svg, banner-light.svg, arch-dark.svg, arch-light.svg");
