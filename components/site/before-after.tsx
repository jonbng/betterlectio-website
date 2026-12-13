"use client"

import Image from "next/image"
import { useState } from "react"

import { cn } from "@/lib/utils"

type BeforeAfterProps = {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  beforeLabel?: string
  afterLabel?: string
  className?: string
}

/**
 * Drag-to-compare slider. The bottom layer is plain Lectio; BetterLectio is
 * clipped from the left up to the handle. A native range input sits on top,
 * so pointer, touch and keyboard (arrow keys) all work and screen readers get
 * a real slider.
 */
export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = "Lectio",
  afterLabel = "BetterLectio",
  className,
}: BeforeAfterProps) {
  const [pos, setPos] = useState(52)

  return (
    <div
      className={cn(
        "group relative aspect-[3/4] touch-pan-y overflow-hidden rounded-2xl bg-white select-none shadow-[0_0_0_1px_rgba(15,17,21,0.08),0_40px_80px_-40px_rgba(15,17,21,0.3)] min-[640px]:aspect-[16/10]",
        className,
      )}
      style={{ "--p": `${pos}%` } as React.CSSProperties}
    >
      <Image
        src={beforeSrc}
        alt={beforeAlt}
        width={2560}
        height={1600}
        sizes="(max-width: 1200px) 100vw, 1136px"
        className="absolute inset-0 size-full object-cover object-left-top"
      />
      <Image
        src={afterSrc}
        alt={afterAlt}
        width={2560}
        height={1600}
        sizes="(max-width: 1200px) 100vw, 1136px"
        className="absolute inset-0 size-full object-cover object-left-top [clip-path:inset(0_calc(100%-var(--p))_0_0)]"
      />

      <span className="pointer-events-none absolute top-4 left-4 rounded-lg bg-ink px-2.5 py-[5px] text-[13px] font-semibold text-white">
        {afterLabel}
      </span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-lg bg-white/95 px-2.5 py-[5px] text-[13px] font-semibold text-ink shadow-[0_0_0_1px_var(--line)]">
        {beforeLabel}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Træk for at sammenligne ${afterLabel} med ${beforeLabel}`}
        className="peer absolute inset-0 z-10 m-0 size-full cursor-ew-resize opacity-0"
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-[var(--p)] -ml-px w-0.5 bg-white shadow-[0_0_0_1px_rgba(15,17,21,0.15)] peer-focus-visible:[&>span]:outline-[3px] peer-focus-visible:[&>span]:outline-offset-[3px] peer-focus-visible:[&>span]:outline-brand"
        aria-hidden="true"
      >
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_6px_18px_-4px_rgba(15,17,21,0.35),0_0_0_1px_rgba(15,17,21,0.08)]">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
            <path d="M7 5l-5 5 5 5M13 5l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  )
}
