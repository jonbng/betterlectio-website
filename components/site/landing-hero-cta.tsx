"use client"

import Link from "next/link"

import { ArrowRight } from "@/components/site/icons"
import { siteButton } from "@/components/site/styles"
import { installFor } from "@/lib/platform"
import { captureDownloadClicked } from "@/lib/posthog"
import { usePlatform } from "@/lib/use-platform"

/**
 * Hero buttons. The primary button is the smart install for the visitor's
 * device (Chrome → Web Store, iPhone → App Store, …), falling back to
 * /download before the platform is known.
 */
export function LandingHeroCta() {
  const detected = usePlatform()
  const target = detected ? installFor(detected).primary : null
  const label = target && detected !== "unknown" ? target.label : "Hent gratis"
  const onClick = () =>
    captureDownloadClicked(target?.platform ?? "browser", {
      source: "hero_primary",
      cta: label,
    })

  const primaryClass = siteButton("primary", "max-[640px]:flex-1")
  const content = (
    <>
      {label}
      <ArrowRight />
    </>
  )

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {target?.external ? (
        <a href={target.href} target="_blank" rel="noreferrer" className={primaryClass} onClick={onClick}>
          {content}
        </a>
      ) : (
        <Link href={target?.href ?? "/download"} className={primaryClass} onClick={onClick}>
          {content}
        </Link>
      )}
      <a href="#sammenlign" className={siteButton("secondary", "max-[640px]:flex-1")}>
        Se forskellen
      </a>
    </div>
  )
}
