<a href="https://rdnsk.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <img alt="RDNSK — Guilherme Rodniski, Product and Design Engineer. I design what I build." src="assets/banner-light.svg" width="880">
  </picture>
</a>

Product and design engineer in Curitiba, Brazil (UTC-3), with 3+ years as a software developer and 4+ in tech. I design the interface and write what sits behind it: TypeScript and React on the web, Go services, SwiftUI and Jetpack Compose apps, Zig and WebGPU graphics, and compact neural networks in Rust. I design what I build.

[RDNSK](https://rdnsk.vercel.app) · [Stratum](https://rodniski.github.io/stratum/) · [LinkedIn](https://www.linkedin.com/in/rodniski/)

## Stratum & RDNSK

[![The RDNSK stone hall built around a spring and open to the sea, with live moving water, leaves and sea](assets/rdnsk-hall.webp)](https://rdnsk.vercel.app)

**[RDNSK](https://rdnsk.vercel.app)** is my personal site: one persistent stone hall of 1,177,484 Gaussian splats that never unmounts. Changing route walks the camera to another corner of the room. It ships in 144 kB of JavaScript (50 kB gzipped) with no React, Three.js or GSAP — only three font packages. Devices that cannot hold frame rate on WebGPU splats step down automatically to a WebGL two-layer depth mesh, or to an off-main-thread Zig depth-warp renderer on CPU (1.1 MB).

**[Stratum](https://github.com/rodniski/stratum)** ([docs](https://rodniski.github.io/stratum/)) is the Zig and TypeScript framework I built to run it:

- **`.smx` compiler, no VDOM:** compiles script, view and scoped styles to direct DOM calls with fine-grained signals and `ensure` runtime invariants.
- **Scoped resource ownership:** every listener, animation frame and GPU buffer belongs to a `Scope` and disposes LIFO; bare `window.addEventListener` and `requestAnimationFrame` calls fail the build.
- **16 kB Zig Wasm kernel:** allocator-free damped springs and camera math writing a `comptime`-verified 256-byte `FrameUniforms` block shared zero-copy with TypeScript and WebGPU.
- **WebGPU & neural dust:** 3,072 compute-shader motes each running a 484-parameter MLP trainable in the browser, with `.safetensors` import and export, plus a Zed Tree-sitter extension.

## At work

![Nodal, the doctor's dashboard in M4Labs: monthly billing as bars, today's appointments on a clock face, career level on a mountain, and the patient list](assets/nodal.png)

*Nodal, the doctor's dashboard in M4Labs. Every name and number in these screens is fictional.*

I'm a software engineer at **Grupo Med4U**, an oncology clinic network in Brazil (since November 2025), working on **M4Labs**, a private Go and TypeScript clinical platform.

**Architecture and backend.** With another engineer, I co-led the move from a NestJS monolith to Go services (final cutover in June 2026), and later consolidated 10 Go domain services back into one modular Go backend without changing the public API, cutting CI workflows from 55 to 6. I proposed Protobuf (`buf`) as the single contract in place of REST/OpenAPI and built the Go BFFs behind it: one schema generates typed clients for TypeScript, Swift and Kotlin.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/arch-dark.svg">
  <img alt="M4Labs single-contract architecture: one Buf proto schema generating TypeScript, Swift and Kotlin clients, with runtime requests flowing from clients via Connect to Go BFFs, over gRPC to a modular Go backend, and onward to legacy hospital ERP and cloud services." src="assets/arch-light.svg" width="880">
</picture>

I consolidated 32 PostgreSQL databases across three environments into 4 in one week (cutting average production connections from 19 to 4 and removing ~40,000 daily empty-queue reads), then retired the remaining core databases by moving each dataset to its existing owner — [the full write-up is on RDNSK](https://rdnsk.vercel.app/writing/no-database). I also designed and built a Go gRPC gateway to the legacy hospital ERP (per-service tokens, rate limits, SQL parsing and table-level write allowlists) and replaced refresh tokens with device-bound keys (App Attest, Android Keystore, WebCrypto), passkeys and QR sign-in.

**Interfaces and mobile.** I led design and development of the M4Labs React and TanStack web app and its **Interlock** design system (cutting slowest web asset TTFB from 1.6 s to 8 ms in a local benchmark via build-time Brotli and immutable caching), and built the native iOS (SwiftUI) and Android (Kotlin/Jetpack Compose) apps for doctors.

### [Salina](https://rdnsk.vercel.app/works/salina): chemotherapy infusion room on a tablet

<p>
  <img src="assets/salina-room.webp" width="49.5%" alt="Salina floor plan: every box, chair and bed on screen with who is in it and how long is left, showing fictional patients">
  <img src="assets/salina-refused.webp" width="49.5%" alt="Salina wristband-and-bag barcode check refusing a bag that belongs to another patient, with fictional 100 mg doses">
</p>

*Fictional patients, and every dose reads 100 mg so it cannot pass for a prescription. Another engineer wrote the first version of the service it reads from.*

**Salina** is a Kotlin and Jetpack Compose Android tablet app for chemotherapy nurses, **about to launch**. Every box, chair and bed sits on a floor plan with one card per patient. Before hanging each bag, the nurse scans the wristband and the bag together; if the bag belongs to someone else, the tablet stops it and the server checks the patient and sequence again. When the hospital system omits which drug comes first, Salina refuses to number them.

### [Consultation](https://rdnsk.vercel.app/works/consultation) & [Tino](https://rdnsk.vercel.app/works/tino)

<p>
  <img src="assets/visit.webp" width="49.5%" alt="Consultation screen listening live to a fictional patient visit, surfacing a contradiction between the chart and spoken allergy">
  <img src="assets/tino.webp" width="49.5%" alt="Tino back-office hub: eleven clinic areas arranged around a stained-glass wheel">
</p>

**Consultation** listens during in-person or video visits (Go, Google Speech-to-Text and LiveKit; released November 2026, clinical rollout pending; fictional patient). It fills fields conservatively, separates *"the patient denies it"* from *"nobody asked"*, turns contradictions into explicit questions, and writes back in one synchronous transaction. **Tino** gathers eleven clinic back-office areas on one stained-glass wheel under **Interlock**.

**Applied AI and Rust.** I built AI patient summaries (Go and Gemini) that verify every quoted source against the original clinical note and drop unverified citations. I also trained four compact neural networks in Rust with [Burn](https://burn.dev) (1.6M parameters total, CPU-only, no Python or GPU in production): a patient-history extractor replacing regex, a small-talk filter gating Gemini calls, and a masked GRU for chemotherapy toxicity risk (in calibration; 0.769 vs 0.710 macro AUROC against logistic regression on a 4,261-sample out-of-time split).

## At home

Half of my personal software starts when something I use every day feels generic.

### [Vetro fork](https://github.com/rodniski/vetro): a launcher for my TV

![The launcher on a Samsung QN90D: app icons on three arcs in the bottom-right corner over a blurred live background](assets/vetro-launcher.png)

[Vetro](https://github.com/andrearicci93/vetro) is Andrea Ricci's launcher and manager for rooted Samsung Tizen TVs. [My fork](https://github.com/rodniski/vetro) ([case study](https://rdnsk.vercel.app/works/vetro)) replaces Home on my QN90D with a C# and EFL launcher: apps on three concentric corner arcs, live Wayland behind-blur disabled automatically on DRM video planes (HBO Max, Disney+), profiled from 9 fps to ~58 fps on open. A short press on Power enters gallery mode: Mini-LED backlight drops to 4/50 over D-Bus, the render loop stops at 0 fps, and the TV displays paintings from The Met.

![Gallery mode: a painting from The Met shown edge to edge on the TV](assets/vetro-gallery.png)

### [Fólio](https://rdnsk.vercel.app/works/folio): a reading interface for my Kindle

<p>
  <img src="assets/folio-home.png" width="24%" alt="Fólio home screen: six engraved Art Deco cards, one per shelf">
  <img src="assets/folio-shelf.png" width="24%" alt="The Science and Technology shelf">
  <img src="assets/folio-tower.png" width="24%" alt="The AI study track drawn as a five-floor tower, with a daily streak counter">
  <img src="assets/folio-sleep.png" width="24%" alt="The sleep screen: a sun with 35 rays that shows reading progress">
</p>

A Lua plugin on top of KOReader for my Kindle Paperwhite, drawn for 300 PPI monochrome E-Ink: engraved SVG shelves, stepped Art Deco study towers with floor checks and a daily streak counter, and a 35-ray progress sun on the sleep screen. A Kotlin and Jetpack Compose Android app sends EPUBs over local Wi-Fi straight from the Share Sheet. The repo stays private while I finish migrating my library.

### [Anvil](https://github.com/rodniski/anvil): one window for every build

![Anvil build dashboard](https://raw.githubusercontent.com/rodniski/anvil/main/docs/dashboard.png)

Native SwiftUI and Metal macOS workbench ([case study](https://rdnsk.vercel.app/works/anvil)). Point it at a folder and it detects iOS (`xcodebuild`/`simctl`), Android (`gradlew`), Bun and Docker components, exposing Build/Run controls, live logs and CPU/memory waveforms in a cyanotype blueprint UI.

## For agents

- **[agents](https://github.com/rodniski/agents):** One `AGENTS.md` and 10 distilled skills (cut down from 40) shared across Claude Code, Codex and Cursor through symlinks, a pre-write hook enforcing domain skill loading, and a Rust/Burn neural skill router (`lab/roteador`) that detects trigger overlap across skills.
- **[humanizing](https://github.com/rodniski/humanizing):** Agent skill that fixes structural AI-writing habits (explained morals, discovery-order narration, tidy endings, vague allusions), grounded in StoryScope (COLM 2026) and ASD-STE100.

## Before Med4U

At **Rodoparaná** (March 2022 – September 2025), I started as an IT support intern and took over internal software in under two years, leading one other developer. I designed and built [RodoApp](https://rdnsk.vercel.app/works/rodoapp) (Next.js, TypeScript, Go, SQL Server) integrated with the TOTVS Protheus ERP and fiscal XML processing, and built the Ecoflow Shopify store, which sold over R$6 million (~US$1M) in one year.

## Stack

TypeScript, React, TanStack, Next.js, Tailwind CSS, Go, gRPC, Connect, Protobuf (Buf), Zig, WebAssembly, WebGPU, Swift, SwiftUI, Kotlin, Jetpack Compose, Rust, Burn, C#, Lua, PostgreSQL, Figma, Docker, Google Cloud.

[![GitHub stats, private work included](assets/stats.svg)](https://github.com/rodniski)
