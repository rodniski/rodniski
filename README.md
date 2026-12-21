# Guilherme Rodniski

Product engineer in Curitiba, Brazil. I design the interface and write what is behind it: React and TypeScript on the web, Go services, SwiftUI and Jetpack Compose apps, and small neural networks in Rust.

I care how software looks. Half of this page exists because something I used every day was generic, and I rebuilt it: the Home screen of my TV, the library on my Kindle, the build tools on my Mac.

[LinkedIn](https://www.linkedin.com/in/rodniski/)

## At work

![Nodal, the doctor's dashboard: monthly billing as bars, today's appointments on a clock face, career level on a mountain, and the patient list](assets/nodal.png)

*Nodal, the doctor's dashboard in M4Labs. Every name and number in this screenshot is fictional.*

I'm a software engineer at **Grupo Med4U**, which runs oncology clinics in Brazil. Since November 2025 I've been the main contributor to its clinical platform, a private Go and TypeScript monorepo. I wrote 328 of its 1,165 merged pull requests, on a team of 2 to 5 engineers.

**The interface.** I design and build M4Labs, the web app that doctors and clinic staff open every day, in React with TanStack Start, Router and Query. The dashboard above is one screen of it. I also built the tablet app that chemotherapy nurses use in the infusion room, in Kotlin and Jetpack Compose.

**The contract.** The platform has one Protobuf contract. `buf` generates typed clients from it for web, iOS and Android, and all three talk to the same Go edge. A field changes in one file and every client gets the new type.

```
proto ── buf generate ──► typed clients: TypeScript · Swift · Kotlin

web · iOS · Android ── Connect ──► Go BFF ── gRPC ──► Go services ──► PostgreSQL, hospital ERP
```

**The models.** In late 2026 I trained four neural networks for the platform in Rust with [Burn](https://burn.dev). One is a masked GRU that predicts chemotherapy toxicity risk between cycles. The other three are NLP models that structure doctors' notes. Together they have 1.6M parameters and answer in 1 to 5 ms on CPU, with no GPU or Python in production. The note classifier detects cancer progression with 82% F1; the regex it replaces gets 5%. All four run in shadow mode until the clinical team validates them.

## At home

### Vetro: a launcher for my TV

![The launcher on a Samsung QN90D: app icons on three arcs in the bottom-right corner over a blurred live background](assets/vetro-launcher.png)

[Vetro](https://github.com/andrearicci93/vetro) is Andrea Ricci's launcher and manager for rooted Samsung Tizen TVs. [My fork](https://github.com/rodniski/vetro) replaces the Home screen on my QN90D with a launcher I wrote in C# and EFL. Apps sit on three concentric arcs in the corner, and the background blurs live through the Wayland compositor's behind-blur call. HBO Max and Disney+ put video on a separate DRM plane where that blur breaks, so the launcher turns it off for those two.

The first version opened at 9 fps. I moved the fullscreen tint to a plain GPU rectangle, removed the per-frame image resizes and stripped three background services. It now opens at about 58 fps.

A short press on Power switches the TV to a gallery mode: the backlight drops to 4 of 50, the render loop stops, and the screen shows paintings from The Met.

![Gallery mode: a painting from The Met shown edge to edge on the TV](assets/vetro-gallery.png)

### Fólio: a reading interface for my Kindle

<p>
  <img src="assets/folio-home.png" width="24%" alt="Fólio home screen: six engraved Art Deco cards, one per shelf">
  <img src="assets/folio-shelf.png" width="24%" alt="The Science and Technology shelf">
  <img src="assets/folio-tower.png" width="24%" alt="The AI study track drawn as a five-floor tower, with a daily streak counter">
  <img src="assets/folio-sleep.png" width="24%" alt="The sleep screen: a sun with 35 rays that shows reading progress">
</p>

I wanted a Duolingo-style loop for hard technical reading, so I wrote one in Lua on top of KOReader for my Kindle Paperwhite. A study track renders as a tower. Each floor is a stage, a short check clears it, and a streak counter sits at the top. My AI track climbs toward François Fleuret's *The Little Book of Deep Learning*, with the math books in a side annex.

Every screen is drawn for 300 PPI E-Ink in black and paper white: engraved SVG cards, stepped Art Deco frames, a 35-ray sun on the sleep screen. The four screens above are framebuffer captures from the device, placed in a frame.

A Kotlin and Jetpack Compose Android app sends books to the Kindle over Wi-Fi from the system Share Sheet, so no cable is involved. The repository is private until I finish migrating my library.

### Anvil: one window for every build

![Anvil build dashboard](https://raw.githubusercontent.com/rodniski/anvil/main/docs/dashboard.png)

[Anvil](https://github.com/rodniski/anvil) is a SwiftUI app for macOS. You add a folder, and it detects whether the folder is an iOS, Android, Bun or Docker project and finds its schemes, flavors, scripts and services. Then each component gets a Build and a Run button, a live log, and a CPU and memory waveform. The interface is a cyanotype blueprint, drawn on screen line by line.

## For agents

[agents](https://github.com/rodniski/agents) is my agent setup: one `AGENTS.md` and 40 skills that Claude Code, Codex and Cursor read from a single folder through symlinks.

[humanizing](https://github.com/rodniski/humanizing) is one of those skills, published on its own. It fixes the structural habits that make text read as machine-written: the moral at the end, the discovery-order narration, the vague allusion. Its rules come from StoryScope (Russell et al., COLM 2026) and from ASD-STE100, the controlled English of aircraft maintenance manuals. This page was written with it.

## Before Med4U

At **Rodoparaná**, from 2022 to 2025, I started as an IT support intern and within two years was the developer responsible for the company's internal software, leading one other developer. I built its internal SaaS in Next.js on top of the TOTVS Protheus ERP, and a Shopify store that sold over R$6 million in one year.

## Stack

TypeScript, React, TanStack, Next.js, Astro, Tailwind CSS, GSAP, Three.js, Go, gRPC and Connect, Protobuf, PostgreSQL, Swift and SwiftUI, Kotlin and Jetpack Compose, Rust and Burn, C#, Lua, Figma, Docker, Kubernetes on GKE.

[![GitHub stats, private work included](assets/stats.svg)](https://github.com/rodniski)
