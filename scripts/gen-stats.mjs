// Gera assets/stats.svg a partir da GraphQL do GitHub, incluindo repositórios privados.
//
// Uso:
//   STATS_TOKEN=<pat> node scripts/gen-stats.mjs     # dados reais (PAT classic, escopo `repo`)
//   node scripts/gen-stats.mjs --sample              # dados de exemplo (sem rede), só p/ preview
//
// Requer que "Include private contributions on my profile" esteja LIGADO no GitHub
// para que totalCommitContributions reflita os commits privados.

import { writeFileSync, mkdirSync } from "node:fs";

const SAMPLE = process.argv.includes("--sample");
const TOKEN = process.env.STATS_TOKEN;
if (!TOKEN && !SAMPLE) {
  // sem token (ex.: Action ainda sem o secret STATS_TOKEN) — pula sem falhar,
  // mantendo o stats.svg atual. Crie o secret p/ habilitar o refresh diário.
  console.log("STATS_TOKEN ausente — pulando geração (rode com --sample p/ preview).");
  process.exit(0);
}

const MONO = "ui-monospace, 'JetBrains Mono', SFMono-Regular, Consolas, monospace";
const SANS = "ui-sans-serif, system-ui, 'Segoe UI', Roboto, sans-serif";
const FR = "'Fraunces', Georgia, 'Times New Roman', serif";

const fmt = (n) => n.toLocaleString("en-US");
const EXCLUDED_LANGS = new Set([
  "HTML",
  "CSS",
  "SCSS",
  "Less",
  "Markdown",
  "MDX",
  "Jupyter Notebook",
  "TeX",
  "Makefile",
  "Dockerfile",
  "RouterOS Script",
  "Hack",
]);
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const API = "https://api.github.com/graphql";

async function gql(query, variables = {}) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      Authorization: `bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "rodniski-stats",
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}: ${await res.text()}`);
  const json = await res.json();
  if (json.errors) throw new Error("GraphQL: " + JSON.stringify(json.errors));
  return json.data;
}

async function collect() {
  // fase 1 — perfil (PRs autorais são creditados pela CONTA, então já incluem a org)
  const base = await gql(`query{
    viewer{
      createdAt
      pullRequests{ totalCount }
    }
  }`);
  const createdYear = new Date(base.viewer.createdAt).getUTCFullYear();
  const nowYear = new Date().getUTCFullYear();

  // fase 2 — commits por ano (histórico completo). Contribuições em repos PRIVADOS/da org
  // voltam anonimizadas em restrictedContributionsCount, então somamos as duas.
  const aliases = [];
  for (let y = createdYear; y <= nowYear; y++) {
    aliases.push(
      `y${y}: contributionsCollection(from:"${y}-01-01T00:00:00Z", to:"${y}-12-31T23:59:59Z"){ totalCommitContributions restrictedContributionsCount }`
    );
  }
  const cd = await gql(`query{ viewer{ ${aliases.join("\n")} } }`);
  let totalCommits = 0;
  let thisYear = 0;
  for (let y = createdYear; y <= nowYear; y++) {
    const c = cd.viewer[`y${y}`] || {};
    const n = (c.totalCommitContributions || 0) + (c.restrictedContributionsCount || 0);
    totalCommits += n;
    if (y === nowYear) thisYear = n;
  }

  // fase 3 — linguagens + repos. repositoriesContributedTo ITEMIZA os privados/org
  // (commitContributionsByRepository não traz privado), então o Go do m4core entra aqui.
  const allLangs = new Set();
  const langSize = new Map();
  const langColor = new Map();
  const cr = await gql(`query{
    viewer{
      repositoriesContributedTo(first:100, includeUserRepositories:true, contributionTypes:[COMMIT, PULL_REQUEST]){
        totalCount
        nodes{
          isFork
          languages(first:15, orderBy:{field:SIZE, direction:DESC}){
            edges{ size node{ name color } }
          }
        }
      }
    }
  }`);
  const contributed = cr.viewer.repositoriesContributedTo;
  for (const r of contributed.nodes) {
    if (r.isFork) continue;
    for (const e of r.languages?.edges || []) {
      allLangs.add(e.node.name);
      if (EXCLUDED_LANGS.has(e.node.name)) continue;
      langSize.set(e.node.name, (langSize.get(e.node.name) || 0) + e.size);
      if (e.node.color) langColor.set(e.node.name, e.node.color);
    }
  }

  const totalBytes = [...langSize.values()].reduce((a, b) => a + b, 0) || 1;
  const topLangs = [...langSize.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, size]) => ({
      name,
      pct: Math.round((size / totalBytes) * 100),
      color: langColor.get(name) || "#8B928C",
    }));

  return {
    commits: totalCommits,
    thisYear,
    prs: base.viewer.pullRequests.totalCount,
    repos: contributed.totalCount, // repos where contributed (includes private/org)
    languages: allLangs.size, // distinct languages
    topLangs,
  };
}

function sampleData() {
  return {
    commits: 4873,
    thisYear: 1920,
    prs: 214,
    repos: 23,
    languages: 17,
    topLangs: [
      { name: "Go", pct: 38, color: "#00ADD8" },
      { name: "TypeScript", pct: 27, color: "#3178C6" },
      { name: "Swift", pct: 18, color: "#F05138" },
      { name: "Kotlin", pct: 9, color: "#A97BFF" },
      { name: "Shell", pct: 5, color: "#89E051" },
    ],
  };
}

