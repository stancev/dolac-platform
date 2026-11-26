'use client'

import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { usePathname, useRouter } from '@/i18n/navigation'

const locales = [
  {
    value: 'sr',
    label: 'Srpski',
    shortLabel: 'SR',
  },
  {
    value: 'en',
    label: 'English',
    shortLabel: 'EN',
  },
] as const

export function LocaleMenu() {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const t = useTranslations('Navigation')

  function changeLocale(nextLocale: 'sr' | 'en') {
    if (nextLocale === locale) return

    router.replace(
      // Current pathname and params always belong together.
      // @ts-expect-error next-intl can't infer the current dynamic route here.
      { pathname, params },
      { locale: nextLocale },
    )
  }

  const currentLocale = locales.find((item) => item.value === locale) ?? locales[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            aria-label={t('language')}
            className="min-h-11 gap-1.5 px-3"
          />
        }
      >
        {currentLocale.shortLabel}
        <ChevronDownIcon className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-44">
        {locales.map((item) => {
          const isCurrent = item.value === locale

          return (
            <DropdownMenuItem
              key={item.value}
              onClick={() => changeLocale(item.value)}
              className="min-h-11"
            >
              <span className={isCurrent ? 'font-semibold text-primary' : undefined}>
                {item.label}
              </span>

              <span className="ml-auto text-xs text-muted-foreground">{item.shortLabel}</span>

              {isCurrent && <CheckIcon className="size-4 text-primary" aria-hidden="true" />}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
