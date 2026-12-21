# Guilherme Rodniski

Product engineer in Curitiba, Brazil. I design what I build: TypeScript and React on the web, Go behind it, SwiftUI and Jetpack Compose when the product needs an app, and small neural networks in Rust when a model does the job better than a rule.

[LinkedIn](https://www.linkedin.com/in/rodniski/)

[![GitHub stats, private work included](assets/stats.svg)](https://github.com/rodniski)

Most of my commits are in a private repository at work, so the pinned projects below are the part you can read.

## Work

**Grupo Med4U, software engineer, since November 2025.** Med4U runs oncology clinics in Brazil. I'm the main contributor to its clinical platform, a Go and TypeScript monorepo: I wrote 328 of its 1,165 merged pull requests, on a team of 2 to 5 engineers.

The platform has one Protobuf contract. `buf` generates typed clients from it for the web app, the iOS app and the Android app, and all three talk to the same Go edge.

```
proto ── buf generate ──► typed clients: TypeScript · Swift · Kotlin

web · iOS · Android ── Connect ──► Go BFF ── gRPC ──► Go services ──► PostgreSQL, hospital ERP
```

![Nodal, the doctor's dashboard: monthly billing, today's appointments on a clock face, career level and the patient list](assets/m4labs-nodal.png)

*Nodal, the doctor's dashboard. Every name and number in this screenshot is fictional.*

On the web I build the doctor-facing app in React with TanStack Start, Router and Query, and I design its interface and motion in Figma, GSAP and Motion. For the infusion room I built a tablet app in Kotlin and Jetpack Compose that chemotherapy nurses use.

In late 2026 I trained four neural networks for the platform in Rust with [Burn](https://burn.dev). One is a masked GRU that predicts chemotherapy toxicity risk between cycles. The other three are NLP models that structure doctors' notes. Together they have 1.6M parameters and answer in 1 to 5 ms on CPU, with no GPU or Python in production. The note classifier detects cancer progression with 82% F1; the regex it replaces gets 5%. All four run in shadow mode until the clinical team validates them.

## Projects

### [Vetro](https://github.com/rodniski/vetro), my fork

[Vetro](https://github.com/andrearicci93/vetro) is Andrea Ricci's launcher and manager for rooted Samsung Tizen TVs. My fork replaces the Home screen on my QN90D with a launcher in C# and EFL. Apps sit on three concentric arcs in the bottom-right corner, and the background blurs live through the Wayland compositor's behind-blur call. The first version opened at 9 fps. It now opens at about 58 fps.

A short press on Power switches the TV to a gallery mode: the backlight drops to 4 of 50 and the screen shows paintings from The Met.

### Fólio

A reading interface in Lua on top of KOReader for my Kindle Paperwhite. Study tracks render as Art Deco towers, one floor per stage, with a daily streak at the top. A Kotlin and Jetpack Compose Android app sends books to the Kindle over Wi-Fi from the system Share Sheet. The repository is private until I finish migrating my library.

### [Anvil](https://github.com/rodniski/anvil)

A SwiftUI app for macOS that builds and runs every part of a multi-platform monorepo from one window. It detects iOS, Android, Bun and Docker components, finds their schemes, flavors, scripts and services, and shows live CPU and memory for each build.

![Anvil build dashboard](https://raw.githubusercontent.com/rodniski/anvil/main/docs/dashboard.png)

### [agents](https://github.com/rodniski/agents) and [humanizing](https://github.com/rodniski/humanizing)

`agents` is my agent setup: one `AGENTS.md` and 40 skills that Claude Code, Codex and Cursor read from a single folder through symlinks. `humanizing` is one of those skills, published on its own. It fixes the structural habits that make text read as machine-written: the moral at the end, the discovery-order narration, the vague allusion.

## Before Med4U

**Rodoparaná, 2022 to 2025.** I started as an IT support intern and within two years was the developer responsible for the company's internal software, leading one other developer. I built its internal SaaS in Next.js on top of the TOTVS Protheus ERP, and a Shopify store that sold over R$6 million in one year.

I also built an HR portal for SystemWiser (payslips, time bank, income statements) and its institutional website.

## Stack

TypeScript, React, TanStack, Next.js, Tailwind CSS, Go, gRPC and Connect, Protobuf, PostgreSQL, Swift and SwiftUI, Kotlin and Jetpack Compose, Rust and Burn, GSAP, Figma, Docker, Kubernetes on GKE.
