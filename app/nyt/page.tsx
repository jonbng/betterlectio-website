import type { Metadata } from "next"
import Link from "next/link"

import {
  Check,
  Monitor,
  Smartphone,
  Sparkles,
} from "@/components/site/icons"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import {
  siteButton,
  siteContainerClass,
  siteEyebrow,
  siteMainClass,
} from "@/components/site/styles"
import {
  publishedChangelog,
  type ChangelogPlatform,
} from "@/lib/changelog"
import { cn } from "@/lib/utils"

const DESCRIPTION =
  "Hvad der er nyt i BetterLectio: rettelser og nye funktioner i browser-udvidelsen og appsene til iOS og Android."

export const metadata: Metadata = {
  title: "Nyt",
  description: DESCRIPTION,
  alternates: { canonical: "/nyt" },
  openGraph: {
    title: "Nyt i BetterLectio",
    description: DESCRIPTION,
    url: "/nyt",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyt i BetterLectio",
    description: DESCRIPTION,
    images: ["/twitter-image"],
  },
}

const PLATFORM_ICON: Record<ChangelogPlatform, typeof Monitor> = {
  extension: Monitor,
  android: Smartphone,
  ios: Smartphone,
}

const dateFormatter = new Intl.DateTimeFormat("da-DK", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Copenhagen",
})

export default function ChangelogPage() {
  const entries = publishedChangelog()

  return (
    <div className="site">
      <SiteNav />

      <main className={cn(siteMainClass, siteContainerClass, "pt-6 pb-24")}>
        <section className="mx-auto max-w-[720px] py-12 text-center min-[720px]:py-16">
          <span className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-grey text-ink [&_svg]:size-8">
            <Sparkles />
          </span>
          <span className={siteEyebrow()}>Nyt</span>
          <h1 className="mt-4 mb-5 text-[clamp(36px,5vw,60px)] leading-[1.02] font-extrabold tracking-[-0.045em]">
            Det har vi lavet.
          </h1>
          <p className="mx-auto max-w-[54ch] text-[clamp(17px,2vw,20px)] leading-[1.5] font-medium text-ink-muted">
            Rettelser og nye funktioner, platform for platform. Det meste
            kommer direkte fra jeres feedback.
          </p>
        </section>

        <div className="mx-auto flex max-w-[880px] flex-col gap-16">
          {entries.map((entry) => (
            <article key={entry.id} id={entry.id} className="scroll-mt-28">
              <header className="mb-8">
                <time
                  dateTime={entry.date}
                  className={siteEyebrow("muted", "mb-2 block")}
                >
                  {dateFormatter.format(new Date(`${entry.date}T12:00:00Z`))}
                </time>
                <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-[-0.035em]">
                  {entry.title}
                </h2>
                <p className="mt-3 max-w-[62ch] text-[17px] leading-[1.55] text-ink-muted">
                  {entry.intro}
                </p>
              </header>

              <div className="flex flex-col gap-5">
                {entry.sections.map((section) => {
                  const Icon = PLATFORM_ICON[section.platform]
                  return (
                    <section
                      key={section.platform}
                      className="rounded-[28px] bg-grey p-7 min-[720px]:p-9"
                    >
                      <h3 className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[22px] font-extrabold tracking-[-0.02em]">
                        <span className="inline-flex items-center gap-2 [&_svg]:size-5">
                          <Icon />
                          {section.label}
                        </span>
                        <span className="rounded-full border border-line bg-white px-3 py-0.5 font-mono text-xs font-medium tracking-normal text-ink-muted tabular-nums">
                          {section.version}
                        </span>
                      </h3>

                      <div className="grid gap-8 min-[720px]:grid-cols-2">
                        {section.groups.map((group) => (
                          <div key={group.title}>
                            <h4 className={siteEyebrow("muted", "mb-3 block")}>
                              {group.title}
                            </h4>
                            <ul className="flex list-none flex-col gap-2.5">
                              {group.items.map((item) => (
                                <li
                                  key={item.text}
                                  className="flex gap-2.5 text-[15px] leading-[1.5]"
                                >
                                  <Check className="mt-[3px] size-4 shrink-0 text-ink-muted" />
                                  <span>{item.text}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                })}
              </div>
            </article>
          ))}
        </div>

        <section className="mx-auto mt-20 max-w-[560px] text-center">
          <p className="text-[17px] leading-[1.5] text-ink-muted">
            Mangler du noget, eller driller noget? Skriv til os, så kommer det
            måske med i næste opdatering.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3.5">
            <Link href="/download" className={siteButton("primary")}>
              Hent BetterLectio
            </Link>
            <Link href="/roadmap" className={siteButton("secondary")}>
              Se roadmap
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
