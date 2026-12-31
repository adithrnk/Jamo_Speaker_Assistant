# Jamo v5.1 — One-Shot Single-Voice Edition (GitHub Root Ready)

## Flat GitHub Root Structure (Zero `assets/` Folder)
Upload these 4 files directly to your public GitHub repository root:
- `index.html` — Complete PWA with **One-Shot Biometric Enrollment** (1 recording or 1 audio file -> auto-sliced internally into 3 biometric windows), **Single MP3 Jamo Voice Reference** (`./jamo-voice.mp3` or iPad upload), Method 1 Browser ONNX Neural Voiceprint, Kiosk Lock Shield, Autopilot Taste DJ, and Relationship Partner Brain.
- `manifest.json` — Embedded SVG icon manifest.
- `sw.js` — Service Worker (`jamo-v5.1-core`).
- `README.md` — Setup guide.

## One-Shot Setup
1. **Aadi's Biometric (1 Capture Only):**
   - Open **Settings -> ഒറ്റവട്ടം ബയോമെട്രിക് വോയ്‌സ്‌പ്രിന്റ്**.
   - Tap **ഒറ്റവട്ടം റെക്കോർഡ് (6s)** once (or tap **ഒറ്റ ഫയൽ അപ്‌ലോഡ്** to load your single audio clip).
   - Jamo automatically slices that single clip internally into 3 active-speech biometric windows and saves it privately in your browser `localStorage`.
2. **Jamo's Voice (1 Single MP3 Only):**
   - **Important technical fact:** Static GitHub Pages HTML/JS alone cannot synthesize arbitrary new Malayalam sentences directly from an MP3 inside an iOS browser.
   - To make Jamo speak everything dynamically in that exact MP3 voice (Zero Docker):
     - **Fastest (1–2s):** Upload that single MP3 once to `fish.audio`, copy the `Reference ID` + API Key into **Settings -> Fish Audio API**.
     - **100% Free Malayalam Cloning (6–15s):** Connect a free Hugging Face **Gradio** Space (IndicF5 — no Docker required) in **Settings -> Custom Clone Endpoint** and load your single MP3 in Jamo Settings (or upload as `./jamo-voice.mp3`).
   - Until a clone API is linked, Jamo speaks instantly using iOS Enhanced Malayalam TTS without errors.
