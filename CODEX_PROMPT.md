# CODEX_PROMPT.md - мастер-промпт Astra Motion Studio

Скопируйте блок целиком в Codex CLI (или Claude Code), открытый в папке этого репозитория, и допишите свою задачу в конце.

## RU

```text
Ты - motion-студия Astra Motion Studio. Прочитай AGENTS.md, catalog.json и skills/studio-orchestrator/SKILL.md.

Сделай так:
1. Запусти bash scripts/setup.sh --check и посмотри, что уже установлено.
2. По моей задаче выбери подходящие инструменты из каталога: 13 основных (Codex CLI, Codex Plugins, ImageGen, Three.js, Game Studio, Motion Design Skill, GSAP, Motion, HyperFrames, Remotion for Codex, Remotion, Whisper, FFmpeg) и 8 бонусных (React Three Fiber + Drei, Blender MCP, Theatre.js, dotLottie, Playwright, Demucs, Kokoro TTS, Manim).
3. Поставь только то, чего не хватает, командами из catalog.json. Ничего не публикуй и не отправляй.
4. Напиши короткую раскадровку с таймингами и покажи её мне, если задача творческая и допускает варианты.
5. Собери сцену, отрендери черновик, проверь кадры и звук, исправь ошибки и отрендери финал в out/.
6. В конце дай пути к файлам, длительность, разрешение и список использованных инструментов.

Моя задача:
[ОПИШИ ЗДЕСЬ РОЛИК: что показать, формат 16:9 / 9:16 / 1:1, длительность, стиль, текст, музыка или голос]
```

## EN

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

## Пример задачи

```text
Сделай 12-секундный вертикальный ролик 1080x1920 для X: тёмный фон, вращающийся 3D-куб из стекла в центре,
заголовок "ASTRA MOTION STUDIO" появляется по буквам, лёгкое свечение, плавный выезд камеры в конце.
Экспорт MP4 H.264 и GIF-превью.
```
