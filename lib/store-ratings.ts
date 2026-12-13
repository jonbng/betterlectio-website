/**
 * Current public store ratings. Keep in sync with the store listings
 * (moved from the old homepage social-proof section).
 */
export const STORE_RATINGS = [
  { store: "App Store", score: "5,0" },
  { store: "Google Play", score: "5,0" },
  { store: "Chrome Web Store", score: "4,9" },
  { store: "Firefox Add-ons", score: "5,0" },
  { store: "Microsoft Edge", score: "5,0" },
] as const

/** The headline rating shown in the hero (Chrome Web Store, largest base). */
export const HEADLINE_RATING = "4,9"
