import { cn } from "@/lib/utils"

/**
 * Shared Tailwind class helpers for the marketing site's reused primitives.
 * Tokens (ink, ink-muted, ink-subtle, grey, grey-2, line, brand, …) live on the
 * `.site` root in globals.css. 2026 redesign: solid colours only, no gradients.
 */

/** The shared max-width page gutter. */
export const siteContainerClass =
  "relative mx-auto w-full max-w-[1200px] px-5 min-[640px]:px-8"

/** The `<main>` wrapper: sits above any page decoration, grows. */
export const siteMainClass = "relative z-[1] flex-[1_0_auto]"

/** Vertical rhythm for text/content pages. */
export const sitePageClass = "pt-10 pb-[110px]"

export type SiteButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "light"
  | "outline-light"

const BUTTON_BASE =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-[22px] text-base font-semibold tracking-[-0.01em] whitespace-nowrap no-underline transition-[background-color,box-shadow,transform] duration-150 active:translate-y-px [&_svg]:size-[18px] [&_svg]:shrink-0 focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-brand motion-reduce:transition-none"

const BUTTON_VARIANTS: Record<SiteButtonVariant, string> = {
  primary:
    "bg-ink text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_2px_rgba(15,17,21,0.2)] hover:bg-[#262a31]",
  secondary:
    "bg-white text-ink shadow-[inset_0_0_0_1px_var(--line),0_1px_2px_rgba(15,17,21,0.05)] hover:bg-grey",
  /** On dark surfaces. */
  ghost:
    "bg-white/[0.12] text-white hover:bg-white/[0.2] focus-visible:outline-white",
  /** White button on a brand-blue surface. */
  light:
    "bg-white text-ink shadow-[0_1px_2px_rgba(0,0,0,0.15)] hover:bg-[#eef2fb] focus-visible:outline-white",
  /** Outlined button on a brand-blue surface. */
  "outline-light":
    "bg-white/[0.12] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.3)] hover:bg-white/[0.2] focus-visible:outline-white",
}

export function siteButton(
  variant: SiteButtonVariant = "primary",
  className?: string,
) {
  return cn(BUTTON_BASE, BUTTON_VARIANTS[variant], className)
}

/** Compact button size (nav). Combine with `siteButton()`. */
export const siteButtonSmall = "min-h-10 rounded-[10px] px-4 text-[15px]"

export type SiteEyebrowTone = "muted" | "volt" | "ink" | "white"

const EYEBROW_BASE =
  "inline-block font-mono text-xs uppercase tracking-[0.02em]"

const EYEBROW_TONES: Record<SiteEyebrowTone, string> = {
  muted: "text-ink-muted",
  volt: "text-volt",
  ink: "text-ink",
  white: "text-white/85",
}

/** Mono, uppercase micro-label used on the content pages. */
export function siteEyebrow(tone: SiteEyebrowTone = "muted", className?: string) {
  return cn(EYEBROW_BASE, EYEBROW_TONES[tone], className)
}

/** Sentence-case blue section label used on the homepage. */
export function siteKicker(className?: string) {
  return cn("inline-block text-sm font-semibold tracking-[-0.005em] text-brand", className)
}

/** Section heading (h2) on the homepage. */
export const siteH2Class =
  "text-[clamp(34px,4.2vw,52px)] leading-[1.04] font-bold tracking-[-0.035em] text-balance"

/** Lead paragraph under a section heading. */
export const siteLeadClass =
  "mt-4 max-w-[52ch] text-[17px] leading-[1.5] text-pretty text-ink-muted min-[640px]:text-[19px]"
