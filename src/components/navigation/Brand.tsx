import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

export function Brand({ className }: Props) {
  return (
    <Link
      href="/"
      className={cn(
        'font-display text-xl font-semibold tracking-tight text-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        className,
      )}
    >
      Naš kraj
    </Link>
  )
}
