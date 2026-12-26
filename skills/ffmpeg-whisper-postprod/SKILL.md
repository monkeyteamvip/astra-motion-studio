---
name: ffmpeg-whisper-postprod
description: Post-production for studio videos - Whisper subtitles, FFmpeg cuts, concat, audio mix, format conversion, GIF export and frame extraction for review.
---

# FFmpeg + Whisper Post-Production

## Install

```bash
brew install ffmpeg            # macOS
sudo apt install ffmpeg        # Debian / Ubuntu
pip install -U openai-whisper  # needs FFmpeg
```

## Subtitles with Whisper

```bash
whisper input.mp4 --model small --language en --output_format srt --output_dir out/
whisper input.mp4 --model small --output_format vtt --output_dir out/
```

Burn subtitles into the video:

```bash
ffmpeg -i input.mp4 -vf "subtitles=out/input.srt:force_style='Fontsize=22,Outline=2,MarginV=60'" -c:a copy out/subtitled.mp4
```

Check the transcript: names, numbers and timing can be wrong.

## Common FFmpeg jobs

```bash
# Trim
ffmpeg -ss 00:00:02 -to 00:00:12 -i in.mp4 -c:v libx264 -pix_fmt yuv420p -c:a aac out/trim.mp4

# Vertical 9:16 from landscape (center crop)
ffmpeg -i in.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:a copy out/vertical.mp4

# Scale to 1080p
ffmpeg -i in.mp4 -vf "scale=1920:1080" -c:v libx264 -pix_fmt yuv420p -c:a aac out/1080p.mp4

# Replace or add music
ffmpeg -i video.mp4 -i music.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -shortest out/with-music.mp4

# Mix voice and music (music quieter)
ffmpeg -i voice.wav -i music.mp3 -filter_complex "[1:a]volume=0.25[m];[0:a][m]amix=inputs=2:duration=longest" out/mix.wav

# Concat clips (same codec and size), list.txt lines: file 'clip1.mp4'
ffmpeg -f concat -safe 0 -i list.txt -c copy out/joined.mp4

# Frames to MP4 (Playwright or Three.js capture)
ffmpeg -framerate 30 -i frames/frame_%05d.png -c:v libx264 -pix_fmt yuv420p -movflags +faststart out/render.mp4

# GIF preview
ffmpeg -i out/render.mp4 -vf "fps=15,scale=640:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" out/preview.gif

# Review frames: one frame per second
ffmpeg -i out/render.mp4 -vf fps=1 out/review_%03d.png

# Loudness normalization
ffmpeg -i in.mp4 -af loudnorm -c:v copy out/normalized.mp4
```

## Bonus audio

```bash
pip install -U demucs && demucs track.mp3          # stems: vocals, drums, bass, other
pip install "kokoro>=0.9.4" soundfile              # local TTS voiceover
```

## Delivery checklist

- Size and aspect ratio match the platform.
- `yuv420p` and `+faststart` for compatibility.
- Audio present, in sync, normalized.
- Subtitles readable and inside safe areas (keep away from UI overlays on vertical platforms).
