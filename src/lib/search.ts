/**
 * Server-only half of the search index.
 *
 * Content entries are derived from the MDX files at build time, so new
 * articles become searchable without touching this file. The client-safe half
 * — the SearchIndexItem shape, the fixed entries and the matcher — lives in
 * ./search-items, because this module reaches the filesystem through ./mdx.
 */
import { getAllContent, getContentBySlug } from './mdx'
import { ALL_TRACK_SLUGS, TRACK_NAMES } from './constants'
import { STATIC_SEARCH_ITEMS } from './search-items'
import type { SearchIndexItem } from './search-items'

export type { SearchIndexItem }
export { STATIC_SEARCH_ITEMS, matchSearchItems } from './search-items'

/** Track slug -> icon key used by SearchModal. */
const TRACK_ICONS: Record<string, string> = {
  'start-here': 'rocket',
  'data-analysis': 'chart',
  'app-builder': 'hammer',
  automation: 'zap',
  'git-github': 'code',
  agents: 'brain',
  mcp: 'server',
  'advanced-topics': 'file',
}

/**
 * Build the content half of the search index from content/*.
 * Includes each track landing page plus every article in it.
 */
export function getContentSearchItems(): SearchIndexItem[] {
  const items: SearchIndexItem[] = []

  for (const track of ALL_TRACK_SLUGS) {
    const iconKey = TRACK_ICONS[track] ?? 'file'
    const index = getContentBySlug(track, 'index')

    items.push({
      title: index?.frontmatter.title || TRACK_NAMES[track] || track,
      description: index?.frontmatter.description || '',
      href: `/${track}`,
      category: 'Learning Tracks',
      iconKey,
    })

    for (const article of getAllContent(track)) {
      if (article.slug === 'index') continue
      items.push({
        title: article.frontmatter.title,
        description: article.frontmatter.description || '',
        href: `/${track}/${article.slug}`,
        category: 'Learning Tracks',
        iconKey,
      })
    }
  }

  return items
}

/** Every searchable entry: content-derived tracks plus the fixed pages. */
export function getAllSearchItems(): SearchIndexItem[] {
  return [...getContentSearchItems(), ...STATIC_SEARCH_ITEMS]
}
