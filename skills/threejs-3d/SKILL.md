---
name: threejs-3d
description: Build 3D scenes, lighting, materials and camera motion with Three.js (or React Three Fiber) and render them to video frames deterministically.
---

# Three.js 3D

## Setup

```bash
npm install three
# React / Remotion projects:
npm install three @react-three/fiber @react-three/drei @remotion/three
```

Docs: https://threejs.org/docs/ and https://threejs.org/manual/

## Scene checklist

- Renderer: `new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })`. `preserveDrawingBuffer` matters for screenshots and frame capture.
- Color: set `renderer.outputColorSpace = THREE.SRGBColorSpace` and tone mapping (`THREE.ACESFilmicToneMapping`) for filmic looks.
- Camera: pick FOV on purpose (35-50 for product shots), keep the subject framed for the target aspect ratio.
- Light: key + fill + rim, or an environment map (`RoomEnvironment` / HDRI) for glass and metal.
- Materials: `MeshStandardMaterial` or `MeshPhysicalMaterial` (transmission for glass).
- Shadows: enable `renderer.shadowMap.enabled` only when needed; it costs performance.

## Deterministic animation for video

Drive motion from time, not from frame count or wall clock:

```js
function renderAt(t) {            // t in seconds
  mesh.rotation.y = t * 0.8;
  camera.position.x = Math.sin(t * 0.3) * 4;
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}
```

- In Remotion use `useCurrentFrame()` and `fps` to compute `t`.
- For HTML capture, expose `window.renderAt = renderAt` and step `t = frame / fps` from Playwright, then encode frames with FFmpeg.
- HyperFrames controls GSAP timelines; animate Three.js properties from the same timeline so frames stay deterministic.

## Camera moves

- Orbit: position on a circle around the target.
- Dolly in/out: change distance, keep lookAt.
- Crane: change height and pitch.
- Ease camera moves (GSAP `power2.inOut` or smoothstep), never linear starts and stops.

## Minimal example

See `examples/threejs-orbit.html` in this repo.

## Review

Extract frames and check: aliasing, flicker, clipped objects, wrong aspect ratio, dark materials, camera jumps.
