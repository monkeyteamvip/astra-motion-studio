![Astra Motion Studio](assets/banner.jpg)

# Astra Motion Studio

**A personal video studio powered by Codex and GPT-6.3 Astra: 13 core tools from the original list + 8 bonus tools.**

Video, animation, 3D graphics and visual effects, built in code by an agent. The agent picks the tools, installs them, writes the scenes, renders the video and checks the result.

- Repository: https://github.com/monkeyteamvip/astra-motion-studio
- Live showcase (GitHub Pages): https://monkeyteamvip.github.io/astra-motion-studio/
- JSON catalog: [catalog.json](catalog.json)
- Agent instructions: [AGENTS.md](AGENTS.md) and [CODEX_PROMPT.md](CODEX_PROMPT.md)

> Based on the "Astra Motion Studio" list of 13 tools for video, animation, 3D and visual effects in Codex, published on December 15, 2026. Every link and install command was verified on December 26, 2026.

---

## How it works

1. Clone this repository and open it in **Codex CLI** (running GPT-6.3 Astra) or **Claude Code**.
2. The agent reads [AGENTS.md](AGENTS.md), which holds the studio rules, the tool map and the workflow.
3. Paste the master prompt from [CODEX_PROMPT.md](CODEX_PROMPT.md) and describe the task: a promo video, a 3D scene, an animated post, subtitles.
4. The agent picks the right stack (for example HyperFrames for HTML motion or Remotion for React video), installs the skills and packages it needs, writes a storyboard, renders and checks the result frame by frame.
5. Post-production: Whisper creates subtitles, FFmpeg edits, mixes the audio and exports the final MP4 in the format you need.

```
idea -> brief and storyboard -> assets (ImageGen, Blender) -> scene (Three.js / GSAP / Motion)
     -> video (HyperFrames / Remotion) -> audio and subtitles (Kokoro, Demucs, Whisper)
     -> edit and export (FFmpeg) -> frame review -> final
```

GPT-6.3 Astra can watch and listen to video, so the agent can review the finished render itself and catch problems with timing, subtitles and motion.

---

## Quick start

```bash
git clone https://github.com/monkeyteamvip/astra-motion-studio.git
cd astra-motion-studio

# 1. See what is already installed (read-only)
bash scripts/setup.sh --check

# 2. Install the starter JS dependencies (three, gsap, motion, react-three-fiber, drei)
bash scripts/setup.sh --install-js

# 3. Install the studio skills for Codex and Claude Code
bash scripts/setup.sh --install-skills

# 4. Open the project in your agent
codex        # or: claude
```

Then paste the master prompt from [CODEX_PROMPT.md](CODEX_PROMPT.md).

Prerequisites:

| Requirement | Why | Install |
| --- | --- | --- |
| Node.js 22.19+ | HyperFrames, Remotion, scene builds | https://nodejs.org/ |
| FFmpeg | editing, export, required by Whisper and HyperFrames | `brew install ffmpeg` / `sudo apt install ffmpeg` |
| Python 3.9+ | Whisper, Demucs, Kokoro, Manim | https://www.python.org/ |
| Codex CLI | the studio agent | `npm install -g @openai/codex` |

---

## 13 core tools

### Studio Core

