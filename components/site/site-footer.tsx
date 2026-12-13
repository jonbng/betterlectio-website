import Link from "next/link"

import { Instagram, TikTok } from "@/components/site/icons"
import { SiteLogoMark } from "@/components/site/site-logo"
import { siteContainerClass } from "@/components/site/styles"
import { SOCIAL_LINKS } from "@/lib/social-links"

const GITHUB_URL = "https://github.com/jonbng/betterlectio"

type FooterLink = { href: string; label: string; external?: boolean }

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Produkt",
    links: [
      { href: "/download", label: "Download" },
      { href: "/nyt", label: "Nyt i BetterLectio" },
      { href: "/roadmap", label: "Roadmap" },
      { href: "/betterlectio-vs-lectio-plus", label: "BetterLectio vs. Lectio+" },
      { href: "/skoler", label: "Skoler" },
    ],
  },
  {
    title: "Om",
    links: [
      { href: "/presse", label: "Presse" },
      { href: "/stats", label: "Statistik" },
      { href: GITHUB_URL, label: "GitHub", external: true },
    ],
  },
  {
    title: "Hjælp",
    links: [
      { href: "/feedback", label: "Feedback" },
      { href: "/privatliv", label: "Privatliv" },
      { href: "/uninstall", label: "Afinstallér" },
    ],
  },
]

const LINK_CLASS = "text-[15px] text-ink-muted no-underline transition-colors duration-150 hover:text-ink"
const SOCIAL_CLASS =
  "inline-flex size-10 items-center justify-center rounded-[10px] text-ink-muted shadow-[inset_0_0_0_1px_var(--line)] transition-colors duration-150 hover:bg-grey hover:text-ink focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-brand"

export function SiteFooter() {
  return (
    <footer className="shrink-0 pt-[72px] pb-12">
      <div className={siteContainerClass}>
        <div className="grid grid-cols-2 gap-8 min-[1021px]:grid-cols-[minmax(0,4fr)_repeat(3,minmax(0,2fr))] min-[1021px]:gap-10">
          <div className="col-span-2 min-[1021px]:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-[-0.025em] text-ink no-underline"
            >
              <SiteLogoMark size={30} className="block shrink-0 rounded-[8px]" />
              BetterLectio
            </Link>
            <p className="mt-3.5 max-w-[34ch] text-[14.5px] text-ink-subtle">
              Et gratis, uafhængigt Lectio, bygget af elever.
            </p>
            <div className="mt-5 flex gap-2" aria-label="Sociale medier">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram" className={SOCIAL_CLASS}>
                <Instagram className="size-[18px]" />
              </a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noreferrer noopener" aria-label="TikTok" className={SOCIAL_CLASS}>
                <TikTok className="size-[18px]" />
              </a>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h5 className="mt-1.5 mb-3.5 text-sm font-semibold">{col.title}</h5>
              <ul className="grid list-none gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noreferrer noopener" className={LINK_CLASS}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className={LINK_CLASS}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-5 border-t border-line pt-6 text-[13.5px] text-ink-subtle">
          <span>© {new Date().getFullYear()} BetterLectio</span>
          <span>BetterLectio er uafhængigt og ikke tilknyttet, godkendt af eller drevet af MaCom A/S.</span>
        </div>
      </div>
    </footer>
  )
}
