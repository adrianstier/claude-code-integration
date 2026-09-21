/**
 * The half of the search index that is safe in a client bundle.
 *
 * SearchModal is a client component, so anything it imports as a value ends up
 * in the browser bundle. Keeping these here means it never reaches through to
 * lib/mdx, which reads the filesystem and cannot be bundled for the browser.
 */

export interface SearchIndexItem {
  title: string
  description: string
  href: string
  category: string
  iconKey: string
}

/**
 * Entries that do not come from content/*. Learning-track entries are derived
 * from the MDX files and passed in as `contentItems`, so new articles are
 * searchable without touching this file.
 */
export const STATIC_SEARCH_ITEMS: SearchIndexItem[] = [
  {
    title: 'CLAUDE.md Generator',
    description: 'Build a project CLAUDE.md interactively',
    href: '/tools/claude-md-generator',
    category: 'Tools',
    iconKey: 'file',
  },
  {
    title: 'Slash Commands Library',
    description: 'Ready-to-use slash commands for Claude Code',
    href: '/tools/slash-commands',
    category: 'Tools',
    iconKey: 'command',
  },
  {
    title: 'Project Templates',
    description: 'Starter templates for new projects',
    href: '/tools/templates',
    category: 'Tools',
    iconKey: 'folder',
  },
  {
    title: 'Code Snippets',
    description: 'Copy-paste patterns for common tasks',
    href: '/tools/snippets',
    category: 'Tools',
    iconKey: 'code',
  },
  {
    title: 'Cheat Sheets',
    description: 'Quick reference cards for Claude Code, Git, and the terminal',
    href: '/tools/cheatsheets',
    category: 'Tools',
    iconKey: 'fileCode',
  },
  {
    title: 'MCP Server Explorer',
    description: 'Browse and compare MCP servers',
    href: '/tools/mcp-explorer',
    category: 'Tools',
    iconKey: 'server',
  },
  {
    title: 'Glossary',
    description: 'Plain-English definitions of Claude Code, Git, and AI terms',
    href: '/glossary',
    category: 'Resources',
    iconKey: 'book',
  },
  {
    title: 'Resources',
    description: 'Curated guides, docs, and references',
    href: '/resources',
    category: 'Resources',
    iconKey: 'book',
  },
  {
    title: 'Blog',
    description: 'Updates and notes from the site',
    href: '/blog',
    category: 'Resources',
    iconKey: 'file',
  },
]

/**
 * The matcher shared by the search modal and the /search page, so a query
 * cannot return one set of results in the overlay and a different set on the
 * page it links to.
 */
export function matchSearchItems(
  items: SearchIndexItem[],
  query: string
): SearchIndexItem[] {
  const q = query.trim().toLowerCase()
  if (!q) return items
  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  )
}
