import { Metadata } from 'next'
import { siteConfig } from '@/lib/metadata'

/**
 * The page itself is a client component and so cannot export metadata. Without
 * this it fell back to the generic tools title and description, which meant it
 * shipped as "Developer Tools" with the site name repeated twice, and shared a
 * description with five unrelated pages.
 */

const description =
  'Five questions that decide whether to build an agent or a plain workflow: how well you can map the decision tree, what a run costs in tokens, where the real bottleneck is, and what a mistake costs.'

export const metadata: Metadata = {
  title: 'Agent or Workflow? A Five-Question Decision Tool',
  description,
  keywords: [
    'AI agent vs workflow',
    'when to build an agent',
    'agent design decision',
    'Claude Code agents',
    'agentic workflow',
  ],
  alternates: { canonical: `${siteConfig.url}/tools/agent-or-workflow` },
  openGraph: {
    title: 'Agent or Workflow? | Claude Code Learning Hub',
    description,
    url: `${siteConfig.url}/tools/agent-or-workflow`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent or Workflow? | Claude Code Learning Hub',
    description:
      'Most things built as agents should have been scripts. Five questions to decide before you write any code.',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
