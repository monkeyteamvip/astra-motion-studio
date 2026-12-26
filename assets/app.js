/* Astra Motion Studio - showcase logic (no external dependencies) */
(function () {
  "use strict";

  var I18N = {
    ru: {
      nav_tools: "Инструменты", nav_flow: "Процесс", nav_prompt: "Промпт", nav_start: "Старт",
      lead: "Личная видеостудия на агенте: 13 основных и 8 бонусных инструментов для видео, анимации, 3D-графики и спецэффектов. Передайте каталог в Codex - агент сам подберёт, установит и настроит нужные инструменты под задачу.",
      cta_tools: "Смотреть инструменты", cta_prompt: "Скопировать мастер-промпт", cta_repo: "Открыть репозиторий",
      stat_core: "основных инструментов", stat_bonus: "бонусных инструментов", stat_skills: "skills студии", stat_links: "проверенных ссылок",
      tools_title: "Каталог инструментов", tools_sub: "Все ссылки и команды установки проверены. Нажмите «Копировать», чтобы забрать команду.",
      search_ph: "Поиск: three, субтитры, audio...",
      tier_all: "Все", tier_core: "Основные · 13", tier_bonus: "Бонус · 8",
      cat_all: "Все категории",
      empty: "Ничего не найдено. Попробуйте другой запрос.",
      copy: "Копировать", copied: "Скопировано", copy_fail: "Не удалось скопировать",
      core: "ОСНОВНОЙ", bonus: "БОНУС",
      site: "Сайт", repo: "Репозиторий", builtin: "встроен в Codex, ставить не нужно",
      found: "Показано", of: "из",
      also_title: "Ещё пригодится",
      flow_title: "Как работает студия", flow_sub: "От идеи до готового MP4 - агент проходит весь путь и сам проверяет результат по кадрам.",
      prompt_title: "Мастер-промпт для Codex", prompt_sub: "Откройте репозиторий в Codex CLI или Claude Code, вставьте промпт и допишите свою задачу.",
      start_title: "Быстрый старт", start_sub: "Нужны Node.js 22.19+, FFmpeg, Python 3.9+ и Codex CLI.",
      footer: "Основа - подборка «Astra Motion Studio» из Telegram-канала «КиберТопор». Инструменты принадлежат их авторам.",
      load_error: "Не удалось загрузить catalog.json."
    },
    en: {
      nav_tools: "Tools", nav_flow: "Workflow", nav_prompt: "Prompt", nav_start: "Start",
      lead: "A personal video studio run by an agent: 13 core and 8 bonus tools for video, animation, 3D graphics and visual effects. Hand the catalog to Codex and the agent picks, installs and configures the right tools for the task.",
      cta_tools: "Browse tools", cta_prompt: "Copy master prompt", cta_repo: "Open repository",
      stat_core: "core tools", stat_bonus: "bonus tools", stat_skills: "studio skills", stat_links: "verified links",
      tools_title: "Tool catalog", tools_sub: "Every link and install command is verified. Press Copy to grab a command.",
      search_ph: "Search: three, subtitles, audio...",
      tier_all: "All", tier_core: "Core · 13", tier_bonus: "Bonus · 8",
      cat_all: "All categories",
      empty: "Nothing found. Try another query.",
      copy: "Copy", copied: "Copied", copy_fail: "Copy failed",
      core: "CORE", bonus: "BONUS",
      site: "Website", repo: "Repository", builtin: "built into Codex, no install needed",
      found: "Showing", of: "of",
      also_title: "Also useful",
      flow_title: "How the studio works", flow_sub: "From idea to final MP4 - the agent walks the whole path and checks the result frame by frame.",
      prompt_title: "Master prompt for Codex", prompt_sub: "Open the repository in Codex CLI or Claude Code, paste the prompt and add your task.",
      start_title: "Quick start", start_sub: "You need Node.js 22.19+, FFmpeg, Python 3.9+ and Codex CLI.",
      footer: "Based on the \u00abAstra Motion Studio\u00bb list from the \u00abКиберТопор\u00bb Telegram channel. Tools belong to their authors.",
      load_error: "Could not load catalog.json."
    }
  };

  var FLOW = {
    ru: [
      ["Бриф", "Цель, формат 16:9 / 9:16 / 1:1, длительность, стиль, текст и звук."],
      ["Выбор стека", "studio-orchestrator выбирает инструменты: HyperFrames, Remotion, Three.js и другие."],
      ["Ассеты и сцена", "ImageGen, Blender MCP, GSAP, Motion, 3D-камеры и свет."],
      ["Рендер и проверка", "Черновик, проверка кадров и звука, исправления."],
      ["Постпродакшн", "Whisper - субтитры, FFmpeg - монтаж, сведение и экспорт MP4 или GIF."]
    ],
    en: [
      ["Brief", "Goal, format 16:9 / 9:16 / 1:1, duration, style, text and audio."],
      ["Stack", "studio-orchestrator picks the tools: HyperFrames, Remotion, Three.js and others."],
      ["Assets & scene", "ImageGen, Blender MCP, GSAP, Motion, 3D cameras and lighting."],
      ["Render & review", "Draft render, frame and audio check, fixes."],
      ["Post-production", "Whisper for subtitles, FFmpeg for editing, mixing and MP4 or GIF export."]
    ]
  };

  var FILES = [
    ["README.md", { ru: "Полное описание студии, таблицы инструментов и быстрый старт.", en: "Full studio guide, tool tables and quick start." }],
    ["AGENTS.md", { ru: "Правила студии для Codex и Claude Code.", en: "Studio rules for Codex and Claude Code." }],
    ["CODEX_PROMPT.md", { ru: "Мастер-промпт на русском и английском.", en: "Master prompt in Russian and English." }],
    ["catalog.json", { ru: "Каталог инструментов в JSON.", en: "Tool catalog in JSON." }],
    ["skills/studio-orchestrator/SKILL.md", { ru: "Выбор стека под задачу.", en: "Picking the stack for a task." }],
    ["skills/threejs-3d/SKILL.md", { ru: "3D-сцены и камера на Three.js.", en: "3D scenes and camera with Three.js." }],
    ["skills/motion-gsap/SKILL.md", { ru: "Анимация на GSAP и Motion.", en: "Animation with GSAP and Motion." }],
    ["skills/hyperframes-video/SKILL.md", { ru: "Видео на HTML в HyperFrames.", en: "HTML video with HyperFrames." }],
    ["skills/remotion-video/SKILL.md", { ru: "Видео на React в Remotion.", en: "React video with Remotion." }],
    ["skills/ffmpeg-whisper-postprod/SKILL.md", { ru: "Субтитры, монтаж и экспорт.", en: "Subtitles, editing and export." }],
    ["examples/threejs-orbit.html", { ru: "Минимальная 3D-сцена (после npm install).", en: "Minimal 3D scene (after npm install)." }],
    ["scripts/setup.sh", { ru: "Проверка окружения и установка.", en: "Environment check and setup." }]
  ];
  var REPO = "https://github.com/monkeyteamvip/astra-motion-studio/blob/main/";

  var PROMPTS = {
    ru: [
      "Ты - motion-студия Astra Motion Studio. Прочитай AGENTS.md, catalog.json и skills/studio-orchestrator/SKILL.md.",
      "",
      "Сделай так:",
      "1. Запусти bash scripts/setup.sh --check и посмотри, что уже установлено.",
      "2. По моей задаче выбери подходящие инструменты из каталога: 13 основных (Codex CLI, Codex Plugins, ImageGen, Three.js, Game Studio, Motion Design Skill, GSAP, Motion, HyperFrames, Remotion for Codex, Remotion, Whisper, FFmpeg) и 8 бонусных (React Three Fiber + Drei, Blender MCP, Theatre.js, dotLottie, Playwright, Demucs, Kokoro TTS, Manim).",
      "3. Поставь только то, чего не хватает, командами из catalog.json. Ничего не публикуй и не отправляй.",
      "4. Напиши короткую раскадровку с таймингами и покажи её мне, если задача творческая и допускает варианты.",
      "5. Собери сцену, отрендери черновик, проверь кадры и звук, исправь ошибки и отрендери финал в out/.",
      "6. В конце дай пути к файлам, длительность, разрешение и список использованных инструментов.",
      "",
      "Моя задача:",
      "[ОПИШИ ЗДЕСЬ РОЛИК: что показать, формат 16:9 / 9:16 / 1:1, длительность, стиль, текст, музыка или голос]"
    ].join("\n"),
    en: [
      "You are the Astra Motion Studio motion team. Read AGENTS.md, catalog.json and skills/studio-orchestrator/SKILL.md.",
      "",
      "Do this:",
      "1. Run bash scripts/setup.sh --check and see what is already installed.",
      "2. For my task, pick the right tools from the catalog: 13 core (Codex CLI, Codex Plugins, ImageGen, Three.js, Game Studio, Motion Design Skill, GSAP, Motion, HyperFrames, Remotion for Codex, Remotion, Whisper, FFmpeg) and 8 bonus (React Three Fiber + Drei, Blender MCP, Theatre.js, dotLottie, Playwright, Demucs, Kokoro TTS, Manim).",
      "3. Install only what is missing, using the commands in catalog.json. Do not publish or send anything.",
      "4. Write a short storyboard with timings and show it to me if the task is creative and open to options.",
      "5. Build the scene, render a draft, check frames and audio, fix issues and render the final to out/.",
      "6. At the end, give file paths, duration, resolution and the list of tools used.",
      "",
      "My task:",
      "[DESCRIBE THE VIDEO HERE: what to show, format 16:9 / 9:16 / 1:1, duration, style, text, music or voice]"
    ].join("\n")
  };

  var state = { lang: "ru", tier: "all", cat: "all", q: "", plang: "ru", data: null };
  try { var saved = localStorage.getItem("ams-lang"); if (saved === "en" || saved === "ru") state.lang = saved; } catch (e) {}
  state.plang = state.lang;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function t(k) { return I18N[state.lang][k] || k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1600);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  function flash(btn) {
    var old = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", old);
    btn.textContent = t("copied");
    setTimeout(function () { btn.textContent = t("copy"); btn.removeAttribute("data-label"); }, 1400);
  }

  function applyStatic() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-placeholder]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
    $$(".lang button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === state.lang); });
    $$("#prompt-lang button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-plang") === state.plang); });
    $("#prompt-text").textContent = PROMPTS[state.plang];
    renderFlow();
    renderFiles();
  }

  function catName(id) {
    var c = (state.data.categories || []).filter(function (x) { return x.id === id; })[0];
    return c ? c[state.lang] : id;
  }

  function renderChips() {
    var cats = state.data.categories.filter(function (c) {
      if (state.tier === "core") return c.id.indexOf("bonus") !== 0;
      if (state.tier === "bonus") return c.id.indexOf("bonus") === 0;
      return true;
    });
    if (state.cat !== "all" && !cats.some(function (c) { return c.id === state.cat; })) state.cat = "all";
    var html = '<button type="button" class="chip' + (state.cat === "all" ? " active" : "") + '" data-cat="all">' + esc(t("cat_all")) + "</button>";
    cats.forEach(function (c) {
      html += '<button type="button" class="chip' + (state.cat === c.id ? " active" : "") + '" data-cat="' + esc(c.id) + '">' + esc(c[state.lang]) + "</button>";
    });
    $("#cat-filter").innerHTML = html;
  }

  function matches(tool) {
    if (state.tier !== "all" && tool.tier !== state.tier) return false;
    if (state.cat !== "all" && tool.category !== state.cat) return false;
    if (!state.q) return true;
    var hay = [tool.name, tool.description_ru, tool.description_en, tool.install, (tool.install_alt || []).join(" "), (tool.tags || []).join(" "), catName(tool.category), tool.note_ru, tool.note_en].join(" ").toLowerCase();
    return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function installLabel(tool) {
    if (tool.install === "built-in") return t("builtin");
    return tool.install;
  }

  function renderCards() {
    var tools = state.data.tools;
    var list = tools.filter(matches);
    var html = list.map(function (tool) {
      var desc = state.lang === "ru" ? tool.description_ru : tool.description_en;
      var note = state.lang === "ru" ? tool.note_ru : tool.note_en;
      var links = [];
      if (tool.url) links.push('<a href="' + esc(tool.url) + '" target="_blank" rel="noopener">' + esc(t("site")) + " ↗</a>");
      if (tool.repo && tool.repo !== tool.url) links.push('<a href="' + esc(tool.repo) + '" target="_blank" rel="noopener">' + esc(t("repo")) + " ↗</a>");
      var alt = (tool.install_alt || []).map(function (a) { return "<code>" + esc(a) + "</code>"; }).join("");
      var copyBtn = tool.install === "built-in" ? "" : '<button type="button" data-copy="' + esc(tool.install) + '">' + esc(t("copy")) + "</button>";
      return '<article class="card ' + esc(tool.tier) + '">' +
        '<div class="card-top"><span class="num">' + (tool.n ? String(tool.n).padStart(2, "0") : "+") + "</span><h3>" + esc(tool.name) + '</h3><span class="badge ' + esc(tool.tier) + '">' + esc(t(tool.tier)) + "</span></div>" +
        '<div class="cat">' + esc(catName(tool.category)) + "</div>" +
        "<p>" + esc(desc) + "</p>" +
        (note ? '<p class="note">' + esc(note) + "</p>" : "") +
        '<div class="cmd"><code>' + esc(installLabel(tool)) + "</code>" + copyBtn + "</div>" +
        (alt ? '<div class="alt">' + alt + "</div>" : "") +
        '<div class="links">' + links.join("") + "</div>" +
        '<div class="tags">' + (tool.tags || []).map(function (x) { return "<span>#" + esc(x) + "</span>"; }).join("") + "</div>" +
        "</article>";
    }).join("");
    $("#cards").innerHTML = html;
    $("#empty").classList.toggle("hidden", list.length > 0);
    $("#result-count").textContent = t("found") + " " + list.length + " " + t("of") + " " + tools.length;
  }

  function renderAlso() {
    var items = state.data.also_useful || [];
    if (!items.length) { $("#also").innerHTML = ""; return; }
    $("#also").innerHTML = "<h3>" + esc(t("also_title")) + '</h3><div class="also-grid">' + items.map(function (x) {
      return '<div class="also-item"><b><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.name) + '</a></b><p>' + esc(state.lang === "ru" ? x.why_ru : x.why_en) + "</p><code>" + esc(x.install) + "</code></div>";
    }).join("") + "</div>";
  }

  function renderFlow() {
    $("#flow").innerHTML = FLOW[state.lang].map(function (s) { return "<li><b>" + esc(s[0]) + "</b><span>" + esc(s[1]) + "</span></li>"; }).join("");
  }

  function renderFiles() {
    $("#files").innerHTML = FILES.map(function (f) {
      return '<div class="file"><a href="' + REPO + f[0] + '" target="_blank" rel="noopener">' + esc(f[0]) + "</a><p>" + esc(f[1][state.lang]) + "</p></div>";
    }).join("");
  }

  function renderAll() {
    applyStatic();
    if (!state.data) return;
    renderChips();
    renderCards();
    renderAlso();
  }

  // events
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      state.lang = b.getAttribute("data-lang");
      state.plang = state.lang;
      try { localStorage.setItem("ams-lang", state.lang); } catch (e) {}
      renderAll();
    });
  });
  $$("#tier-filter button").forEach(function (b) {
    b.addEventListener("click", function () {
      state.tier = b.getAttribute("data-tier");
      $$("#tier-filter button").forEach(function (x) { x.classList.toggle("active", x === b); });
      renderChips(); renderCards();
    });
  });
  $("#cat-filter").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.getAttribute("data-cat");
    renderChips(); renderCards();
  });
  $("#search").addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); if (state.data) renderCards(); });
  $$("#prompt-lang button").forEach(function (b) {
    b.addEventListener("click", function () { state.plang = b.getAttribute("data-plang"); applyStatic(); });
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy], [data-copy-target], #copy-prompt, #copy-prompt-hero");
    if (!b) return;
    var text;
    if (b.hasAttribute("data-copy")) text = b.getAttribute("data-copy");
    else if (b.hasAttribute("data-copy-target")) text = $("#" + b.getAttribute("data-copy-target")).textContent;
    else text = PROMPTS[b.id === "copy-prompt-hero" ? state.lang : state.plang];
    copyText(text).then(function () { toast(t("copied")); if (b.hasAttribute("data-copy") || b.classList.contains("copy-mini")) flash(b); }, function () { toast(t("copy_fail")); });
  });

  // decorative waveform + timecode
  (function wave() {
    var w = $("#wave");
    if (!w) return;
    var n = 56, bars = [];
    for (var i = 0; i < n; i++) { var s = document.createElement("span"); w.appendChild(s); bars.push(s); }
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var start = performance.now();
    function frame(now) {
      var time = (now - start) / 1000;
      for (var i = 0; i < n; i++) {
        var v = 0.25 + 0.7 * Math.abs(Math.sin(i * 0.55 + time * 2.2) * Math.cos(i * 0.21 - time * 1.3));
        bars[i].style.height = Math.round(v * 100) + "%";
      }
      var sec = Math.floor(time % 12), fr = Math.floor((time * 30) % 30);
      $("#tl-time").textContent = "00:00:" + String(sec).padStart(2, "0") + ":" + String(fr).padStart(2, "0");
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  // particle background
  (function particles() {
    var c = $("#bg"), ctx = c.getContext("2d");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var pts = [], W, H;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(90, Math.floor(W * H / 18000));
      pts = [];
      for (var i = 0; i < count; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .4 });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var g = ctx.createRadialGradient(W * .75, H * .1, 0, W * .75, H * .1, Math.max(W, H) * .7);
      g.addColorStop(0, "rgba(88, 60, 180, .22)"); g.addColorStop(.5, "rgba(20, 120, 130, .08)"); g.addColorStop(1, "rgba(5, 7, 13, 0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(170, 190, 255, .55)"; ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 14000) {
            ctx.strokeStyle = "rgba(140, 160, 230, " + (0.12 * (1 - d / 14000)).toFixed(3) + ")";
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    window.addEventListener("resize", function () { resize(); if (reduce) draw(); });
    resize(); draw();
  })();

  applyStatic();
  fetch("catalog.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (data) {
      state.data = data;
      var urls = {};
      data.tools.forEach(function (x) { if (x.url) urls[x.url] = 1; if (x.repo) urls[x.repo] = 1; });
      (data.also_useful || []).forEach(function (x) { if (x.url) urls[x.url] = 1; });
      $("#stat-links").textContent = Object.keys(urls).length;
      renderAll();
    })
    .catch(function (err) {
      $("#cards").innerHTML = '<p class="empty">' + esc(t("load_error")) + ' <a href="catalog.json">catalog.json</a></p>';
      console.error(err);
    });
})();
