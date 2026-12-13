"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

import { AppQrDialog } from "@/components/site/app-qr-dialog"
import { BrowserFrame } from "@/components/site/device-frames"
import { Apple, ArrowRight, Smartphone } from "@/components/site/icons"
import { Reveal } from "@/components/site/reveal"
import { siteContainerClass, siteH2Class, siteKicker, siteLeadClass } from "@/components/site/styles"
import { DOWNLOAD_LINKS } from "@/lib/download-links"
import { deviceKind } from "@/lib/platform"
import { captureDownloadClicked } from "@/lib/posthog"
import { usePlatform } from "@/lib/use-platform"
import { cn } from "@/lib/utils"

const STORE_CLASS =
  "inline-flex min-h-[46px] items-center gap-2.5 rounded-[11px] bg-white pr-4 pl-3.5 text-[15px] font-semibold text-ink no-underline shadow-[0_0_0_1px_var(--line)] transition-[box-shadow,transform] duration-150 hover:-translate-y-px hover:shadow-[0_0_0_1px_#c9cdd4,0_6px_16px_-8px_rgba(15,17,21,0.25)] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none [&_svg]:size-5 [&_svg]:shrink-0"

function StoreLink({
  href,
  platform,
  pre,
  name,
  icon,
}: {
  href: string
  platform: string
  pre: string
  name: string
  icon: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={STORE_CLASS}
      onClick={() => captureDownloadClicked(platform, { source: "platforms" })}
    >
      {icon}
      <span className="leading-[1.15]">
        <small className="block text-[11.5px] leading-none font-medium text-ink-subtle">{pre}</small>
        {name}
      </span>
    </a>
  )
}

/* Brand marks, simplified, in their own colours. */
const PlayMark = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#34A853" d="M3.6 2.3L13.5 12l-9.9 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z" />
    <path fill="#FBBC04" d="M17 8.6L13.5 12l3.5 3.4 3.9-2.2c.8-.5.8-1.9 0-2.4z" />
    <path fill="#4285F4" d="M3.6 2.3c.3-.2.7-.2 1.1 0L17 8.6 13.5 12z" />
    <path fill="#EA4335" d="M13.5 12l3.5 3.4-12.3 6.3c-.4.2-.8.2-1.1 0z" />
  </svg>
)
const ChromeMark = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#EA4335" />
    <path fill="#FBBC04" d="M12 12l8.7-5A10 10 0 0112 22z" />
    <path fill="#34A853" d="M12 12L3.3 7A10 10 0 0012 22z" />
    <circle cx="12" cy="12" r="4.4" fill="#fff" />
    <circle cx="12" cy="12" r="3.4" fill="#4285F4" />
  </svg>
)
const FirefoxMark = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#FF7139" />
    <circle cx="12" cy="12" r="5" fill="#FFD567" />
  </svg>
)
const EdgeMark = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#0C8BD9" />
    <path fill="#5FD068" d="M5 15a8 8 0 0014 2c-4 1.5-8-.5-8-4 0-2 2-3.5 4-3.5 3 0 5 2 5 2A8 8 0 005 15z" />
  </svg>
)

