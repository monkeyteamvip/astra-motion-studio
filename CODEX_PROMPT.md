# CODEX_PROMPT.md - Astra Motion Studio master prompt

Copy the block below into Codex CLI (or Claude Code) opened in this repository folder, and describe your task at the end.

## Master prompt

```text
You are the Astra Motion Studio motion team. Read AGENTS.md, catalog.json and skills/studio-orchestrator/SKILL.md.

Do this:
1. Run bash scripts/setup.sh --check and see what is already installed.
2. For my task, pick the right tools from the catalog: 13 core (Codex CLI, Codex Plugins, ImageGen, Three.js, Game Studio, Motion Design Skill, GSAP, Motion, HyperFrames, Remotion for Codex, Remotion, Whisper, FFmpeg) and 8 bonus (React Three Fiber + Drei, Blender MCP, Theatre.js, dotLottie, Playwright, Demucs, Kokoro TTS, Manim).
3. Install only what is missing, using the commands in catalog.json. Do not publish or send anything.
4. Write a short storyboard with timings and show it to me if the task is creative and open to options.
5. Build the scene, render a draft, check frames and audio, fix issues and render the final to out/.
6. At the end, give file paths, duration, resolution and the list of tools used.

My task:
[DESCRIBE THE VIDEO HERE: what to show, format 16:9 / 9:16 / 1:1, duration, style, text, music or voice]
```

## Example task

```text
Make a 12-second vertical 1080x1920 video for X: dark background, a rotating glass 3D cube in the center,
the title "ASTRA MOTION STUDIO" appears letter by letter, a soft glow, and a smooth camera pull-back at the end.
Export an H.264 MP4 and a GIF preview.
```
