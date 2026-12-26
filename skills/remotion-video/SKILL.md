---
name: remotion-video
description: Create and render videos programmatically with Remotion (React) and the official Remotion Agent Skills, including captions and 3D via @remotion/three.
---

# Remotion Video

Docs: https://www.remotion.dev/docs/ and Agent Skills: https://www.remotion.dev/docs/ai/skills

## Setup

```bash
npx create-video@latest --skills     # new project with Remotion Agent Skills
# or add skills to an existing project:
npx remotion skills add
# or without Remotion installed:
npx skills add remotion-dev/skills
```

For Codex there is also the official `remotion` plugin in https://github.com/openai/plugins.

## Core ideas

- A video is a React component. `useCurrentFrame()` gives the current frame, `useVideoConfig()` gives `fps`, `width`, `height`, `durationInFrames`.
- `<Composition>` registers id, component, size, fps and duration.
- `interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" })` and `spring({ frame, fps })` animate values.
- `<Sequence from={...}>` places scenes on the timeline.
- Media: `<Video>`, `<Audio>`, `<Img>`, `staticFile()`.
- 3D: `@remotion/three` with React Three Fiber and Drei.

```tsx
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const Title: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.5], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(frame, [0, fps * 0.5], [40, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", background: "#05070d" }}>
      <h1 style={{ color: "white", opacity, transform: `translateY(${y}px)`, fontSize: 120 }}>{text}</h1>
    </AbsoluteFill>
  );
};
```

## Preview and render

```bash
npx remotion studio
npx remotion render Title out/title.mp4
npx remotion still Title out/title.png --frame=30
```

## License

Remotion uses its own license: free for individuals and small teams, larger companies need a company license. See the `remotion-license` skill.
