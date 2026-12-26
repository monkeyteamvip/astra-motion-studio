---
name: studio-orchestrator
description: Entry point for Astra Motion Studio. Turns a video, animation, 3D or VFX brief into a stack choice, setup plan and production steps using the 13 core and 8 bonus tools in catalog.json.
---

# Studio Orchestrator

## When to use

Any new studio task: promo video, motion graphics, 3D scene, animated post, subtitles, edit, export.

## Steps

1. Read `catalog.json` and `AGENTS.md`.
2. Run `bash scripts/setup.sh --check`. Note missing tools.
3. Clarify the brief only where needed: format, duration, fps, style, text, audio, deadline.
4. Pick the stack with the decision table below.
5. Install missing pieces with commands from `catalog.json`.
6. Open the matching skill in `skills/` and follow it.
7. Render a draft, review frames, fix, render final, post-produce with `ffmpeg-whisper-postprod`.

## Decision table

| Brief says | Stack |
| --- | --- |
| "promo", "kinetic text", "to the music", "HTML animation" | HyperFrames + GSAP (+ Motion Design Skill) |
| "template", "series", "from data", "React" | Remotion + Remotion Agent Skills |
| "3D", "camera fly", "product spin", "lighting" | Three.js, or React Three Fiber inside Remotion |
| "model it in Blender", "realistic 3D asset" | Blender MCP, export glTF, load in Three.js |
| "interactive", "physics", "game-like" | Game Studio plugin |
| "picture", "texture", "sprite", "background" | ImageGen |
| "voiceover", "narration" | Kokoro TTS |
| "subtitles", "captions", "transcribe" | Whisper, then burn in with FFmpeg or the video framework |
| "remove music", "isolate voice", "on the beat" | Demucs |
| "chart", "formula", "explain" | Manim Community |
| "record this page", "capture canvas" | Playwright + FFmpeg |
| "cut", "convert", "resize", "GIF" | FFmpeg |

## Storyboard template

```text
Format: 1080x1920, 30 fps, 12 s
Beat 1 (0.0-2.5 s): hook - ...
Beat 2 (2.5-8.0 s): main - ...
Beat 3 (8.0-12.0 s): payoff / CTA - ...
Audio: music / voice / SFX
Text on screen: ...
```

## Done means

- Final file in `out/`, correct size, fps and codec.
- Frames checked for text overflow, flicker, jumps and wrong timing.
- Audio in sync, levels not clipping.
- Report lists files, duration, resolution and tools used.
