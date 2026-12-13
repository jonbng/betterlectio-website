import Image from "next/image"
import Link from "next/link"

import { BeforeAfter } from "@/components/site/before-after"
import { Reveal } from "@/components/site/reveal"
import {
  siteButton,
  siteContainerClass,
  siteH2Class,
  siteKicker,
  siteLeadClass,
} from "@/components/site/styles"
import { cn } from "@/lib/utils"

const number = new Intl.NumberFormat("da-DK")
const GITHUB_URL = "https://github.com/jonbng/betterlectio"
/** Approved founder quote (same as /presse). */
const FOUNDER_QUOTE =
  "Jeg byggede BetterLectio, fordi jeg selv skulle bruge Lectio flere gange om dagen og blev ved med at fare vild i det."

/* ─────────────────────────── Før og efter ─────────────────────────── */

export function CompareSection() {
  return (
    <section className="pt-[88px] min-[640px]:pt-[120px]" id="sammenlign">
      <div className={siteContainerClass}>
        <Reveal className="text-center">
          <span className={siteKicker()}>Før og efter</span>
          <h2 className={cn(siteH2Class, "mt-2.5")}>Samme Lectio. Bare til at læse.</h2>
          <p className={cn(siteLeadClass, "mx-auto")}>
            BetterLectio viser de samme oplysninger som Lectio, med fulde fagnavne, tydelige
            ændringer og plads til at trække vejret.
          </p>
        </Reveal>
        <Reveal className="mt-12">
          <BeforeAfter
            beforeSrc="/shots/v2/lectio-before.png"
            afterSrc="/shots/v2/skema.png"
            beforeAlt="Lectios eget ugeskema, hvor fag, lærere og lokaler står som forkortelser"
            afterAlt="Samme uge i BetterLectio med fulde fagnavne, lærere og markerede ændringer"
          />
          <p className="mt-3.5 text-center text-sm text-ink-subtle">
            Træk i håndtaget. Skærmbillederne er fra en demoprofil.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────────── Mørk tilstand ─────────────────────────── */

export function DarkModeBand() {
  return (
    <section className="mt-[88px] overflow-hidden bg-[#0c0d10] pt-20 text-white min-[640px]:mt-[120px] min-[640px]:pt-[110px]">
      <div className={siteContainerClass}>
        <Reveal className="text-center">
          <span className={siteKicker("text-[#8db0ff]")}>Mørk tilstand</span>
          <h2 className={cn(siteH2Class, "mt-2.5")}>Til de sene aftener.</h2>
          <p className={cn(siteLeadClass, "mx-auto text-white/70")}>
            En rigtig mørk tilstand, hvor fagenes farver stadig er til at skelne. Slå den til med
            ét klik.
          </p>
        </Reveal>
        <Reveal className="mt-14 overflow-hidden rounded-t-[14px] shadow-[0_0_0_1px_rgba(255,255,255,0.1)]">
          <Image
            src="/shots/v2/skema-dark.png"
            alt="BetterLectios ugeskema i mørk tilstand"
            width={2560}
            height={1600}
            sizes="(max-width: 1200px) 100vw, 1136px"
            className="block aspect-[16/8.4] w-full object-cover object-top"
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────────── Tillid ─────────────────────────── */

const FACTS: { title: string; body: React.ReactNode; icon: React.ReactNode }[] = [
  {
    title: "Gratis",
    body: "Ingen abonnement, ingen køb i appen, ingen annoncer.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v1.5M12 16v1.5" />
      </>
    ),
  },
  {
    title: "Dine data er dine",
    body: (
      <>
        Vi gemmer kun data, når en funktion kræver det, og vi sælger intet videre.{" "}
        <Link href="/privatliv" className="text-brand underline-offset-[3px] hover:underline">
          Læs præcis hvad
        </Link>
        .
      </>
    ),
    icon: <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" />,
  },
  {
    title: "Åben kildekode",
    body: (
      <>
        Koden ligger offentligt på{" "}
        <a href={GITHUB_URL} target="_blank" rel="noreferrer noopener" className="text-brand underline-offset-[3px] hover:underline">
          GitHub
        </a>
        .
      </>
    ),
    icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  },
  {
    title: "Uafhængigt",
    body: "Ikke tilknyttet MaCom A/S. Dine oplysninger kommer stadig fra Lectio.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 8v4.5M12 16h.01" />
      </>
    ),
  },
]

export function TrustSection({
  studentCount,
  schoolCount,
}: {
  studentCount: number
  schoolCount: number
}) {
  return (
    <section className="pt-[88px] min-[640px]:pt-[120px]" id="om">
      <div className={siteContainerClass}>
        <div className="grid grid-cols-1 items-start gap-11 min-[1021px]:grid-cols-2 min-[1021px]:gap-[72px]">
          <Reveal>
            <span className={siteKicker()}>Hvem står bag</span>
            <h2 className={cn(siteH2Class, "mt-2.5")}>Lavet af elever, der selv kender Lectio.</h2>
            <figure className="mt-[30px] rounded-[20px] bg-grey p-7">
              <blockquote className="text-xl leading-[1.45] font-medium tracking-[-0.012em] text-pretty">
                “{FOUNDER_QUOTE}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3.5">
                <Image
                  src="/press/founder/jonathan-bangert-portrait.jpeg"
                  alt=""
                  width={92}
                  height={92}
                  className="size-[46px] rounded-full object-cover object-[center_20%]"
                />
                <span>
                  <b className="block text-[15.5px] font-semibold">Jonathan Bangert</b>
                  <span className="text-sm text-ink-subtle">Startede BetterLectio på Sorø Akademi</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal as="div">
            <ul className="list-none border-t border-line">
              {FACTS.map((f) => (
                <li key={f.title} className="grid grid-cols-[28px_1fr] gap-3.5 border-b border-line py-5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-[22px] text-ink" aria-hidden="true">
                    {f.icon}
                  </svg>
                  <div>
                    <b className="block text-[17px] font-semibold tracking-[-0.01em]">{f.title}</b>
                    <span className="mt-0.5 block text-base text-ink-muted">{f.body}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-[72px] grid grid-cols-1 rounded-[20px] bg-grey min-[640px]:grid-cols-3">
          <div className="p-6 min-[640px]:p-8">
            <strong className="block text-5xl leading-none font-bold tracking-[-0.04em]">
              {number.format(studentCount)}
            </strong>
            <span className="mt-2 block text-[15px] text-ink-muted">registrerede elevprofiler</span>
            <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] text-ink-subtle before:size-1.5 before:rounded-full before:bg-[#1f8a4c]">
              Opdateres løbende
            </span>
          </div>
          <div className="border-[#e1e4e9] p-6 max-[639px]:border-t min-[640px]:border-l min-[640px]:p-8">
            <strong className="block text-5xl leading-none font-bold tracking-[-0.04em]">
              {number.format(schoolCount)}
            </strong>
            <span className="mt-2 block text-[15px] text-ink-muted">skoler</span>
          </div>
          <div className="border-[#e1e4e9] p-6 max-[639px]:border-t min-[640px]:border-l min-[640px]:p-8">
            <strong className="block text-5xl leading-none font-bold tracking-[-0.04em]">0 kr.</strong>
            <span className="mt-2 block text-[15px] text-ink-muted">ingen abonnement, ingen annoncer</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────────── FAQ ─────────────────────────── */

const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: "Er BetterLectio gratis?", a: "Ja. Ingen abonnement, ingen køb i appen og ingen annoncer." },
  { q: "Skal jeg oprette en ny konto?", a: "Nej. Du logger ind på Lectio, som du plejer." },
  {
    q: "Er det et officielt Lectio-produkt?",
    a: "Nej. BetterLectio er et uafhængigt projekt og er ikke tilknyttet MaCom A/S, som står bag Lectio. Oplysningerne kommer stadig fra Lectio; vi viser dem bare anderledes.",
  },
  {
    q: "Virker det på min skole?",
    a: "Hvis din skole bruger Lectio, kan du bruge BetterLectio.",
  },
  {
    q: "Hvad sker der med mine data?",
    a: (
      <>
        Vi gemmer kun data, når en funktion kræver det, fx dine indstillinger. Den fulde forklaring
        står på{" "}
        <Link href="/privatliv" className="text-brand underline-offset-[3px] hover:underline">
          betterlectio.dk/privatliv
        </Link>
        .
      </>
    ),
  },
  {
    q: "Hvordan adskiller det sig fra Lectio+?",
    a: (
      <>
        BetterLectio er gratis og findes også som browserudvidelse. Lectio+ kan til gengæld ting,
        vi ikke kan.{" "}
        <Link href="/betterlectio-vs-lectio-plus" className="text-brand underline-offset-[3px] hover:underline">
          Se den fulde sammenligning
        </Link>
        .
      </>
    ),
  },
]

export function FaqSection() {
  return (
    <section className="pt-[88px] min-[640px]:pt-[120px]" id="faq">
      <div className={cn(siteContainerClass, "grid grid-cols-1 gap-11 min-[1021px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] min-[1021px]:gap-[72px]")}>
        <Reveal>
          <span className={siteKicker()}>Spørgsmål</span>
          <h2 className={cn(siteH2Class, "mt-2.5")}>Godt at vide.</h2>
          <p className="mt-4 text-[17px] text-ink-muted">
            Mangler du et svar?{" "}
            <Link href="/feedback" className="font-semibold text-brand no-underline hover:text-brand-deep">
              Skriv til os
            </Link>
            .
          </p>
        </Reveal>
        <Reveal>
          {FAQ.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className={cn("group border-b border-line", i === 0 && "border-t")}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] text-lg font-semibold tracking-[-0.012em] [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5 shrink-0 text-ink-subtle transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true">
                  <path d="M10 4v12M4 10h12" />
                </svg>
              </summary>
              <p className="-mt-1.5 mb-[22px] max-w-[62ch] text-ink-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────────── Afslutning ─────────────────────────── */

export function FinalCta() {
  return (
    <section className="mt-[88px] px-3 min-[640px]:mt-[120px] min-[640px]:px-8">
      <Reveal className="mx-auto max-w-[1200px] rounded-[22px] bg-brand px-[22px] py-14 text-center text-white min-[640px]:rounded-[28px] min-[640px]:px-10 min-[640px]:py-20">
        <Image
          src="/icon-128.png"
          alt=""
          width={64}
          height={64}
          className="mx-auto mb-[26px] size-16 rounded-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.25)]"
        />
        <h2 className={siteH2Class}>Prøv det i dag.</h2>
        <p className={cn(siteLeadClass, "mx-auto text-white/85")}>
          Gratis, ingen ny konto, klar på under et minut.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/download" className={siteButton("light", "max-[640px]:flex-1")}>
            Hent gratis
          </Link>
          <Link href="/betterlectio-vs-lectio-plus" className={siteButton("outline-light", "max-[640px]:flex-1")}>
            Sammenlign med Lectio+
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
