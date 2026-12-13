import Image from "next/image"

import { cn } from "@/lib/utils"

/**
 * Frames that wrap product screenshots (public/shots/v2): desktop captures are
 * 2560×1600 (16:10), Android phone captures 1280×2856.
 */

type FrameProps = {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
}

/** Phone bezel. Expects a 1280×2856 portrait screenshot. */
export function PhoneFrame({ src, alt, className, imageClassName, priority, sizes }: FrameProps) {
  return (
    <div
      className={cn(
        "rounded-[34px] bg-ink p-[7px] shadow-[0_30px_60px_-20px_rgba(15,17,21,0.45),inset_0_0_0_1px_rgba(255,255,255,0.06)]",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={1280}
        height={2856}
        preload={priority}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes ?? "(max-width: 640px) 45vw, 260px"}
        className={cn("block h-auto w-full rounded-[28px]", imageClassName)}
      />
    </div>
  )
}

function Lock() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" className="size-[11px]" aria-hidden="true">
      <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
      <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" />
    </svg>
  )
}

/** Light browser chrome around a 16:10 desktop screenshot. */
export function BrowserFrame({
  src,
  alt,
  className,
  imageClassName,
  priority,
  sizes,
  showUrl = true,
}: FrameProps & { showUrl?: boolean }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_rgba(15,17,21,0.08),0_2px_6px_rgba(15,17,21,0.04),0_40px_80px_-30px_rgba(15,17,21,0.28)]",
        className,
      )}
    >
      <div className="flex h-9 items-center gap-[7px] border-b border-line bg-[#f7f8fa] px-3.5" aria-hidden="true">
        <span className="size-[11px] rounded-full bg-[#e0e3e8]" />
        <span className="size-[11px] rounded-full bg-[#e0e3e8]" />
        <span className="size-[11px] rounded-full bg-[#e0e3e8]" />
        {showUrl ? (
          <span className="mx-auto flex h-[22px] min-w-0 items-center justify-center gap-1.5 rounded-[7px] bg-white px-3 text-xs text-ink-subtle shadow-[0_0_0_1px_var(--line)] min-[640px]:min-w-[220px]">
            <Lock />
            lectio.dk
          </span>
        ) : null}
      </div>
      <Image
        src={src}
        alt={alt}
        width={2560}
        height={1600}
        preload={priority}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes ?? "(max-width: 1020px) 100vw, 720px"}
        className={cn("block h-auto w-full", imageClassName)}
      />
    </div>
  )
}
