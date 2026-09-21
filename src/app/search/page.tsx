import Link from 'next/link'
import { Metadata } from 'next'
import { getAllSearchItems, matchSearchItems } from '@/lib/search'
import { siteConfig } from '@/lib/metadata'

/**
 * The site advertises a sitelinks search box in its WebSite JSON-LD, pointing
 * at /search?q={search_term_string}. That route did not exist, so the schema
 * invited Google to send people to a 404. This is the page it promised.
 *
 * It shares its index and its matcher with the ⌘K modal, so the same query
 * cannot produce different results in the overlay and on the page.
 */

export const metadata: Metadata = {
  title: 'Search',
  description:
    'Search every tutorial, tool and reference on the Claude Code Learning Hub.',
  alternates: { canonical: `${siteConfig.url}/search` },
  // Result pages are thin and infinite; they should not compete with the
  // articles they point at.
  robots: { index: false, follow: true },
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string | string[] }
}) {
  const raw = searchParams.q
  const query = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? ''
  const results = query ? matchSearchItems(getAllSearchItems(), query) : []

  const groups = results.reduce<Record<string, typeof results>>((acc, item) => {
    ;(acc[item.category] ||= []).push(item)
    return acc
  }, {})

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 dark:text-paper-50 sm:text-4xl">
        Search
      </h1>

      <form action="/search" method="get" className="mt-8">
        <label
          htmlFor="site-search"
          className="mb-2 block text-sm font-medium text-ink-700 dark:text-ink-200"
        >
          Search tutorials, tools and references
        </label>
        <div className="flex gap-2">
          <input
            id="site-search"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="CLAUDE.md, MCP, git branch…"
            className="w-full rounded-lg border border-ink-300 bg-white px-4 py-2.5 text-ink-900 placeholder-ink-500 focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600 dark:border-ink-600 dark:bg-ink-950 dark:text-paper-50 dark:placeholder-ink-400"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-primary-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primary-800"
          >
            Search
          </button>
        </div>
      </form>

      {/* aria-live so a screen reader hears the count after submitting. */}
      <div aria-live="polite" className="mt-10">
        {!query ? (
          <p className="text-ink-600 dark:text-ink-300">
            Type a word above, or press{' '}
            <kbd className="rounded border border-ink-300 px-1.5 py-0.5 font-mono text-xs dark:border-ink-600">
              ⌘K
            </kbd>{' '}
            anywhere on the site.
          </p>
        ) : results.length === 0 ? (
          <div>
            <p className="text-ink-900 dark:text-paper-50">
              Nothing matches &ldquo;{query}&rdquo;.
            </p>
            <p className="mt-2 text-ink-600 dark:text-ink-300">
              Try a shorter word, or{' '}
              <Link
                href="/start-here"
                className="font-medium text-primary-700 underline dark:text-primary-400"
              >
                start from the beginning
              </Link>
              .
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm text-ink-600 dark:text-ink-300">
              {results.length} result{results.length === 1 ? '' : 's'} for
              &ldquo;{query}&rdquo;
            </p>
            {Object.entries(groups).map(([category, items]) => (
              <section key={category} className="mt-8">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-600 dark:text-ink-300">
                  {category}
                </h2>
                <ul className="mt-3 border-t border-ink-200 dark:border-ink-800">
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block border-b border-ink-200 py-4 transition-colors hover:bg-paper-100 dark:border-ink-800 dark:hover:bg-ink-900/60"
                      >
                        <span className="font-display font-medium tracking-tight text-ink-900 dark:text-paper-50">
                          {item.title}
                        </span>
                        {item.description && (
                          <span className="mt-1 block text-sm text-ink-600 dark:text-ink-300">
                            {item.description}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}
      </div>
    </main>
  )
}
