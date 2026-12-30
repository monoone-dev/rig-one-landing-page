<p align="center">
  <img src="app/assets/brand/rig-one-icon.svg" alt="RigOne" width="128" height="128">
</p>

# RigOne

**A Mac app where coding agents work for you as a team.** Give Claude Code, Codex, OpenCode, Gemini CLI,
Antigravity CLI or GitHub Copilot CLI a job. They work in their own copies of your code, RigOne checks
the result, and you decide what to keep.

[Download for macOS](https://github.com/monoone-dev/rig-one-landing-page/releases/latest) ·
[Website](https://rig-one.io/) ·
[Documentation](https://rig-one.io/docs/) ·
[Changelog](https://rig-one.io/changelog/) ·
[Support](#support)

macOS 13+ · Apple Silicon · signed and notarized · free · in nine languages

![Two projects side by side: client-website, where Ship a feature waits for an answer from Second opinion, and docs-site, with a new Auto task being written](public/screenshots/projects.webp)

## Quick start

You need a Mac with Apple Silicon, macOS 13 or later, and an account with at least one agent app.

1. [Download](https://github.com/monoone-dev/rig-one-landing-page/releases/latest) the DMG and drag
   **RigOne** into **Applications**.
2. Open RigOne, accept the license agreement and let it install an agent app for you.
3. Press **⌘O** and choose your project folder.
4. Open **OneBrain** and ask: "Explain how this project works and how to run its tests."

RigOne is free. The agents use your own plan with each vendor. Next:
[build your first workflow](https://rig-one.io/docs/tutorial-your-first-run-step-by-step/).

## Contents

- [What RigOne does](#what-rigone-does)
- [Find what you need](#find-what-you-need)
- [Install](#install)
- [Safety](#safety)
- [Where your data lives](#where-your-data-lives)
- [Updating and uninstalling](#updating-and-uninstalling)
- [This repository](#this-repository)
- [Working on the website](#working-on-the-website)
- [Support](#support)
- [Authors and license](#authors-and-license)

## What RigOne does

- **You say what you need.** [OneBrain](https://rig-one.io/docs/onebrain/) answers, plans with you or
  hands the work to agents. [Auto](https://rig-one.io/docs/auto/) takes a whole goal and works until
  checks and reviews prove it is done.
- **You build your own agents.** Each agent has one job. Connect agents into a workflow on a canvas;
  steps that do not depend on each other run at the same time.
- **RigOne checks the work.** It runs the tests itself instead of asking the agent whether they pass.
- **You review and decide.** Read every changed line, comment on it, preview the app and see what each
  step cost.

| | |
| --- | --- |
| ![OneBrain in client-website with a request typed in its message field](public/screenshots/one-brain.webp) | ![The canvas of Ship a feature: Reproduce, then Fix, then Tests pass and Second opinion side by side](public/screenshots/canvas-light.webp) |
| **OneBrain** — one place per project for every request. | **Workflows** — steps joined by arrows that mean "runs after". |
| ![The Fix step: the changed lines of validate.ts and its test, with a comment waiting to be sent to the agent](public/screenshots/review.webp) | ![The Website launch team on its Work tab: a task that needs attention, tasks to do, finished ones and the activity](public/screenshots/teams-light.webp) |
| **Review** — comment on a line and the agent picks it up. | **Teams** — agents with roles that keep working on one area. |

## Find what you need

| I want to… | Read |
| --- | --- |
| Give an agent a task or a whole goal | [OneBrain](https://rig-one.io/docs/onebrain/), [Tasks](https://rig-one.io/docs/tasks/), [Auto](https://rig-one.io/docs/auto/) |
| Build agents and workflows | [Agents](https://rig-one.io/docs/agents/), [Workflows](https://rig-one.io/docs/workflows/), [Marketplace](https://rig-one.io/docs/marketplace/) |
| Review changes | [Reviewing a step](https://rig-one.io/docs/reviewing-a-step/), [Checks and reviews](https://rig-one.io/docs/checks-and-reviews/) |
| Repeat work or start it on its own | [Teams](https://rig-one.io/docs/teams/), [Triggers](https://rig-one.io/docs/triggers/) |
| Work with other people | [Team projects](https://rig-one.io/docs/team-projects/) |
| See what it costs | [Analytics and costs](https://rig-one.io/docs/analytics-and-costs/) |
| Work from my phone | [Remote access](https://rig-one.io/docs/remote-access/) |
| Know what leaves my Mac | [Safety model](https://rig-one.io/docs/safety-model/), [Privacy policy](https://rig-one.io/privacy/) |

[All features](https://rig-one.io/features/) · [RigOne compared with other apps](https://rig-one.io/compare/)

## Install

You need a Mac with Apple Silicon and macOS 13 or later, and at least one agent app installed and
signed in: **Claude Code**, **Codex**, **OpenCode**, **Gemini CLI**, **Antigravity CLI** or **GitHub
Copilot CLI**. Runs use your own plan with each vendor.

1. Download `RigOne_<version>_aarch64.dmg` from the
   [latest release](https://github.com/monoone-dev/rig-one-landing-page/releases/latest).
2. Open the DMG and drag **RigOne** into **Applications**.
3. Open it from Applications.

The disk image and the application inside it are signed with Apple Developer ID, notarized and
stapled. If macOS says the app "cannot be opened" or "is damaged", don't work around it: delete
the file, download it again, and [open an issue](https://github.com/monoone-dev/rig-one-landing-page/issues/new)
if it happens again.

<details>
<summary>Verify a download (optional)</summary>

```bash
shasum -a 256 ~/Downloads/RigOne_<version>_aarch64.dmg
spctl --assess --type open --context context:primary-signature -v ~/Downloads/RigOne_<version>_aarch64.dmg
```

The checksum must match the one in the release notes (each release also carries
`SHA256SUMS.txt` — run `shasum -a 256 -c SHA256SUMS.txt` in the download folder). `spctl` must
answer `accepted` and `source=Notarized Developer ID`.

</details>

**Permissions.** macOS asks for each one the first time it is needed: the folders you work in,
sending events to other applications, the microphone if a workflow drives an app that records, and
notifications for decisions that wait for you.
Details: [Getting started](https://rig-one.io/docs/getting-started/).

## Safety

- Agents work in copies of your code. You merge their branch yourself, unless you choose to have
  finished tasks merged for you in **Settings → Project → When a task is done**.
- A workflow pushes nothing. A pull request is opened only when you ask for it or allow it.
- **Full access for agents (YOLO) is on by default:** agents act without asking and use your sign-ins.
  Turn it off in **Settings → Auto** to use each agent app's own permission mode.
- What an agent reads goes to its provider, exactly as in a terminal. What you share with an
  organization is kept on the MonoOne server.

More: [Safety model](https://rig-one.io/docs/safety-model/).

## Where your data lives

| What | Where |
| --- | --- |
| Your agents, workflows, skills, notes, triggers, materials and settings | `~/.rig-one/` |
| A project's notes, run history and score | `.rig-one/` in the project folder |
| The work of a run | A branch in your project's own Git repository |
| Keys for model gateways and triggers | `~/.rig-one/env` |
| Keys and sign-ins of connections | The macOS Keychain |

Look at `.rig-one/` before you commit it: run history holds prompts, answers and logs, which can
contain private information.

## Updating and uninstalling

**Settings → About** checks for updates, downloads them and installs them now or when nothing runs.
See [Updating](https://rig-one.io/docs/updating/).

To remove RigOne, revoke your paired devices, quit the app and move it to the Trash. To delete your
data too, follow [Uninstall](https://rig-one.io/docs/uninstall/).

## This repository

RigOne's public home. The app's source code is not public and is not here.

| Path | What it is |
| --- | --- |
| [Releases](https://github.com/monoone-dev/rig-one-landing-page/releases) | The signed, notarized DMG of every release, with its notes and `SHA256SUMS.txt` |
| [`release-notes/`](release-notes/) | The same release notes, as Markdown — the website's changelog is built from them |
| [`docs/user-guide.md`](docs/user-guide.md) | The documentation — the website's docs pages are built from it, one per `##` section |
| [`public/screenshots/`](public/screenshots/) | Screens of the shipped app, shown on the website and above |
| [`app/`](app/), [`i18n/`](i18n/), [`modules/`](modules/), [`public/`](public/), [`server/`](server/) | The website — Nuxt, statically generated |
| [Issues](https://github.com/monoone-dev/rig-one-landing-page/issues) | Bug reports, ideas and questions |

## Working on the website

The website is a [Nuxt](https://nuxt.com) 4 app in TypeScript with [Nuxt UI](https://ui.nuxt.com),
[Nuxt i18n](https://i18n.nuxtjs.org) and SCSS, generated to static HTML so every word is in the
served markup. It is published in English (`/`), Polish (`/pl/`), Spanish (`/es/`), Italian
(`/it/`), French (`/fr/`), Portuguese (`/pt/`), German (`/de/`), Simplified Chinese (`/zh/`) and
Japanese (`/ja/`); the first visit follows the browser's language and the choice is kept in a
first-party cookie. The colour mode follows the system until the visitor picks one. Same stack and
same structure as [`index-one-landing-page`](https://github.com/monoone-dev/index-one-landing-page),
so the MonoOne sites stay one family.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm test         # every language file matches en.ts (keys, placeholders, plurals)
pnpm typecheck
pnpm generate     # static output in .output/public
```

| Path | What it holds |
| --- | --- |
| `i18n/content/` | All page copy, one typed file per language (`en.ts` is the source; `types.ts` keeps the others complete) |
| `app/data/` | What doesn't get translated: links, icons, the screenshots, the compared products and their yes/no values |
| `app/components/` | One component per section; `RigMark.vue` is the logo, `ScreensSection.vue` the screenshots |
| `app/pages/` | Home, features, docs, compare and changelog (the layout of SurfaceOne's changelog template: a versions list, a timeline and each release's package) |
| `app/assets/scss/` | Fonts, colour tokens (SurfaceOne's Airy surfaces in light and dark, the violet taken from the mark), base and Markdown styles |
| `app/composables/usePageSeo.ts` | Meta tags, Open Graph and JSON-LD; `hreflang` and canonical come from Nuxt i18n |
| `modules/markdown.ts` | Splits `docs/user-guide.md` into grouped docs pages and renders it and `release-notes/*.md` into the pages at build time; takes each note's title and package apart |
| `server/routes/` | `sitemap.xml` (every language as an alternate) and `robots.txt` |
| `public/` | Static files served as they are: favicon, app icons, Open Graph image, web manifest, `screenshots/` |

The site makes no third-party requests: fonts and icons are bundled, and there is no analytics.
CI ([`ci.yml`](.github/workflows/ci.yml)) tests, typechecks and builds the site and checks branch names,
commits and PR titles; [`pages.yml`](.github/workflows/pages.yml) deploys `main` to GitHub Pages
and serves it at `rig-one.io` (the Pages custom domain; `NUXT_APP_BASE_URL` follows the Pages
base path, so the site also builds under a sub-path). `pnpm install` also
wires git hooks that check branch names and commit messages
([Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), no AI attribution).
Runbooks for people and coding agents are in [`AGENTS.md`](AGENTS.md) and `.agents/skills/`.

**A release** adds `release-notes/v<version>.md` — `# RigOne <version> — <title>`, then
`*Released on YYYY-MM-DD.*`, then the notes, ending with a `## The package` section that names
`RigOne_<version>_aarch64.dmg` and gives its SHA-256 in a code block — and the GitHub release with
the DMG and `SHA256SUMS.txt`. The changelog page shows the package and its checksum apart from the
notes, and it, the "version is out" badge, the sitemap and the structured data pick up the new
version on the next deploy. **New screenshots** go to `public/screenshots/<screen>.webp` (dark) and `<screen>-light.webp`
(light), rendered at twice their size from the app's real frontend with demo data — no real names,
paths or accounts on screen — with their alt text in every `i18n/content/` file.

## Support

- **Docs first:** [the documentation](https://rig-one.io/docs/).
- **Bug or idea:** [open an issue](https://github.com/monoone-dev/rig-one-landing-page/issues/new)
  with your RigOne version, macOS version and what you expected.
- **Security issue:** don't put the details in a public issue. Open an issue that only says you have
  a security report, and a maintainer will arrange a private channel.

> Issues are public. Never paste API keys, private code or prompts, and don't attach the diagnostic
> bundle before reading it — it can contain file paths that include your macOS user name.

## Authors and license

<a href="https://monoone.dev"><img src="https://monoone.dev/favicon.svg" alt="MonoOne" width="20" height="20" align="absmiddle"></a>
RigOne is made by **[MonoOne](https://monoone.dev)** ([GitHub](https://github.com/monoone-dev)),
the same house as [IndexOne](https://github.com/monoone-dev/index-one-landing-page).

- This repository — the website, the documentation and the release notes — is licensed under the
  [GNU AGPL-3.0](LICENSE).
- The RigOne app is free to use under its own
  [license agreement](https://rig-one.io/eula/). Older releases without the agreement screen stay
  under AGPL-3.0.
- Fonts in `app/assets/fonts/` are under the SIL Open Font License 1.1; each family's licence sits
  next to it.
- The RigOne name and logo belong to MonoOne.

This section describes the licensing; it is not legal advice.
