---
name: motion-gsap
description: Animate titles, UI and transitions with GSAP timelines and Motion, following motion design principles (timing, easing, choreography).
---

# Motion with GSAP and Motion

## Install

```bash
npm install gsap
npm install motion
npx skills add LottieFiles/motion-design-skill
```

## GSAP basics

```js
import gsap from "gsap";

const tl = gsap.timeline({ paused: true });
tl.from(".title .char", { yPercent: 120, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.04 })
  .from(".subtitle", { y: 24, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
  .to(".title", { scale: 1.04, duration: 1.2, ease: "sine.inOut" });

// Deterministic seek for rendering frame N:
tl.seek(frame / fps);
```

- Build one paused master timeline per scene and seek it by time. This makes renders reproducible.
- Use `stagger` for groups, `ease` to express weight: `power2.out` for entrances, `power2.in` for exits, `sine.inOut` for ambient loops.
- Plugins (ScrollTrigger, SplitText, MorphSVG, DrawSVG and others) are free and ship in the `gsap` package.

## Motion basics

```js
import { animate, stagger } from "motion";

animate(".card", { opacity: [0, 1], y: [20, 0] }, { duration: 0.5, delay: stagger(0.06), ease: "easeOut" });
```

Motion is a good fit for UI and React components (`motion/react`).

## Principles

- Timing: UI feedback 100-300 ms, entrances 300-600 ms, big scene transitions 600-1200 ms.
- Hierarchy: the most important element moves first or most.
- Anticipation and follow-through make motion feel alive; keep overshoot small for premium looks.
- Keep text on screen long enough to read: about 1 second per 3-4 words.
- Avoid animating layout properties when `transform` and `opacity` work.

## Review

Check easing at the start and end of moves, overlaps between elements, readability time and consistent rhythm across scenes.
