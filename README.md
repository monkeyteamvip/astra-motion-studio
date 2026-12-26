# Astra Motion Studio

**Личная видеостудия на Codex и GPT-6.3 Astra: 13 основных инструментов из подборки + 8 бонусных.**

Видео, анимация, 3D-графика и спецэффекты, которые агент собирает кодом: сам подбирает инструменты, ставит их, пишет сцены, рендерит ролик и проверяет результат.

- Репозиторий: https://github.com/monkeyteamvip/astra-motion-studio
- Живая витрина (GitHub Pages): https://monkeyteamvip.github.io/astra-motion-studio/
- Каталог в JSON: [catalog.json](catalog.json)
- Инструкции для агента: [AGENTS.md](AGENTS.md) и [CODEX_PROMPT.md](CODEX_PROMPT.md)

> Основа - подборка «Astra Motion Studio» из Telegram-канала «КиберТопор» (15 декабря 2026). Все ссылки и команды установки проверены 26 декабря 2026.

---

## Как это работает

1. Вы клонируете этот репозиторий и открываете его в **Codex CLI** (на GPT-6.3 Astra) или в **Claude Code**.
2. Агент читает [AGENTS.md](AGENTS.md): там правила студии, карта инструментов и порядок работы.
3. Вы вставляете мастер-промпт из [CODEX_PROMPT.md](CODEX_PROMPT.md) и описываете задачу: промо-ролик, 3D-сцена, анимированный пост, субтитры.
4. Агент выбирает подходящий стек (например, HyperFrames для HTML-моушна или Remotion для React-видео), ставит нужные skills и пакеты, делает раскадровку, рендерит и проверяет результат по кадрам.
5. Постпродакшн: Whisper делает субтитры, FFmpeg монтирует, сводит звук и экспортирует финальный MP4 под нужный формат.

```
идея -> бриф и раскадровка -> ассеты (ImageGen, Blender) -> сцена (Three.js / GSAP / Motion)
     -> видео (HyperFrames / Remotion) -> звук и субтитры (Kokoro, Demucs, Whisper)
     -> монтаж и экспорт (FFmpeg) -> проверка кадров -> финал
```

GPT-6.3 Astra умеет смотреть и слушать видео, поэтому агент может сам просмотреть готовый рендер и найти проблемы с таймингом, субтитрами и движением.

---

## Быстрый старт

```bash
git clone https://github.com/monkeyteamvip/astra-motion-studio.git
cd astra-motion-studio

# 1. Проверить, что уже установлено (ничего не меняет)
bash scripts/setup.sh --check

# 2. Поставить JS-зависимости стартового набора (three, gsap, motion, react-three-fiber, drei)
bash scripts/setup.sh --install-js

# 3. Поставить skills студии и агентные skills
bash scripts/setup.sh --install-skills

# 4. Открыть проект в агенте
codex        # или: claude
```

Затем вставьте мастер-промпт из [CODEX_PROMPT.md](CODEX_PROMPT.md).

Что нужно заранее:

| Что | Зачем | Установка |
| --- | --- | --- |
| Node.js 22.19+ | HyperFrames, Remotion, сборка сцен | https://nodejs.org/ |
| FFmpeg | монтаж, экспорт, нужен Whisper и HyperFrames | `brew install ffmpeg` / `sudo apt install ffmpeg` |
| Python 3.9+ | Whisper, Demucs, Kokoro, Manim | https://www.python.org/ |
| Codex CLI | агент студии | `npm install -g @openai/codex` |

---

## 13 основных инструментов

### Основа студии

