import { Brand } from '@/components/navigation/Brand'
import { DesktopNav } from '@/components/navigation/DesktopNav'
import { LocaleMenu } from '@/components/navigation/LocaleMenu'
import { MobileNavSheet } from '@/components/navigation/MobileNavSheet'
import { ThemeControl } from '@/components/navigation/ThemeControl'
import { Container } from '@/components/layout/Container'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <Container className="flex h-15.5 items-center gap-6 min-[900px]:h-17.5">
        <Brand />

        <div className="ml-auto hidden h-full items-center gap-2 min-[900px]:flex">
          <DesktopNav />
          <LocaleMenu />
          <ThemeControl />
        </div>

        <div className="ml-auto flex items-center gap-1 min-[900px]:hidden">
          <ThemeControl />
          <MobileNavSheet />
        </div>
      </Container>
    </header>
  )
}
