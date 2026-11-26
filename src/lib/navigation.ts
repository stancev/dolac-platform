export type NavigationKey = 'places' | 'routes' | 'villages' | 'map' | 'stories' | 'community'

export type PublishedNavigationPathname = '/places' | '/villages'

type NavigationItem = {
  key: NavigationKey
  href: PublishedNavigationPathname | null
  enabled: boolean
}

export const navigationItems: NavigationItem[] = [
  {
    key: 'places',
    href: '/places',
    enabled: true,
  },
  {
    key: 'routes',
    href: null,
    enabled: false,
  },
  {
    key: 'villages',
    href: '/villages',
    enabled: true,
  },
  {
    key: 'map',
    href: null,
    enabled: false,
  },
  {
    key: 'stories',
    href: null,
    enabled: false,
  },
  {
    key: 'community',
    href: null,
    enabled: false,
  },
]

export const publishedNavigationItems = navigationItems.filter(
  (
    item,
  ): item is NavigationItem & {
    href: PublishedNavigationPathname
  } => item.enabled && item.href !== null,
)
