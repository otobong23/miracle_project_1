import { cn } from '@/lib/utils'

export function NovoxMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn('h-8 w-8', className)}
      role="img"
      aria-label="Novox logo"
    >
      <rect width="32" height="32" rx="9" fill="var(--color-primary)" />
      <path
        d="M9 23V9h3.2l7.6 9.1V9H23v14h-3.2l-7.6-9.1V23H9Z"
        fill="var(--color-primary-foreground)"
      />
    </svg>
  )
}

export function NovoxLogo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <NovoxMark />
      <span className="text-lg font-semibold tracking-tight text-foreground">
        Novox
      </span>
    </div>
  )
}
