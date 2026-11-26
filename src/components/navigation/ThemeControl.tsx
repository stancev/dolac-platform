'use client'

import { CheckIcon, MonitorIcon, MoonIcon, SunIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useTheme } from '@teispace/next-themes'
import { useSyncExternalStore } from 'react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const themes = [
  {
    value: 'system',
    translationKey: 'system',
    icon: MonitorIcon,
  },
  {
    value: 'light',
    translationKey: 'light',
    icon: SunIcon,
  },
  {
    value: 'dark',
    translationKey: 'dark',
    icon: MoonIcon,
  },
] as const

const subscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export function ThemeControl() {
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const { theme, setTheme } = useTheme()
  const t = useTranslations('Navigation')

  const currentTheme = mounted ? (theme ?? 'system') : 'system'

  const CurrentIcon = themes.find((item) => item.value === currentTheme)?.icon ?? MonitorIcon

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label={t('theme')} className="size-11" />}
      >
        <CurrentIcon className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-40">
        {themes.map((item) => {
          const Icon = item.icon
          const isCurrent = currentTheme === item.value

          return (
            <DropdownMenuItem
              key={item.value}
              onClick={() => setTheme(item.value)}
              className="min-h-11"
            >
              <Icon className="size-4" aria-hidden="true" />

              <span>{t(item.translationKey)}</span>

              {isCurrent && (
                <CheckIcon className="ml-auto size-4 text-primary" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
