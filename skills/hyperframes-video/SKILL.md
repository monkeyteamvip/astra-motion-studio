---
name: hyperframes-video
description: Create videos from HTML with HyperFrames - compositions, GSAP animation, captions, voiceover, audio-reactive effects and MP4 render.
---

# HyperFrames Video

HyperFrames (by HeyGen) treats HTML as the source of truth for video. Docs: https://hyperframes.heygen.com

## Requirements

- Node.js >= 22.19
- FFmpeg on PATH

## Setup

```bash
npx hyperframes init my-video --non-interactive
cd my-video
npx hyperframes skills update      # install HyperFrames skills for the agent
```

For Codex there is also the official `hyperframes` plugin in https://github.com/openai/plugins (install via `/plugins`).

## Workflow

1. `npx hyperframes init` scaffolds the project and can copy media.
2. Write the composition in HTML + CSS, animate with a GSAP timeline.
3. `npx hyperframes lint` to catch composition errors.
4. `npx hyperframes preview` to watch it live.
5. `npx hyperframes render` to export MP4.
6. Reusable blocks (overlays, shader transitions, data viz) come from the registry: `hyperframes add`.

## Audio and captions

- `init` can transcribe audio with Whisper.
- The CLI also has `transcribe` and `tts` commands for captions and voiceovers.
- Audio-reactive visuals: drive scale, glow or bars from audio amplitude per frame.

## Tips

- Design for the target frame size from the start (1920x1080 or 1080x1920).
- Keep one timeline and seek it deterministically.
- Use the Motion Design Skill for timing and easing choices.
- Finish with `ffmpeg-whisper-postprod` for format conversion, GIF or audio mix.