| # | Tool | What it does | Link | Install |
| --- | --- | --- | --- | --- |
| 1 | **Codex CLI** | The control center: a terminal agent that picks, installs and configures tools, writes code and runs renders | [openai/codex](https://github.com/openai/codex) | `npm install -g @openai/codex` or `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` |
| 2 | **Codex Plugins** | The catalog of extensions and tools for the agent. Plugins bundle skills and MCP servers. In Codex CLI it opens with `/plugins` | [Docs](https://developers.openai.com/codex/plugins), [openai/plugins](https://github.com/openai/plugins) | `/plugins` inside Codex CLI |

### Graphics & VFX

| # | Tool | What it does | Link | Install |
| --- | --- | --- | --- | --- |
| 3 | **ImageGen** | Generates images, frames, textures and sprites. The `imagegen` system skill built into Codex | [imagegen SKILL.md](https://github.com/openai/skills/blob/main/skills/.system/imagegen/SKILL.md) | built into Codex, no install needed |
| 4 | **Three.js** | 3D scenes, visual effects, lighting and camera motion in the browser | [threejs.org](https://threejs.org/), [mrdoob/three.js](https://github.com/mrdoob/three.js) | `npm install three` |
| 5 | **Game Studio** | Interactive scenes, physics and visual experiments. The official Codex plugin for browser 2D and 3D projects (Three.js, React Three Fiber, Phaser, Rapier, sprites) | [plugins/game-studio](https://github.com/openai/plugins/tree/main/plugins/game-studio) | `/plugins` inside Codex CLI |

### Animation & Motion Design

| # | Tool | What it does | Link | Install |
| --- | --- | --- | --- | --- |
| 6 | **Motion Design Skill** | Professional animation principles: timing, easing, choreography and Disney's 12 principles adapted for UI. A skill by LottieFiles | [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | `npx skills add LottieFiles/motion-design-skill` |
| 7 | **GSAP** | Complex animations, transitions and effects: timelines, easing, stagger. Every plugin is free | [gsap.com](https://gsap.com), [greensock/GSAP](https://github.com/greensock/GSAP) | `npm install gsap` |
| 8 | **Motion** | Smooth interface motion and dynamic transitions (formerly Framer Motion) | [motion.dev](https://motion.dev/), [motiondivision/motion](https://github.com/motiondivision/motion) | `npm install motion` |

### Video & Post-Production

| # | Tool | What it does | Link | Install |
| --- | --- | --- | --- | --- |
| 9 | **HyperFrames** | Videos built from HTML, with effects synced to music: HTML + CSS + GSAP, captions, voiceovers, audio-reactive visuals, MP4 render. By HeyGen | [hyperframes.heygen.com](https://hyperframes.heygen.com), [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes), [Codex plugin](https://github.com/openai/plugins/tree/main/plugins/hyperframes) | `npx hyperframes init my-video`, skills: `npx hyperframes skills update` |
| 10 | **Remotion for Codex** | Tools and skills for making videos with an agent: the official Remotion Agent Skills | [Agent Skills](https://www.remotion.dev/docs/ai/skills), [remotion-dev/skills](https://github.com/remotion-dev/skills), [Codex plugin](https://github.com/openai/plugins/tree/main/plugins/remotion) | `npx skills add remotion-dev/skills` or `npx remotion skills add` |
| 11 | **Remotion** | Programmatic video creation and rendering with React | [remotion.dev](https://www.remotion.dev/), [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | `npx create-video@latest --skills` |
| 12 | **Whisper** | Automatic speech transcription and subtitles | [openai/whisper](https://github.com/openai/whisper) | `pip install -U openai-whisper` |
| 13 | **FFmpeg** | Editing, processing, conversion and export of video | [ffmpeg.org](https://ffmpeg.org/) | `brew install ffmpeg` / `sudo apt install ffmpeg` |

**What the verification found:**

- **Codex Plugins, Game Studio, HyperFrames and Remotion for Codex** are official plugins from the [openai/plugins](https://github.com/openai/plugins) catalog: `game-studio`, `hyperframes` and `remotion`.
- **ImageGen** is a Codex system skill (`skills/.system/imagegen` in [openai/skills](https://github.com/openai/skills)). It does not need a separate install. The openai/skills repository itself is marked deprecated, and current examples live in openai/plugins.
- **Motion Design Skill** is a skill by LottieFiles, installed through `npx skills`.
- **Remotion for Codex** and **Remotion** are different things: the first is the set of agent skills and the Codex plugin, the second is the rendering framework itself.
- **Remotion** uses its own license: free for individuals and small teams, larger companies need a company license.

---

## 8 bonus tools

| Tool | What it does | Why it fits the studio | Link | Install |
| --- | --- | --- | --- | --- |
| **React Three Fiber + Drei** | A React renderer for Three.js plus ready-made helpers: cameras, environment, 3D text, glTF | 3D scenes inside Remotion through `@remotion/three` | [react-three-fiber](https://github.com/pmndrs/react-three-fiber), [drei](https://github.com/pmndrs/drei) | `npm install three @react-three/fiber @react-three/drei` |
| **Blender MCP (MCP for Blender)** | Control Blender from Codex or Claude Code over MCP | Models, materials, lighting and glTF export for 3D scenes | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | `codex mcp add blender -- uvx mcp-for-blender` |
| **Theatre.js** | A visual keyframe timeline for the web and Three.js | Precise camera and object motion | [theatrejs.com](https://www.theatrejs.com/), [theatre-js/theatre](https://github.com/theatre-js/theatre) | `npm install @theatre/core @theatre/studio` |
| **dotLottie** | A fast player for Lottie and .lottie animations (Rust + WASM) | Ready-made vector animations, icons and loaders | [LottieFiles/dotlottie-web](https://github.com/LottieFiles/dotlottie-web) | `npm install @lottiefiles/dotlottie-web` |
| **Playwright** | Drive a browser from code | Frame-by-frame capture of HTML, canvas and WebGL scenes, screenshots for review | [playwright.dev](https://playwright.dev/) | `npm install -D playwright && npx playwright install chromium` |
| **Demucs** | Split a track into vocals, drums, bass and other | Clean voice, karaoke versions, beat-synced effects | [adefossez/demucs](https://github.com/adefossez/demucs) | `pip install -U demucs` |
| **Kokoro TTS** | Local text-to-speech with the Kokoro-82M model | Voiceovers without cloud services | [hexgrad/kokoro](https://github.com/hexgrad/kokoro) | `pip install "kokoro>=0.9.4" soundfile` |
| **Manim Community** | Math animations and explanatory graphics in Python | Charts, formulas and diagrams in videos | [manim.community](https://www.manim.community/) | `pip install manim` |

Also useful (listed in [catalog.json](catalog.json) under `also_useful`):

- **Sharp** - fast image processing in Node.js: `npm install sharp` - [sharp.pixelplumbing.com](https://sharp.pixelplumbing.com/)
- **faster-whisper** - faster Whisper transcription: `pip install faster-whisper` - [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)
- **Creative Production** - official Codex plugin for concepts and mood boards - [plugins/creative-production](https://github.com/openai/plugins/tree/main/plugins/creative-production)
- **skills CLI** - installs agent skills into Codex and Claude Code - [vercel-labs/skills](https://github.com/vercel-labs/skills)

Notes: the old facebookresearch/demucs repository is archived, and [adefossez/demucs](https://github.com/adefossez/demucs) is the officially maintained one. Blender MCP moved to ahujasid/mcp-for-blender, and the old `uvx blender-mcp` command still works.

---

## What's inside

```
astra-motion-studio/
├── index.html              # showcase and tool catalog (GitHub Pages)
├── assets/                 # showcase styles, scripts and cover image
├── catalog.json            # catalog: 13 core + 8 bonus tools
├── README.md               # this file
├── AGENTS.md               # studio rules for Codex and Claude Code
├── CLAUDE.md               # points Claude Code to AGENTS.md
├── CODEX_PROMPT.md         # master prompt to start the studio
├── skills/
│   ├── studio-orchestrator/      # pick the stack for a task
│   ├── threejs-3d/               # 3D scenes and camera
│   ├── motion-gsap/              # GSAP and Motion
│   ├── hyperframes-video/        # HTML video
│   ├── remotion-video/           # React video
│   └── ffmpeg-whisper-postprod/  # subtitles, editing, export
├── examples/
│   └── threejs-orbit.html  # minimal Three.js 3D scene
├── scripts/
│   └── setup.sh            # environment check and setup
└── package.json            # starter JS dependencies
```

### Studio skills

| Skill | When to use it |
| --- | --- |
| [studio-orchestrator](skills/studio-orchestrator/SKILL.md) | Any new task: pick the stack, check the environment, plan the steps |
| [threejs-3d](skills/threejs-3d/SKILL.md) | 3D scenes, camera, lighting, materials, rendering 3D to video |
| [motion-gsap](skills/motion-gsap/SKILL.md) | UI animation, titles and transitions with GSAP and Motion |
| [hyperframes-video](skills/hyperframes-video/SKILL.md) | HTML videos, music-synced effects, website-to-video |
| [remotion-video](skills/remotion-video/SKILL.md) | React videos, templated and series videos, 3D in Remotion |
| [ffmpeg-whisper-postprod](skills/ffmpeg-whisper-postprod/SKILL.md) | Subtitles, cuts, audio, 16:9, 9:16 and 1:1 formats, export |

`bash scripts/setup.sh --install-skills` copies these skills into `.agents/skills/` (Codex) and `.claude/skills/` (Claude Code).

---

## Example tasks for the agent

- "Make a 15-second 9:16 promo video for X: a 3D object in the center, titles, music, subtitles."
- "Turn this screen recording into a video with zooms on the key moments and subtitles."
- "Make a looping animation of a 3D scene for a post, export MP4 and GIF."
- "Build an explainer video with charts and a voiceover."

---

## Licenses

The tools belong to their authors and are distributed under their own licenses (listed in [catalog.json](catalog.json)). The contents of this repository are MIT licensed.
