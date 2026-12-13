"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { Close, Menu } from "@/components/site/icons"
import { SiteLogoMark } from "@/components/site/site-logo"
import { siteButton, siteButtonSmall, siteContainerClass } from "@/components/site/styles"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "/#funktioner", label: "Funktioner" },
  { href: "/download", label: "Platforme" },
  { href: "/nyt", label: "Nyt" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/privatliv", label: "Privatliv" },
]

export function SiteNav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href)

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/[0.86] backdrop-blur-md backdrop-saturate-150 transition-colors duration-200",
        scrolled || menuOpen ? "border-line" : "border-transparent",
      )}
    >
      <nav
        className={cn(siteContainerClass, "flex h-[60px] items-center gap-8 min-[640px]:h-[68px]")}
        aria-label="Primær"
      >
        <Link
          href="/"
          aria-label="BetterLectio: forside"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-[-0.025em] text-ink no-underline"
        >
          <SiteLogoMark size={30} className="block shrink-0 rounded-[8px]" />
          BetterLectio
        </Link>

        <div className="hidden items-center gap-7 text-[15px] font-medium text-ink-muted min-[1021px]:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "no-underline transition-colors duration-150 hover:text-ink",
                isActive(link.href) && "text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2.5">
          <Link
            href="/feedback"
            className={siteButton("secondary", cn(siteButtonSmall, "hidden min-[640px]:inline-flex"))}
          >
            Feedback
          </Link>
          <Link href="/download" className={siteButton("primary", siteButtonSmall)}>
            Hent gratis
          </Link>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            aria-label={menuOpen ? "Luk menu" : "Åbn menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-[10px] text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-grey focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-brand min-[1021px]:hidden"
          >
            {menuOpen ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div id="site-mobile-menu" className="border-t border-line bg-white min-[1021px]:hidden">
          <div className={cn(siteContainerClass, "grid gap-1 py-3")}>
            {[...NAV_LINKS, { href: "/feedback", label: "Feedback" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex min-h-11 items-center rounded-xl px-3 text-base font-semibold no-underline transition-colors",
                  isActive(link.href) ? "bg-grey text-ink" : "text-ink-muted hover:bg-grey hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
