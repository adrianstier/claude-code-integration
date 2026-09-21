'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import {
  Search,
  X,
  FileText,
  Rocket,
  BarChart3,
  Hammer,
  Zap,
  BookOpen,
  ArrowRight,
  Command,
  FolderOpen,
  Code,
  FileCode,
  Server,
  Brain,
} from 'lucide-react'

import { STATIC_SEARCH_ITEMS, matchSearchItems } from '@/lib/search-items'
import type { SearchIndexItem } from '@/lib/search-items'

type SearchItem = SearchIndexItem

/** Icon keys are used because React elements cannot cross the server boundary. */
const ICONS: Record<string, React.ReactNode> = {
  rocket: <Rocket className="h-4 w-4" />,
  chart: <BarChart3 className="h-4 w-4" />,
  hammer: <Hammer className="h-4 w-4" />,
  zap: <Zap className="h-4 w-4" />,
  brain: <Brain className="h-4 w-4" />,
  server: <Server className="h-4 w-4" />,
  code: <Code className="h-4 w-4" />,
  file: <FileText className="h-4 w-4" />,
  fileCode: <FileCode className="h-4 w-4" />,
  folder: <FolderOpen className="h-4 w-4" />,
  command: <Command className="h-4 w-4" />,
  book: <BookOpen className="h-4 w-4" />,
}

export default function SearchModal({
  contentItems = [],
}: {
  contentItems?: SearchIndexItem[]
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const searchItems = useMemo(
    () => [...contentItems, ...STATIC_SEARCH_ITEMS],
    [contentItems]
  )

  const filteredItems = useMemo(
    () => matchSearchItems(searchItems, query),
    [query, searchItems]
  )

  // Group items by category
  const groupedItems = useMemo(() => {
    const groups: Record<string, SearchItem[]> = {}
    filteredItems.forEach((item) => {
      if (!groups[item.category]) {
        groups[item.category] = []
      }
      groups[item.category].push(item)
    })
    return groups
  }, [filteredItems])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Open with Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }

      // Close with Escape
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
    if (!isOpen) {
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.min(prev + 1, filteredItems.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
      e.preventDefault()
      router.push(filteredItems[selectedIndex].href)
      setIsOpen(false)
    }
  }

  const handleItemClick = (href: string) => {
    router.push(href)
    setIsOpen(false)
  }

  // Pre-compute item indices for keyboard navigation (must be before early return)
  const itemIndices = useMemo(() => {
    const indices: Map<string, number> = new Map()
    let idx = 0
    Object.values(groupedItems).forEach((items) => {
      items.forEach((item) => {
        indices.set(item.href, idx++)
      })
    })
    return indices
  }, [groupedItems])

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-500 transition-colors hover:border-gray-300 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:border-gray-600 dark:hover:text-gray-300"
        aria-label="Search"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="hidden items-center gap-0.5 rounded bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-500 dark:bg-gray-700 dark:text-gray-400 sm:inline-flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
    )
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[300] bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        className="fixed left-1/2 top-[20%] z-[300] w-full max-w-xl -translate-x-1/2 rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 dark:border-gray-700">
          <Search className="h-5 w-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search documentation..."
            aria-label="Search documentation"
            className="flex-1 bg-transparent text-gray-900 placeholder-gray-400 outline-none dark:text-gray-100"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
              No results found for "{query}"
            </div>
          ) : (
            Object.entries(groupedItems).map(([category, items]) => (
              <div key={category} className="mb-2">
                <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {category}
                </div>
                {items.map((item) => {
                  const currentIndex = itemIndices.get(item.href) ?? 0
                  const isSelected = currentIndex === selectedIndex
                  return (
                    <button
                      key={item.href}
                      onClick={() => handleItemClick(item.href)}
                      onMouseEnter={() => setSelectedIndex(currentIndex)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                        isSelected
                          ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                          : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          isSelected
                            ? 'bg-primary-100 text-primary-700 dark:bg-primary-800/50 dark:text-primary-400'
                            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                        }`}
                      >
                        {ICONS[item.iconKey] ?? ICONS.file}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{item.title}</div>
                        <div className="truncate text-sm text-gray-600 dark:text-gray-400">
                          {item.description}
                        </div>
                      </div>
                      {isSelected && (
                        <ArrowRight className="h-4 w-4 text-primary-500" />
                      )}
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-200 px-4 py-2 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <kbd className="rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-800">
              ↑↓
            </kbd>
            <span>Navigate</span>
          </div>
          <div className="flex items-center gap-2">
            <kbd className="rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-800">
              ↵
            </kbd>
            <span>Select</span>
          </div>
          <div className="flex items-center gap-2">
            <kbd className="rounded bg-gray-100 px-1.5 py-0.5 dark:bg-gray-800">
              Esc
            </kbd>
            <span>Close</span>
          </div>
        </div>
      </div>
    </>
  )
}
