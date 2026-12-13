import { BrowserFrame, PhoneFrame } from "@/components/site/device-frames"
import { Star } from "@/components/site/icons"
import { LandingHeroCta } from "@/components/site/landing-hero-cta"
import { siteContainerClass } from "@/components/site/styles"
import { HEADLINE_RATING, STORE_RATINGS } from "@/lib/store-ratings"
import { cn } from "@/lib/utils"

const number = new Intl.NumberFormat("da-DK")

function Dot() {
  return <span className="size-[3px] rounded-full bg-[#c3c7ce]" aria-hidden="true" />
}

export function LandingHero({
  studentCount,
  schoolCount,
}: {
  studentCount: number
  schoolCount: number
}) {
  return (
    <div className="overflow-hidden pt-10 min-[640px]:pt-[72px]" id="top">
      <div
        className={cn(
          siteContainerClass,
          "grid grid-cols-1 items-center gap-11 min-[1021px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1021px]:gap-12",
        )}
      >
        <div>
          <h1 className="text-[50px] leading-[0.98] font-extrabold tracking-[-0.048em] text-balance min-[640px]:text-[clamp(46px,5.6vw,78px)]">
            Lectio,
            <br />
            <span className="text-brand">bare bedre.</span>
          </h1>
          <p className="mt-[22px] max-w-[46ch] text-lg leading-[1.5] text-pretty text-ink-muted min-[640px]:text-xl min-[1021px]:max-w-[30ch]">
            Dit skema, dine lektier, karakterer og beskeder. Hurtigere, pænere
            og til at finde rundt i.
          </p>

          <LandingHeroCta />

          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-ink-subtle min-[640px]:text-[14.5px]">
            <span className="hidden gap-0.5 text-[#f2a93b] min-[640px]:flex [&_svg]:size-[15px]" aria-hidden="true">
              <Star />
              <Star />
              <Star />
              <Star />
              <Star />
            </span>
            <span>
              <b className="font-semibold text-ink">{HEADLINE_RATING}</b> af 5
            </span>
            <Dot />
            <span>
              <b className="font-semibold text-ink">{number.format(studentCount)}</b> elever
            </span>
            <Dot />
            <span>
              <b className="font-semibold text-ink">{number.format(schoolCount)}</b> skoler
            </span>
          </p>
        </div>

        {/* Browser bleeds off the right edge on desktop; phone overlaps bottom-left. */}
        <div className="relative -mr-5 pb-7 pl-6 min-[640px]:-mr-8 min-[1021px]:mr-0 min-[1021px]:w-[calc(100%+max(0px,(100vw-1200px)/2)+40px)] min-[1021px]:pb-12 min-[1021px]:pl-14">
          <BrowserFrame
            src="/shots/v2/forside.png"
            alt="BetterLectios forside i browseren: dagens skema, lektier, aktuel information og beskeder samlet på én side"
            priority
            sizes="(max-width: 1020px) 100vw, 900px"
            className="rounded-r-none"
            imageClassName="aspect-[1280/760] object-cover object-left-top"
          />
          <PhoneFrame
            src="/shots/v2/mobile-skema.png"
            alt="BetterLectio-appen på Android med dagens skema"
            priority
            sizes="(max-width: 640px) 40vw, 220px"
            className="absolute bottom-0 left-0 w-[24%] min-w-[130px] max-w-[230px]"
          />
        </div>
      </div>

      <div className="mt-14 border-y border-line min-[640px]:mt-[88px]">
        <ul className="mx-auto grid max-w-[1200px] list-none grid-cols-2 min-[640px]:grid-cols-5">
          {STORE_RATINGS.map((r, i) => (
            <li
              key={r.store}
              className={cn(
                "flex flex-col items-center gap-0.5 border-line px-3 py-[22px]",
                "max-[639px]:border-b max-[639px]:even:border-l max-[639px]:last:col-span-2 max-[639px]:last:border-b-0",
                i > 0 && "min-[640px]:border-l",
              )}
            >
              <strong className="flex items-center gap-1.5 text-[22px] font-bold tracking-[-0.02em]">
                <Star className="size-4 text-[#f2a93b]" />
                {r.score}
              </strong>
              <span className="text-sm text-ink-subtle">{r.store}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