export function Platforms() {
  const detected = usePlatform()
  const isDesktop = detected !== null && deviceKind(detected) === "desktop"
  const [qrOpen, setQrOpen] = useState(false)

  return (
    <section className="pt-[88px] min-[640px]:pt-[120px]" id="platforme">
      <div className={siteContainerClass}>
        <Reveal className="text-center">
          <span className={siteKicker()}>Platforme</span>
          <h2 className={cn(siteH2Class, "mt-2.5")}>På telefonen og i browseren.</h2>
          <p className={cn(siteLeadClass, "mx-auto")}>
            Gratis på iPhone, iPad og Android, og som udvidelse til Chrome, Firefox og Edge.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 min-[1021px]:grid-cols-2">
          <Reveal className="flex flex-col overflow-hidden rounded-[20px] bg-grey px-6 pt-7 min-[640px]:min-h-[520px] min-[640px]:px-10 min-[640px]:pt-10">
            <h3 className="text-[28px] font-bold tracking-[-0.025em]">Appen</h3>
            <p className="mt-2.5 max-w-[38ch] text-[16.5px] text-ink-muted">
              Åbn appen, og se med det samme, hvor du skal hen, hvad du har for, og hvad der er nyt.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <StoreLink href={DOWNLOAD_LINKS.ios} platform="ios" pre="Hent i" name="App Store" icon={<Apple />} />
              <StoreLink href={DOWNLOAD_LINKS.android} platform="android" pre="Hent i" name="Google Play" icon={PlayMark} />
              {isDesktop ? (
                <button
                  type="button"
                  className={cn(STORE_CLASS, "cursor-pointer")}
                  onClick={() => {
                    captureDownloadClicked("app", { source: "platforms_qr" })
                    setQrOpen(true)
                  }}
                >
                  <Smartphone />
                  <span className="leading-[1.15]">
                    <small className="block text-[11.5px] leading-none font-medium text-ink-subtle">Send til</small>
                    din telefon
                  </span>
                </button>
              ) : null}
            </div>
            <div className="mt-auto flex justify-center pt-10">
              <div className="w-[190px] rounded-t-[36px] bg-ink px-2 pt-2 shadow-[0_30px_60px_-24px_rgba(15,17,21,0.5)] min-[640px]:w-[230px]">
                <Image
                  src="/shots/v2/mobile-skema.png"
                  alt="BetterLectio-appen med dagens skema"
                  width={1280}
                  height={2856}
                  sizes="230px"
                  className="block aspect-[1280/1640] w-full rounded-t-[29px] object-cover object-top"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="flex flex-col overflow-hidden rounded-[20px] bg-grey px-6 pt-7 min-[640px]:min-h-[520px] min-[640px]:px-10 min-[640px]:pt-10">
            <h3 className="text-[28px] font-bold tracking-[-0.025em]">Browserudvidelsen</h3>
            <p className="mt-2.5 max-w-[38ch] text-[16.5px] text-ink-muted">
              Lægger sig oven på lectio.dk, så Lectio bliver pænere og hurtigere på computeren.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <StoreLink href={DOWNLOAD_LINKS.chrome} platform="chrome" pre="Tilføj til" name="Chrome" icon={ChromeMark} />
              <StoreLink href={DOWNLOAD_LINKS.firefox} platform="firefox" pre="Tilføj til" name="Firefox" icon={FirefoxMark} />
              <StoreLink href={DOWNLOAD_LINKS.edge} platform="edge" pre="Tilføj til" name="Edge" icon={EdgeMark} />
            </div>
            <div className="mt-auto pt-10">
              <BrowserFrame
                src="/shots/v2/skema.png"
                alt="BetterLectio i browseren: ugeskemaet"
                showUrl={false}
                sizes="(max-width: 1020px) 110vw, 640px"
                className="-mr-[28%] w-[118%] max-w-none rounded-tr-none rounded-b-none"
              />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-line px-6 py-6 min-[640px]:px-8 min-[640px]:py-7">
          <div>
            <b className="text-[19px] font-semibold tracking-[-0.015em]">Overvejer du Lectio+?</b>
            <p className="mt-1 text-base text-ink-muted">
              BetterLectio er et gratis alternativ, på mobilen og i din browser.
            </p>
          </div>
          <Link
            href="/betterlectio-vs-lectio-plus"
            className="group inline-flex items-center gap-1.5 font-semibold text-brand no-underline hover:text-brand-deep"
          >
            Se sammenligningen
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <p className="mt-6 text-center text-sm text-ink-subtle">
          <Link href="/download" className="font-semibold text-ink underline-offset-4 hover:underline">
            Se alle platforme og hjælp til installation
          </Link>
        </p>
      </div>

      {isDesktop ? (
        <AppQrDialog open={qrOpen} onClose={() => setQrOpen(false)} source="platforms_qr" />
      ) : null}
    </section>
  )
}
