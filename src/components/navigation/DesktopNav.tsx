'use client'

import { useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'
import { publishedNavigationItems } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function DesktopNav() {
  const pathname = usePathname()
  const t = useTranslations('Navigation')

  return (
    <nav aria-label={t('primaryLabel')} className="flex h-full items-stretch gap-6">
      {publishedNavigationItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)

        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? 'location' : undefined}
            className={cn(
              'relative flex items-center text-sm font-semibold text-muted-foreground transition-colors',
              'hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              isActive && 'text-foreground',
            )}
          >
            {t(item.key)}

            {isActive && (
              <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
