'use client'

import { CheckIcon, MenuIcon, XIcon } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useState } from 'react'

import { Brand } from '@/components/navigation/Brand'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { publishedNavigationItems } from '@/lib/navigation'
import { cn } from '@/lib/utils'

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

export function MobileNavSheet() {
  const [open, setOpen] = useState(false)

  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()
  const t = useTranslations('Navigation')

  function changeLocale(nextLocale: 'sr' | 'en') {
    setOpen(false)

    if (nextLocale === locale) return

    router.replace(
      // @ts-expect-error Current pathname and current params match at runtime.
      { pathname, params },
      { locale: nextLocale },
    )
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" aria-label={t('openMenu')} className="size-11" />
        }
      >
        <MenuIcon className="size-5" aria-hidden="true" />
      </SheetTrigger>

      <SheetContent side="right" showCloseButton={false} className="w-[88vw] max-w-[390px] p-0">
        <SheetHeader className="flex-row items-center justify-between border-b border-border p-5">
          <SheetTitle className="normal-case tracking-normal">
            <Brand />
          </SheetTitle>

          <SheetClose
            render={
              <Button variant="ghost" size="icon" aria-label={t('closeMenu')} className="size-11" />
            }
          >
            <XIcon className="size-5" aria-hidden="true" />
          </SheetClose>
        </SheetHeader>

        <div className="overflow-y-auto px-5 pb-8">
          <nav aria-label={t('primaryLabel')} className="py-4">
            {publishedNavigationItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'flex min-h-12 items-center border-b border-border text-base font-semibold text-foreground',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive && 'text-primary',
                  )}
                >
                  {t(item.key)}
                </Link>
              )
            })}
          </nav>

          <div className="border-t border-border pt-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {t('language')}
            </p>

            <div>
              {locales.map((item) => {
                const isCurrent = item.value === locale

                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => changeLocale(item.value)}
                    className={cn(
                      'flex min-h-12 w-full items-center text-left text-base',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isCurrent && 'font-semibold text-primary',
                    )}
                  >
                    <span>{item.label}</span>

                    <span className="ml-auto text-sm">{item.shortLabel}</span>

                    {isCurrent && <CheckIcon className="ml-2 size-4" aria-hidden="true" />}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
