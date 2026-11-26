# BG Changer — Tools-X Bangla

Motion-graphics promo for three background-removal / background-change tools:
**remove.bg**, **Photoroom**, **Picsart AI**.

- Resolution: 1920×1080 · 30 fps · 16:9
- Duration: 46.6 s (1398 frames), driven by `BG.srt`
- Voiceover: `public/voiceover.mp3` (baked into the render)
- Art direction: "Warm Editorial Studio" — cream paper, ink, coral / teal / gold
- Sound: synthetic-free, soft SFX only (`public/sfx`)
- Fonts: Hind Siliguri (Bengali) + Space Grotesk (Latin), bundled offline

## Run

```bash
npm install
npx remotion studio
```

## Render

```bash
npx remotion render src/index.ts Main out/video.mp4
```

## Structure

```
src/
  index.ts            entry point
  Root.tsx            composition registration (Main)
  Main.tsx            scene timeline, voiceover, SFX
  theme.ts            colors, fonts, easing, springs, SRT timing map
  components/         Atmosphere, Typography, PhotoFrame, Landscapes,
                      UI, Transitions, Sfx, GlobalStyle
  scenes/             Scene01…Scene07
  utils/anim.ts       frame helpers, camera, springs
public/
  fonts/  sfx/  voiceover.mp3
```

## Timing map (SRT)

| Scene | In | Out | Content |
| --- | --- | --- | --- |
| 01 Hook | 0.00 | 2.21 | "তোমার ছবির ব্যাকগ্রাউন্ড পছন্দ না?" |
| 02 Promise | 2.21 | 4.79 | এক ক্লিকে দুবাই / প্যারিস |
| 03 remove.bg | 4.79 | 12.84 | upload → background gone, 1s |
| 04 Photoroom | 12.84 | 22.37 | remove + any background (দুবাই/অফিস/সাদা) |
| 05 Picsart AI | 22.37 | 32.27 | prompt "তাজমহল" → real backdrop |
| 06 Free | 32.27 | 40.19 | ২–৩/day free · Picsart ১০০% |
| 07 CTA | 40.19 | 46.33 | comment BG → follow Tools-X Bangla |
