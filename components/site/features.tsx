import Image from "next/image"
import Link from "next/link"

import { ArrowRight } from "@/components/site/icons"

import { Reveal } from "@/components/site/reveal"
import { siteContainerClass, siteKicker } from "@/components/site/styles"
import { cn } from "@/lib/utils"

type Row = {
  kicker: string
  title: string
  body: string
  checks: string[]
  src: string
  alt: string
  /** Screenshot on the left, text on the right. */
  flip?: boolean
  tint?: "grey" | "blue"
}

const ROWS: Row[] = [
  {
    kicker: "Skema",
    title: "Se hvor du skal være. Med det samme.",
    body: "Ugen i farver, med lærer, lokale og note på hver time. Ændringer og aflysninger springer i øjnene.",
    checks: [
      "Lokaleændringer markeret, før du står forkert",
      "Farvekodede fag, hvis du vil",
      "Find andres skemaer på få sekunder",
    ],
    src: "/shots/v2/skema.png",
    alt: "Ugeskema i BetterLectio med fulde fagnavne, lærere, lokaler og markerede ændringer",
  },
  {
    kicker: "Karakterer",
    title: "Dit gennemsnit, uden regneark.",
    body: "Alle karakterer samlet og farvekodet, med dit vægtede gennemsnit regnet ud automatisk.",
    checks: [
      "Standpunkter, årskarakterer og eksamen side om side",
      "Karakterfordeling på et øjeblik",
      "Kvotient-estimat og “hvad nu hvis” i browser-udvidelsen",
    ],
    src: "/shots/v2/karakterer.png",
    alt: "Karakteroversigt i BetterLectio med vægtet gennemsnit og karakterfordeling",
    flip: true,
    tint: "blue",
  },
  {
    kicker: "Forside",
    title: "Alt det vigtige, ét sted.",
    body: "Dagens skema, lektier, opgaver med deadline og nye beskeder samlet på én side, så du ikke skal klikke dig rundt.",
    checks: [
      "Lektier fra alle hold i én liste",
      "Afleveringer med nedtælling",
      "Aktuel information fra skolen øverst",
    ],
    src: "/shots/v2/forside.png",
    alt: "BetterLectios forside med lektier, aktuel information og dagens skema",
  },
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-5 text-brand" aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  )
}

function FeatureRow({ row }: { row: Row }) {
  return (
    <Reveal
      className={cn(
        "grid grid-cols-1 items-center gap-11 min-[1021px]:gap-[72px]",
        row.flip
          ? "min-[1021px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
          : "min-[1021px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
      )}
    >
      <div className={cn(row.flip && "min-[1021px]:order-2")}>
        <span className={siteKicker()}>{row.kicker}</span>
        <h3 className="mt-3 text-[clamp(30px,3.3vw,42px)] leading-[1.06] font-bold tracking-[-0.032em] text-balance">
          {row.title}
        </h3>
        <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.5] text-pretty text-ink-muted min-[640px]:text-lg">
          {row.body}
        </p>
        <ul className="mt-[26px] grid list-none gap-3">
          {row.checks.map((c) => (
            <li key={c} className="grid grid-cols-[22px_1fr] gap-3 text-[16.5px] text-ink-muted">
              <CheckIcon />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={cn(
          "overflow-hidden rounded-[20px]",
          row.tint === "blue" ? "bg-brand-soft" : "bg-grey",
          row.flip ? "pt-[22px] pr-[22px] min-[640px]:pt-9 min-[640px]:pr-9" : "pt-[22px] pl-[22px] min-[640px]:pt-9 min-[640px]:pl-9",
        )}
      >
        <Image
          src={row.src}
          alt={row.alt}
          width={2560}
          height={1600}
          sizes="(max-width: 1020px) 100vw, 680px"
          className={cn(
            "block aspect-[4/3] w-full object-cover shadow-[0_0_0_1px_rgba(15,17,21,0.08),0_24px_50px_-24px_rgba(15,17,21,0.3)]",
            row.flip ? "rounded-tr-[10px] object-right-top" : "rounded-tl-[10px] object-left-top",
          )}
        />
      </div>
    </Reveal>
  )
}

const MINIS: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "Mørk tilstand",
    body: "Rigtig mørk, til de sene afleveringer.",
    icon: <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />,
  },
  {
    title: "Hurtigt",
    body: "Bygget til at være hurtigt, med færre klik og mindre ventetid.",
    icon: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  },
  {
    title: "Beskeder",
    body: "Læs og svar uden at lede efter den rigtige mappe.",
    icon: <path d="M4 5h16v11H8l-4 4z" />,
  },
  {
    title: "Fravær",
    body: "Dit fravær i procent og pr. hold. I browser-udvidelsen også en prognose for, hvor tæt du er på grænsen.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    title: "Notifikationer",
    body: "Aflyste timer, lokaleændringer, beskeder, karakterer og frister, så du opdager dem i tide.",
    icon: <path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15zM10 20.5h4" />,
  },
  {
    title: "Kalender-abonnement",
    body: "Dit skema i Google Kalender, Apple Kalender eller Outlook. Opdateres automatisk.",
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </>
    ),
  },
  {
    title: "Sikkerhedsnet",
    body: "Driller en side, viser browser-udvidelsen almindelig Lectio i stedet for en blank side.",
    icon: <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" />,
  },
  {
    title: "Dine indstillinger",
    body: "Fagfarver, tema og indstillinger følger med på tværs af dine enheder.",
    icon: (
      <>
        <circle cx="8" cy="12" r="3.5" />
        <circle cx="16" cy="7" r="2.5" />
        <circle cx="16" cy="17" r="2.5" />
      </>
    ),
  },
  {
    title: "Samme login",
    body: "Ingen ny konto. Du logger ind på Lectio, som du plejer.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
]

export function Features() {
  return (
    <section className="pt-[88px] min-[640px]:pt-[120px]" id="funktioner">
      <div className={cn(siteContainerClass, "grid gap-20 min-[640px]:gap-[120px]")}>
        {ROWS.map((row) => (
          <FeatureRow key={row.kicker} row={row} />
        ))}
      </div>

      <div className={siteContainerClass}>
        <Reveal className="mt-14 grid grid-cols-1 gap-7 min-[640px]:grid-cols-2 min-[640px]:gap-x-10 min-[640px]:gap-y-12 min-[1021px]:grid-cols-3">
          {MINIS.map((m) => (
            <div key={m.title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-6 text-ink" aria-hidden="true">
                {m.icon}
              </svg>
              <h4 className="mt-3.5 mb-1.5 text-lg font-bold tracking-[-0.015em]">{m.title}</h4>
              <p className="text-base leading-[1.5] text-ink-muted">{m.body}</p>
            </div>
          ))}
        </Reveal>

        <p className="mt-14 text-center">
          <Link
            href="/nyt"
            className="group inline-flex items-center gap-2 text-base font-semibold text-ink underline-offset-4 hover:underline"
          >
            Se alt det nye
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </p>
      </div>
    </section>
  )
}
