/**
 * =====================================================================
 * JAMO SPEAKER ASSISTANT v3.0 — INBUILT CONFIGURATION
 * =====================================================================
 * Edit this file ONCE in your GitHub repository.
 * Works permanently across all phones/iPads even after clearing cache!
 *
 * SECURITY RULE:
 * Never paste secret Gemini / ElevenLabs / Fish Audio API keys here.
 * Paste those keys inside your free Cloudflare Worker -> Settings ->
 * Variables and Secrets. Only paste your Worker URL below.
 */

window.JAMO_CONFIG = {
  // 1. Your Cloudflare Worker URL (holds Gemini + Cloned Voice API keys securely)
  // Example: "https://jamo-api.adithrnk.workers.dev"
  WORKER_URL: "",

  // 2. Owner & Assistant Identity (Inbuilt defaults)
  SPEAKER_NAME: "Adith",
  JAMO_NAME: "Jamo",
  DEFAULT_MOOD: "romantic", // "romantic" | "caring" | "playful" | "calm" | "normal"
  DEFAULT_LANG: "ml-IN",    // "ml-IN" | "en-IN" | "en-US"

  // 3. Inbuilt Audio Files inside your GitHub repo's /assets/ folder
  // (Or paste direct Firebase Storage / Cloudflare R2 public URLs)
  // Upload your girlfriend's voice clip as:   assets/jamo-voice.mp3
  // Upload your own voiceprint clip as:       assets/my-voiceprint.mp3
  INBUILT_JAMO_VOICE_URL: "./assets/jamo-voice.mp3",
  INBUILT_MY_VOICEPRINT_URL: "./assets/my-voiceprint.mp3",

  // 4. Optional PIN Lock (recommended for public GitHub Pages repos)
  // Set REQUIRE_PIN: true here AND set APP_PIN in Cloudflare Worker Secrets
  // so strangers cannot use your API quota.
  REQUIRE_PIN: false,

  // 5. Optional Firebase Config (only if you want cloud sync later — safe to leave empty)
  FIREBASE: null
};
