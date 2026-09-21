import Link from 'next/link'
import { Metadata } from 'next'
import { getTrackStats } from '@/lib/tracks'
import {
  Code2,
  Rocket,
  BarChart3,
  Hammer,
  Zap,
  Brain,
  GitBranch,
  Settings,
  Keyboard,
  Play,
  Server,
} from 'lucide-react'
import { siteConfig, generateFAQSchema } from '@/lib/metadata'
import HeroTerminal from '@/components/HeroTerminal'

const staticOgImageUrl = `${siteConfig.url}/og-image.png`
const twitterImageUrl = `${siteConfig.url}/twitter-image`

export const metadata: Metadata = {
  title: 'Claude Code Learning Hub - Master AI-Powered Development',
  description:
    'Learn Claude Code, VS Code, Git/GitHub, Python, and R with hands-on tutorials. Build real-world projects with AI assistance. Free comprehensive guides for beginners to advanced developers.',
  keywords: [
    'Claude Code tutorial',
    'learn Claude Code',
    'AI coding assistant',
    'VS Code setup',
    'Git tutorial',
    'GitHub for beginners',
    'Python tutorial',
    'R programming',
    'AI development',
    'coding with AI',
    'Anthropic Claude',
    'free programming course',
  ],
  openGraph: {
    title: 'Claude Code Learning Hub - Master AI-Powered Development',
    description:
      'Learn Claude Code, VS Code, Git/GitHub, Python, and R with hands-on tutorials. Build real-world projects with AI assistance.',
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: staticOgImageUrl,
        secureUrl: staticOgImageUrl,
        width: 1200,
        height: 630,
        alt: 'Claude Code Learning Hub - Master AI-Powered Development',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.twitterHandle,
    creator: siteConfig.twitterHandle,
    title: 'Claude Code Learning Hub - Master AI-Powered Development',
    description:
      'Learn Claude Code, VS Code, Git/GitHub, Python, and R with hands-on tutorials. Build real-world projects with AI assistance.',
    images: {
      url: twitterImageUrl,
      alt: 'Claude Code Learning Hub',
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
}

const faqs = [
  {
    question: 'What is Claude Code?',
    answer:
      'Claude Code is an AI-powered coding assistant by Anthropic that helps you write, debug, and understand code directly in your terminal or IDE. It can assist with various programming languages and frameworks.',
  },
  {
    question: 'Is Claude Code Learning Hub free?',
    answer:
      'Yes, all tutorials and learning materials on Claude Code Learning Hub are completely free. We provide comprehensive guides for Claude Code, VS Code, Git/GitHub, Python, and R.',
  },
  {
    question: 'Do I need programming experience to start?',
    answer:
      'No prior programming experience is required. Our Start Here track guides you through setting up your development environment from scratch, including VS Code, Claude Code, and Git.',
  },
  {
    question: 'What can I build with Claude Code?',
    answer:
      'With Claude Code, you can build web applications, automate repetitive tasks, analyze data with Python or R, create AI agents, and much more. Our learning tracks cover practical projects you can add to your portfolio.',
  },
  {
    question: 'Does Claude Code work on Mac and Windows?',
    answer:
      'Yes, Claude Code works on both Mac and Windows. Our tutorials include platform-specific setup guides to ensure a smooth installation regardless of your operating system.',
  },
]

// Learning track data with enhanced styling
const learningTracks = [
  {
    title: 'Start Here',
    description:
      'Install and configure Claude Code, VS Code, and Git/GitHub on Mac or Windows',
    slug: 'start-here',
    href: '/start-here',
    icon: Rocket,
    gradient: 'from-primary-500 to-amber-500',
    bgColor: 'bg-primary-50 dark:bg-primary-950/30',
    borderColor: 'border-primary-200 dark:border-primary-800',
    iconBg: 'bg-primary-100 dark:bg-primary-900/50',
    tag: 'Essential',
    tagColor:
      'bg-sage-100 dark:bg-sage-900/40 text-sage-700 dark:text-sage-300',
  },
  {
    title: 'Data Analysis',
    description:
      'Learn Python or R for data cleaning, visualization, and modeling with Claude',
    slug: 'data-analysis',
    href: '/data-analysis',
    icon: BarChart3,
    gradient: 'from-cobalt-500 to-plum-500',
    bgColor: 'bg-cobalt-50 dark:bg-cobalt-950/30',
    borderColor: 'border-cobalt-200 dark:border-cobalt-800',
    iconBg: 'bg-cobalt-100 dark:bg-cobalt-900/50',
    tag: 'Popular',
    tagColor:
      'bg-cobalt-100 dark:bg-cobalt-900/40 text-cobalt-700 dark:text-cobalt-300',
  },
  {
    title: 'Git & GitHub',
    description: 'Learn version control with Git and collaboration with GitHub',
    slug: 'git-github',
    href: '/git-github',
    icon: GitBranch,
    gradient: 'from-cobalt-500 to-sage-500',
    bgColor: 'bg-cobalt-50 dark:bg-cobalt-950/30',
    borderColor: 'border-cobalt-200 dark:border-cobalt-800',
    iconBg: 'bg-cobalt-100 dark:bg-cobalt-900/50',
    tag: 'Essential',
    tagColor:
      'bg-sage-100 dark:bg-sage-900/40 text-sage-700 dark:text-sage-300',
  },
  {
    title: 'App Builder',
    description:
      'Build and deploy small web apps and APIs with Claude as your co-developer',
    slug: 'app-builder',
    href: '/app-builder',
    icon: Hammer,
    gradient: 'from-plum-500 to-primary-500',
    bgColor: 'bg-plum-50 dark:bg-plum-950/30',
    borderColor: 'border-plum-200 dark:border-plum-800',
    iconBg: 'bg-plum-100 dark:bg-plum-900/50',
    tag: 'Hands-On',
    tagColor:
      'bg-plum-100 dark:bg-plum-900/40 text-plum-700 dark:text-plum-300',
  },
  {
    title: 'Automation',
    description:
      'Create scripts and workflows to automate repetitive tasks with Claude',
    slug: 'automation',
    href: '/automation',
    icon: Zap,
    gradient: 'from-amber-500 to-primary-500',
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    borderColor: 'border-amber-200 dark:border-amber-800',
    iconBg: 'bg-amber-100 dark:bg-amber-900/50',
    tag: 'Practical',
    tagColor:
      'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  },
  {
    title: 'AI Agents',
    description:
      'Build autonomous agents that can reason, plan, and take actions',
    slug: 'agents',
    href: '/agents',
    icon: Brain,
    gradient: 'from-sage-500 to-cobalt-500',
    bgColor: 'bg-sage-50 dark:bg-sage-950/30',
    borderColor: 'border-sage-200 dark:border-sage-800',
    iconBg: 'bg-sage-100 dark:bg-sage-900/50',
    tag: 'Advanced',
    tagColor:
      'bg-sage-100 dark:bg-sage-900/40 text-sage-700 dark:text-sage-300',
  },
  {
    title: 'MCP Integration',
    description:
      'Connect Claude to databases, APIs, and external tools with Model Context Protocol',
    slug: 'mcp',
    href: '/mcp',
    icon: Server,
    gradient: 'from-plum-500 to-cobalt-500',
    bgColor: 'bg-plum-50 dark:bg-plum-950/30',
    borderColor: 'border-plum-200 dark:border-plum-800',
    iconBg: 'bg-plum-100 dark:bg-plum-900/50',
    tag: 'New',
    tagColor:
      'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300',
  },
  {
    title: 'Advanced Topics',
    description:
      'Best practices, skills, plugins and hooks, and power features for daily use',
    slug: 'advanced-topics',
    href: '/advanced-topics',
    icon: Settings,
    gradient: 'from-ink-500 to-cobalt-500',
    bgColor: 'bg-ink-50 dark:bg-ink-950/30',
    borderColor: 'border-ink-200 dark:border-ink-800',
    iconBg: 'bg-ink-100 dark:bg-ink-800',
    tag: 'Advanced',
    tagColor:
      'bg-sage-100 dark:bg-sage-900/40 text-sage-700 dark:text-sage-300',
  },
]

const tools = [
  {
    title: 'CLAUDE.md Generator',
    description:
      'Create customized CLAUDE.md files for your projects with our interactive form.',
    href: '/tools/claude-md-generator',
    icon: Settings,
    features: [
      'Project type templates',
      'Framework-specific configs',
      'One-click copy',
    ],
  },
  {
    title: 'Slash Commands Library',
    description:
      'Browse and copy ready-to-use slash commands for common development tasks.',
    href: '/tools/slash-commands',
    icon: Keyboard,
    features: ['12+ production commands', 'Search & filter', 'Usage examples'],
  },
  {
    title: 'MCP Explorer',
    description:
      'Discover and browse MCP servers to extend Claude Code with external tools and data.',
    href: '/tools/mcp-explorer',
    icon: Server,
    features: ['Server catalog', 'Install commands', 'Use case guides'],
  },
  {
    title: 'Cheatsheets',
    description:
      'Quick-reference cheatsheets for Claude Code, Git, Python, and more.',
    href: '/tools/cheatsheets',
    icon: Code2,
    features: ['Copy-paste commands', 'Organized by topic', 'Print-friendly'],
  },
]

export default function Home() {
  const faqSchema = generateFAQSchema(faqs)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <main className="relative">
        {/* Hero Section */}
        <section className="relative">
          <div className="mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pb-20 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
              {/* Left column: the claim, set in the machine's voice. */}
              <div>
                <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tighter text-ink-900 dark:text-paper-50 sm:text-5xl">
                  Learn Claude Code
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-300 sm:text-xl">
                  Step-by-step tutorials for VS Code, Git, Python and R.{' '}
                  <span className="font-medium text-ink-900 dark:text-paper-50">
                    No experience required.
                  </span>
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/start-here"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink-900 px-6 py-3.5 text-base font-semibold text-paper-50 transition-colors hover:bg-ink-800 active:scale-[0.99] dark:bg-paper-50 dark:text-ink-900 dark:hover:bg-paper-200"
                  >
                    <Play className="h-4 w-4" />
                    Start the first lesson
                  </Link>
                  <Link
                    href="/git-github"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink-200 px-6 py-3.5 text-base font-semibold text-ink-900 transition-colors hover:border-ink-300 hover:bg-ink-50 dark:border-ink-700 dark:text-paper-50 dark:hover:border-ink-600 dark:hover:bg-ink-800"
                  >
                    <GitBranch className="h-4 w-4" />
                    Git &amp; GitHub
                  </Link>
                </div>
              </div>

              {/* Right column: the subject itself, rather than a description of it. */}
              <HeroTerminal />
            </div>
          </div>
        </section>

        {/* Learning Tracks Section */}
        <section id="tracks" className="relative scroll-mt-20 pb-24 pt-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section header */}
            <div className="mb-12 max-w-2xl border-t border-ink-200 pt-8 dark:border-ink-800">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50 sm:text-3xl">
                Choose a track
              </h2>
              <p className="mt-3 text-lg text-ink-600 dark:text-ink-300">
                Every track starts from zero and ends with something you built.
                Take them in order or jump to the one your work needs.
              </p>
            </div>

            {/* A numbered list, not a card grid: these tracks are a path with
                an order, so the numbers carry information rather than decorate. */}
            <ol className="border-t border-ink-200 dark:border-ink-800">
              {learningTracks.map((track, i) => {
                const Icon = track.icon
                // Duration and readiness come from the MDX content, so a row can
                // never advertise a track that has not been written yet.
                const stats = getTrackStats(track.slug)
                return (
                  <li key={track.title}>
                    <Link
                      href={track.href}
                      className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1 border-b border-ink-200 py-6 transition-colors hover:bg-paper-100 dark:border-ink-800 dark:hover:bg-ink-900/60 sm:grid-cols-[auto_minmax(0,14rem)_1fr_auto] sm:gap-x-8"
                    >
                      <span className="select-none font-mono text-sm tabular-nums text-ink-600 transition-colors group-hover:text-primary-700 dark:text-ink-300 dark:group-hover:text-primary-400">
                        {String(i + 1).padStart(2, '0')}
                      </span>

                      <span className="flex items-center gap-2.5 font-display text-lg font-medium tracking-tight text-ink-900 dark:text-paper-50">
                        <Icon
                          className="h-4 w-4 shrink-0 text-ink-400 dark:text-ink-500"
                          aria-hidden="true"
                        />
                        {track.title}
                      </span>

                      <span className="col-start-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300 sm:col-start-3">
                        {track.description}
                      </span>

                      <span className="col-start-2 font-mono text-xs text-ink-600 dark:text-ink-300 sm:col-start-4 sm:justify-self-end">
                        {stats.available ? stats.durationLabel : 'Coming soon'}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* Tools Section */}
        <section className="relative py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section header */}
            <div className="mb-12 max-w-2xl border-t border-ink-200 pt-8 dark:border-ink-800">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 dark:text-paper-50 sm:text-3xl">
                Tools
              </h2>
              <p className="mt-3 text-lg text-ink-600 dark:text-ink-300">
                Write a CLAUDE.md, find an MCP server, look up a slash command.
                Nothing to install and nothing to sign up for.
              </p>
            </div>

            {/* Tools grid */}
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 dark:border-ink-800 dark:bg-ink-800 md:grid-cols-2">
              {tools.map((tool) => {
                const Icon = tool.icon
                return (
                  <Link
                    key={tool.title}
                    href={tool.href}
                    className="group flex flex-col bg-paper-50 p-8 transition-colors hover:bg-paper-100 dark:bg-ink-950 dark:hover:bg-ink-900"
                  >
                    <Icon
                      className="mb-5 h-5 w-5 text-primary-700 dark:text-primary-400"
                      aria-hidden="true"
                    />

                    <h3 className="mb-2 font-display text-lg font-medium tracking-tight text-ink-900 dark:text-paper-50">
                      {tool.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                      {tool.description}
                    </p>

                    {/* The card is the link, so it needs no "Try it now" line
                        under it; the features are what the reader is deciding on. */}
                    <ul className="mt-auto space-y-1.5">
                      {tool.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-baseline gap-2.5 font-mono text-xs text-ink-600 dark:text-ink-300"
                        >
                          <span
                            aria-hidden="true"
                            className="text-ink-300 dark:text-ink-600"
                          >
                            &#8212;
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </Link>
                )
              })}
            </div>

            {/* Link to all resources */}
            <div className="mt-10 text-center">
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 transition-colors hover:text-primary-700 dark:text-ink-300 dark:hover:text-primary-400"
              >
                Browse all resources
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-16 dark:bg-ink-800 sm:px-16 sm:py-20">
              <div className="relative mx-auto max-w-2xl text-center">
                <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Install it and run one command
                </h2>
                <p className="mb-10 text-lg text-ink-300">
                  The first lesson takes about ten minutes and ends with Claude
                  reading a project of yours.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link
                    href="/start-here"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-ink-900 shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
                  >
                    Start the first lesson
                  </Link>
                  <Link
                    href="/#tracks"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-ink-600 px-8 py-4 text-base font-semibold text-white transition-all hover:border-ink-500 hover:bg-ink-800"
                  >
                    View all tracks
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
