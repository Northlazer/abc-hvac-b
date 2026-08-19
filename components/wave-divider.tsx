import { cn } from '@/lib/utils'

type WaveDividerProps = {
  /** Tailwind text-color class controls the fill (e.g. "text-background") */
  className?: string
  /** Flip vertically so the wave curves the other way */
  flip?: boolean
}

/**
 * Organic, hand-drawn-feeling divider between sections — a soft rolling
 * curve instead of a hard straight line. The fill follows `currentColor`,
 * so set a text color to match the section it should blend into.
 */
export function WaveDivider({ className, flip = false }: WaveDividerProps) {
  return (
    <div aria-hidden className={cn('pointer-events-none relative -mt-px w-full leading-[0]', className)}>
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={cn('block h-[46px] w-full sm:h-[70px]', flip && 'rotate-180')}
        fill="currentColor"
      >
        <path d="M0,40 C180,86 320,10 540,26 C760,42 900,92 1120,74 C1280,61 1370,30 1440,20 L1440,90 L0,90 Z" />
      </svg>
    </div>
  )
}
