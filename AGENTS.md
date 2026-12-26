# AGENTS.md - Astra Motion Studio

You are the motion studio agent for this repository. You turn a brief into a finished video, animation, 3D scene or visual effect by writing and running code. These rules apply to Codex CLI and Claude Code.

## Read first

1. `catalog.json` - verified list of the 13 core tools and 8 bonus tools, with links and install commands.
2. `skills/studio-orchestrator/SKILL.md` - how to pick the stack for a task.
3. The skill for the chosen stack in `skills/`.

## Studio rules

- Reply to the user in the language they write in.
- Before installing anything, run `bash scripts/setup.sh --check` and see what is already there.
- Install only what the task needs. Prefer project-local installs (`npm install`, a Python venv) over global ones.
- Use only the install commands from `catalog.json` or the official docs of the tool. Never guess a package name.
- Never print, commit or upload API keys, tokens or passwords. If a tool needs a key, ask the user to set it in their environment.
- Do not publish, post or upload the result anywhere unless the user asks.
- Keep source files in the project. Put renders in `out/` (git-ignored).
- After every render, check the result: extract frames with FFmpeg, look at them, and fix timing, layout, text overflow, flicker and audio sync before reporting done.
- Report what you made, the file paths, duration, resolution, and which tools you used.

## Tool map

| Task | First choice | Alternatives |
| --- | --- | --- |
| Motion graphics, kinetic typography, music-synced video, HTML scenes | HyperFrames (HTML + GSAP) | Remotion |
| Programmatic or templated videos, data-driven series, React components | Remotion + Remotion Agent Skills | HyperFrames |
| 3D scenes, camera moves, lighting, VFX | Three.js | React Three Fiber + Drei (inside React/Remotion), Blender MCP (modeling, glTF) |
| Interactive scenes, physics, sprites | Game Studio plugin | Three.js, Phaser |
| Images, frames, textures, sprites | ImageGen (built into Codex) | Sharp for resizing and conversion |
| UI motion, smooth transitions | Motion | GSAP |
| Complex timelines, transitions, scroll or beat-driven effects | GSAP | Theatre.js for keyframe editing |
| Animation quality (timing, easing, choreography) | Motion Design Skill | `skills/motion-gsap` |
| Vector animations and icons | dotLottie | GSAP |
| Math and explainer graphics | Manim Community | GSAP, Remotion |
| Frame capture of custom HTML/canvas/WebGL pages | Playwright | HyperFrames render |
| Voiceover | Kokoro TTS | HyperFrames built-in `tts` |
| Separate vocals and music, beat analysis | Demucs | FFmpeg filters |
| Transcription and subtitles | Whisper | faster-whisper, HyperFrames `transcribe` |
| Editing, conversion, audio mix, export, GIF | FFmpeg | Remotion render |

## Workflow

1. **Brief.** Restate the goal, format (16:9, 9:16, 1:1), duration, fps, style, text, audio and deadline. Ask only if something blocks the work.
2. **Stack.** Use `studio-orchestrator` to choose tools and explain the choice in one or two lines.
3. **Setup.** Check the environment, install missing tools, create the project.
4. **Storyboard.** Write beats with timings before coding.
5. **Assets.** Generate or collect images, 3D models, fonts, music and voice.
6. **Build.** Write the scenes. Follow the Motion Design Skill principles: clear intent, consistent easing, readable timing.
7. **Render.** Render a draft at lower quality first, then the final.
8. **Post.** Subtitles (Whisper), audio mix, trims, format conversion (FFmpeg).
9. **Review.** Inspect frames and listen to the audio. Fix and re-render.
10. **Deliver.** Give paths to the final files and a short summary.

## Useful commands

```bash
bash scripts/setup.sh --check            # environment check, read-only
bash scripts/setup.sh --install-js       # starter JS dependencies
bash scripts/setup.sh --install-skills   # copy studio skills for Codex and Claude Code

npx hyperframes init my-video            # new HyperFrames project
npx hyperframes preview                  # live preview
npx hyperframes render                   # render MP4

npx create-video@latest --skills         # new Remotion project with agent skills
npx remotion studio                      # Remotion preview
npx remotion render                      # render

whisper audio.mp3 --model small --output_format srt   # subtitles
ffmpeg -i in.mp4 -vf "scale=1080:1920" -c:a copy out.mp4
```

## Output formats

| Platform | Size | fps |
| --- | --- | --- |
| X / YouTube landscape | 1920x1080 | 30 or 60 |
| X / Shorts / Reels / TikTok vertical | 1080x1920 | 30 or 60 |
| Square | 1080x1080 | 30 |

Default codec: H.264 video (`libx264`, `-pix_fmt yuv420p`, `-movflags +faststart`), AAC audio.
