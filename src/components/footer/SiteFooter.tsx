import { useTranslations } from 'next-intl'

import { Container } from '@/components/layout/Container'
import { Brand } from '@/components/navigation/Brand'
import { Link } from '@/i18n/navigation'
import { publishedNavigationItems } from '@/lib/navigation'

export function SiteFooter() {
  const t = useTranslations('Footer')
  const navigation = useTranslations('Navigation')

  return (
    <footer className="border-t border-border bg-card">
      <Container className="pb-6 pt-12 sm:pt-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Brand className="text-2xl" />

            <p className="mt-3 max-w-sm text-body text-muted-foreground">{t('description')}</p>
          </div>

          <nav aria-label={t('navigationLabel')}>
            <h2 className="mb-4 text-sm font-semibold text-foreground">{t('explore')}</h2>

            <ul className="space-y-1">
              {publishedNavigationItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {navigation(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-5">
          <p className="text-meta text-muted-foreground">© Naš kraj</p>
        </div>
      </Container>
    </footer>
  )
}