| # | Инструмент | Что делает | Ссылка | Установка |
| --- | --- | --- | --- | --- |
| 1 | **Codex CLI** | Центр управления всем процессом: агент в терминале, который подбирает, ставит и настраивает инструменты, пишет код и запускает рендер | [openai/codex](https://github.com/openai/codex) | `npm install -g @openai/codex` или `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` |
| 2 | **Codex Plugins** | Каталог расширений и инструментов для агента: плагины объединяют skills и MCP-серверы. В Codex CLI открывается командой `/plugins` | [Документация](https://developers.openai.com/codex/plugins), [openai/plugins](https://github.com/openai/plugins) | `/plugins` внутри Codex CLI |

### Графика и спецэффекты

| # | Инструмент | Что делает | Ссылка | Установка |
| --- | --- | --- | --- | --- |
| 3 | **ImageGen** | Генерация изображений, кадров, текстур и спрайтов. Системный skill `imagegen`, встроенный в Codex | [imagegen SKILL.md](https://github.com/openai/skills/blob/main/skills/.system/imagegen/SKILL.md) | встроен в Codex, ставить не нужно |
| 4 | **Three.js** | 3D-сцены, визуальные эффекты, освещение и движение камеры в браузере | [threejs.org](https://threejs.org/), [mrdoob/three.js](https://github.com/mrdoob/three.js) | `npm install three` |
| 5 | **Game Studio** | Интерактивные сцены, физика и визуальные эксперименты. Официальный плагин Codex для браузерных 2D и 3D проектов (Three.js, React Three Fiber, Phaser, Rapier, спрайты) | [plugins/game-studio](https://github.com/openai/plugins/tree/main/plugins/game-studio) | `/plugins` внутри Codex CLI |

### Анимация и моушн-дизайн

| # | Инструмент | Что делает | Ссылка | Установка |
| --- | --- | --- | --- | --- |
| 6 | **Motion Design Skill** | Профессиональные принципы анимации: тайминг, easing, хореография, 12 принципов Disney. Skill от LottieFiles | [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | `npx skills add LottieFiles/motion-design-skill` |
| 7 | **GSAP** | Сложные анимации, переходы и эффекты: таймлайны, easing, stagger. Все плагины бесплатны | [gsap.com](https://gsap.com), [greensock/GSAP](https://github.com/greensock/GSAP) | `npm install gsap` |
| 8 | **Motion** | Плавные движения интерфейсов и динамические переходы (раньше Framer Motion) | [motion.dev](https://motion.dev/), [motiondivision/motion](https://github.com/motiondivision/motion) | `npm install motion` |

### Видео и постпродакшн

| # | Инструмент | Что делает | Ссылка | Установка |
| --- | --- | --- | --- | --- |
| 9 | **HyperFrames** | Видеоролики на основе HTML и эффекты под музыку: HTML + CSS + GSAP, субтитры, озвучка, аудио-реактивная графика, рендер в MP4. Проект HeyGen | [hyperframes.heygen.com](https://hyperframes.heygen.com), [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes), [плагин для Codex](https://github.com/openai/plugins/tree/main/plugins/hyperframes) | `npx hyperframes init my-video`, skills: `npx hyperframes skills update` |
| 10 | **Remotion for Codex** | Инструменты и навыки для создания видео с помощью агента: официальные Agent Skills Remotion | [Agent Skills](https://www.remotion.dev/docs/ai/skills), [remotion-dev/skills](https://github.com/remotion-dev/skills), [плагин для Codex](https://github.com/openai/plugins/tree/main/plugins/remotion) | `npx skills add remotion-dev/skills` или `npx remotion skills add` |
| 11 | **Remotion** | Программное создание и рендеринг видеороликов на React | [remotion.dev](https://www.remotion.dev/), [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | `npx create-video@latest --skills` |
| 12 | **Whisper** | Автоматическая расшифровка речи и создание субтитров | [openai/whisper](https://github.com/openai/whisper) | `pip install -U openai-whisper` |
| 13 | **FFmpeg** | Монтаж, обработка, конвертация и экспорт видео | [ffmpeg.org](https://ffmpeg.org/) | `brew install ffmpeg` / `sudo apt install ffmpeg` |

**Что нашлось при проверке:**

- **Codex Plugins, Game Studio, HyperFrames, Remotion for Codex** - это официальные плагины из каталога [openai/plugins](https://github.com/openai/plugins): `game-studio`, `hyperframes`, `remotion`.
- **ImageGen** - системный skill Codex (`skills/.system/imagegen` в [openai/skills](https://github.com/openai/skills)). Отдельно его ставить не нужно. Сам репозиторий openai/skills помечен как deprecated, актуальные примеры теперь в openai/plugins.
- **Motion Design Skill** - skill от LottieFiles, ставится через `npx skills`.
- **Remotion for Codex** и **Remotion** - разные вещи: первый - набор skills и плагин для агента, второй - сам фреймворк рендеринга.
- У **Remotion** своя лицензия: для частных лиц и небольших команд бесплатно, крупным компаниям нужна лицензия компании.

---

## 8 бонусных инструментов

| Инструмент | Что делает | Почему подходит студии | Ссылка | Установка |
| --- | --- | --- | --- | --- |
| **React Three Fiber + Drei** | React-рендерер для Three.js и готовые помощники: камеры, окружение, 3D-текст, glTF | 3D-сцены внутри Remotion через `@remotion/three` | [react-three-fiber](https://github.com/pmndrs/react-three-fiber), [drei](https://github.com/pmndrs/drei) | `npm install three @react-three/fiber @react-three/drei` |
| **Blender MCP (MCP for Blender)** | Управление Blender из Codex или Claude Code через MCP | Модели, материалы, свет и экспорт glTF для 3D-сцен | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | `codex mcp add blender -- uvx mcp-for-blender` |
| **Theatre.js** | Визуальный таймлайн с ключевыми кадрами для веба и Three.js | Точная постановка движения камеры и объектов | [theatrejs.com](https://www.theatrejs.com/), [theatre-js/theatre](https://github.com/theatre-js/theatre) | `npm install @theatre/core @theatre/studio` |
| **dotLottie** | Быстрый плеер Lottie и .lottie анимаций (Rust + WASM) | Готовые векторные анимации, иконки, лоадеры | [LottieFiles/dotlottie-web](https://github.com/LottieFiles/dotlottie-web) | `npm install @lottiefiles/dotlottie-web` |
| **Playwright** | Управление браузером из кода | Покадровый захват HTML, canvas и WebGL-сцен, скриншоты для проверки | [playwright.dev](https://playwright.dev/) | `npm install -D playwright && npx playwright install chromium` |
| **Demucs** | Разделение трека на вокал, барабаны, бас и остальное | Чистый голос, караоке, эффекты под бит | [adefossez/demucs](https://github.com/adefossez/demucs) | `pip install -U demucs` |
| **Kokoro TTS** | Локальная озвучка текста моделью Kokoro-82M | Закадровый голос без облачных сервисов | [hexgrad/kokoro](https://github.com/hexgrad/kokoro) | `pip install "kokoro>=0.9.4" soundfile` |
| **Manim Community** | Математические анимации и объясняющая графика на Python | Графики, формулы и схемы в роликах | [manim.community](https://www.manim.community/) | `pip install manim` |

Ещё пригодится (в [catalog.json](catalog.json), раздел `also_useful`):

- **Sharp** - быстрая обработка изображений в Node.js: `npm install sharp` - [sharp.pixelplumbing.com](https://sharp.pixelplumbing.com/)
- **faster-whisper** - быстрая расшифровка Whisper: `pip install faster-whisper` - [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper)
- **Creative Production** - официальный плагин Codex для концептов и мудбордов - [plugins/creative-production](https://github.com/openai/plugins/tree/main/plugins/creative-production)
- **skills CLI** - установка agent skills в Codex и Claude Code - [vercel-labs/skills](https://github.com/vercel-labs/skills)

Примечание: старый репозиторий facebookresearch/demucs архивирован, официально поддерживается [adefossez/demucs](https://github.com/adefossez/demucs). Blender MCP переехал в ahujasid/mcp-for-blender, старая команда `uvx blender-mcp` продолжает работать.

---

## Что внутри репозитория

```
astra-motion-studio/
├── index.html              # витрина и каталог инструментов (GitHub Pages)
├── assets/                 # стили, скрипты и обложка витрины
├── catalog.json            # каталог: 13 основных + 8 бонусных инструментов
├── README.md               # этот файл
├── AGENTS.md               # правила студии для Codex и Claude Code
├── CLAUDE.md               # подключает AGENTS.md для Claude Code
├── CODEX_PROMPT.md         # мастер-промпт для запуска студии
├── skills/
│   ├── studio-orchestrator/      # выбор стека под задачу
│   ├── threejs-3d/               # 3D-сцены и камера
│   ├── motion-gsap/              # GSAP и Motion
│   ├── hyperframes-video/        # видео на HTML
│   ├── remotion-video/           # видео на React
│   └── ffmpeg-whisper-postprod/  # субтитры, монтаж, экспорт
├── examples/
│   └── threejs-orbit.html  # минимальная 3D-сцена на Three.js
├── scripts/
│   └── setup.sh            # проверка окружения и установка
└── package.json            # стартовые JS-зависимости
```

### Skills студии

| Skill | Когда использовать |
| --- | --- |
| [studio-orchestrator](skills/studio-orchestrator/SKILL.md) | Любая новая задача: выбрать стек, проверить окружение, спланировать шаги |
| [threejs-3d](skills/threejs-3d/SKILL.md) | 3D-сцены, камера, свет, материалы, рендер 3D в видео |
| [motion-gsap](skills/motion-gsap/SKILL.md) | Анимация интерфейсов, титры, переходы на GSAP и Motion |
| [hyperframes-video](skills/hyperframes-video/SKILL.md) | Ролики на HTML, эффекты под музыку, видео из сайта |
| [remotion-video](skills/remotion-video/SKILL.md) | Ролики на React, шаблонные и серийные видео, 3D в Remotion |
| [ffmpeg-whisper-postprod](skills/ffmpeg-whisper-postprod/SKILL.md) | Субтитры, склейка, звук, форматы 16:9, 9:16, 1:1, экспорт |

`bash scripts/setup.sh --install-skills` копирует эти skills в `.agents/skills/` (Codex) и `.claude/skills/` (Claude Code).

---

## Примеры задач для агента

- «Сделай 15-секундный промо-ролик 9:16 для X: 3D-объект в центре, титры, музыка, субтитры».
- «Преврати эту запись экрана в ролик с зумом на важные места и субтитрами».
- «Сделай looping-анимацию 3D-сцены для поста, экспорт MP4 и GIF».
- «Собери объясняющее видео с графиками и закадровым голосом».

---

## Лицензии

Инструменты принадлежат их авторам и распространяются под своими лицензиями (указаны в [catalog.json](catalog.json)). Материалы этого репозитория - MIT.
