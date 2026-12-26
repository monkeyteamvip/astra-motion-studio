/* Astra Motion Studio - showcase logic (no external dependencies) */
(function () {
  "use strict";

  var T = {
    cat_all: "All categories",
    copy: "Copy", copied: "Copied", copy_fail: "Copy failed",
    core: "CORE", bonus: "BONUS",
    site: "Website", repo: "Repository", builtin: "built into Codex, no install needed",
    found: "Showing", of: "of",
    also_title: "Also useful",
    load_error: "Could not load catalog.json."
  };

  var FLOW = [
    ["Brief", "Goal, format 16:9 / 9:16 / 1:1, duration, style, text and audio."],
    ["Stack", "studio-orchestrator picks the tools: HyperFrames, Remotion, Three.js and others."],
    ["Assets & scene", "ImageGen, Blender MCP, GSAP, Motion, 3D cameras and lighting."],
    ["Render & review", "Draft render, frame and audio check, fixes."],
    ["Post-production", "Whisper for subtitles, FFmpeg for editing, mixing and MP4 or GIF export."]
  ];

  var FILES = [
    ["README.md", "Full studio guide, tool tables and quick start."],
    ["AGENTS.md", "Studio rules for Codex and Claude Code."],
    ["CODEX_PROMPT.md", "Master prompt for Codex and Claude Code."],
    ["catalog.json", "Tool catalog in JSON."],
    ["skills/studio-orchestrator/SKILL.md", "Picking the stack for a task."],
    ["skills/threejs-3d/SKILL.md", "3D scenes and camera with Three.js."],
    ["skills/motion-gsap/SKILL.md", "Animation with GSAP and Motion."],
    ["skills/hyperframes-video/SKILL.md", "HTML video with HyperFrames."],
    ["skills/remotion-video/SKILL.md", "React video with Remotion."],
    ["skills/ffmpeg-whisper-postprod/SKILL.md", "Subtitles, editing and export."],
    ["examples/threejs-orbit.html", "Minimal 3D scene (after npm install)."],
    ["scripts/setup.sh", "Environment check and setup."]
  ];
  var REPO = "https://github.com/monkeyteamvip/astra-motion-studio/blob/main/";

  var PROMPT = [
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
  ].join("\n");

  var state = { tier: "all", cat: "all", q: "", data: null };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function t(k) { return T[k] || k; }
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
    $("#prompt-text").textContent = PROMPT;
    renderFlow();
    renderFiles();
  }

  function catName(id) {
    var c = (state.data.categories || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.name : id;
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
      html += '<button type="button" class="chip' + (state.cat === c.id ? " active" : "") + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + "</button>";
    });
    $("#cat-filter").innerHTML = html;
  }

  function matches(tool) {
    if (state.tier !== "all" && tool.tier !== state.tier) return false;
    if (state.cat !== "all" && tool.category !== state.cat) return false;
    if (!state.q) return true;
    var hay = [tool.name, tool.description, tool.install, (tool.install_alt || []).join(" "), (tool.tags || []).join(" "), catName(tool.category), tool.note].join(" ").toLowerCase();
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
      var desc = tool.description;
      var note = tool.note;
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
      return '<div class="also-item"><b><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.name) + '</a></b><p>' + esc(x.why) + "</p><code>" + esc(x.install) + "</code></div>";
    }).join("") + "</div>";
  }

  function renderFlow() {
    $("#flow").innerHTML = FLOW.map(function (s) { return "<li><b>" + esc(s[0]) + "</b><span>" + esc(s[1]) + "</span></li>"; }).join("");
  }

  function renderFiles() {
    $("#files").innerHTML = FILES.map(function (f) {
      return '<div class="file"><a href="' + REPO + f[0] + '" target="_blank" rel="noopener">' + esc(f[0]) + "</a><p>" + esc(f[1]) + "</p></div>";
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
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy], [data-copy-target], #copy-prompt, #copy-prompt-hero");
    if (!b) return;
    var text;
    if (b.hasAttribute("data-copy")) text = b.getAttribute("data-copy");
    else if (b.hasAttribute("data-copy-target")) text = $("#" + b.getAttribute("data-copy-target")).textContent;
    else text = PROMPT;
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