function render(d) {
  // herói de commits: "commits" posicionado após o número (largura ~ 0.60em em mono)
  const heroStr = fmt(d.commits);
  const heroX = 28 + Math.round(heroStr.length * 0.6 * 54) + 14;

  // barra de linguagens (track 324..463, w=139): segmentos por % absoluto, sobra = track
  let bx = 324;
  let segs = "";
  let idx = 0;
  for (const l of d.topLangs) {
    const w = Math.max(3, Math.round((l.pct / 100) * 139));
    segs += `<rect class="bar b${idx}" x="${bx}" y="54" width="${w}" height="9" rx="4.5" fill="${l.color}"/>`;
    bx += w + 1;
    idx++;
  }

  // legenda (até 5 linhas)
  let ly = 89;
  let legend = "";
  let lIdx = 0;
  for (const l of d.topLangs) {
    const nm = l.name.length > 13 ? l.name.slice(0, 12) + "…" : l.name;
    legend += `<g class="row r${lIdx}"><rect x="324" y="${ly - 9}" width="9" height="9" rx="2" fill="${l.color}"/>`;
    legend += `<text x="340" y="${ly}" fill="#E9E5DC" font-size="13" font-family="${FR}">${esc(nm)}</text>`;
    legend += `<text x="463" y="${ly}" fill="#8B928C" font-size="12" font-family="${MONO}" text-anchor="end">${l.pct}%</text></g>`;
    ly += 22;
    lIdx++;
  }

  return `<svg width="495" height="210" viewBox="0 0 495 210" role="img" xmlns="http://www.w3.org/2000/svg">
<title>GitHub stats for Guilherme Rodniski</title>
<desc>${fmt(d.commits)} commits (private included), ${fmt(d.prs)} pull requests, ${fmt(d.repos)} repositories, ${fmt(d.languages)} languages. Top languages: ${d.topLangs.map((l) => `${l.name} ${l.pct}%`).join(", ")}.</desc>
<style>
  .bar {
    transform-box: fill-box;
    transform-origin: left center;
    transform: scaleX(0);
    animation: grow .65s cubic-bezier(.22,1,.36,1) forwards;
  }
  .b0 { animation-delay: .12s; }
  .b1 { animation-delay: .22s; }
  .b2 { animation-delay: .32s; }
  .b3 { animation-delay: .42s; }
  .b4 { animation-delay: .52s; }
  .row { opacity: 0; animation: fadeIn .45s ease-out forwards; }
  .r0 { animation-delay: .20s; }
  .r1 { animation-delay: .28s; }
  .r2 { animation-delay: .36s; }
  .r3 { animation-delay: .44s; }
  .r4 { animation-delay: .52s; }
  .stat { opacity: 0; animation: fadeIn .5s ease-out forwards; }
  .st1 { animation-delay: .08s; }
  .st2 { animation-delay: .18s; }
  .st3 { animation-delay: .28s; }
  .pulse { animation: breathe 3.2s ease-in-out infinite; }
  @keyframes grow { to { transform: scaleX(1); } }
  @keyframes fadeIn { to { opacity: 1; } }
  @keyframes breathe { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }
  @media (prefers-reduced-motion: reduce) {
    .bar, .row, .stat, .pulse {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
</style>
<rect x="0" y="0" width="495" height="210" rx="18" fill="#161B1A"/>
<line x1="300" y1="34" x2="300" y2="176" stroke="#2A312F" stroke-width="1"/>
<text x="28" y="42" fill="#B9A87E" font-size="11" letter-spacing="2" font-family="${MONO}">GITHUB · INCL. PRIVATE</text>
<g class="stat st1">
  <text x="28" y="98" fill="#E9E5DC" font-size="54" font-weight="600" font-family="${MONO}">${fmt(d.commits)}</text>
  <text x="${heroX}" y="98" fill="#8B928C" font-size="14" font-family="${SANS}">commits</text>
</g>
<text class="stat st2" x="28" y="120" fill="#37A88C" font-size="12" font-family="${MONO}"><tspan class="pulse">▲</tspan> ${fmt(d.thisYear)} this year</text>
<g class="stat st3">
  <text x="28" y="166" fill="#C2814B" font-size="22" font-weight="600" font-family="${MONO}">${fmt(d.prs)}</text>
  <text x="28" y="184" fill="#8B928C" font-size="11" font-family="${SANS}">pull requests</text>
  <text x="120" y="166" fill="#37A88C" font-size="22" font-weight="600" font-family="${MONO}">${fmt(d.repos)}</text>
  <text x="120" y="184" fill="#8B928C" font-size="11" font-family="${SANS}">repositories</text>
  <text x="200" y="166" fill="#D2B05A" font-size="22" font-weight="600" font-family="${MONO}">${fmt(d.languages)}</text>
  <text x="200" y="184" fill="#8B928C" font-size="11" font-family="${SANS}">languages</text>
</g>
<text x="324" y="42" fill="#B9A87E" font-size="11" letter-spacing="2" font-family="${MONO}">LANGUAGES</text>
<rect x="324" y="54" width="139" height="9" rx="4.5" fill="#2A312F"/>
${segs}
${legend}
</svg>
`;
}

const data = SAMPLE ? sampleData() : await collect();
mkdirSync("assets", { recursive: true });
writeFileSync("assets/stats.svg", render(data));
console.log(
  `stats.svg generated — commits ${fmt(data.commits)} · prs ${fmt(data.prs)} · repos ${fmt(data.repos)} · langs ${fmt(data.languages)} · top ${data.topLangs.map((l) => l.name).join("/")}${SAMPLE ? " (SAMPLE)" : ""}`
);
