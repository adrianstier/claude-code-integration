import { Metadata } from 'next'
import Link from 'next/link'
import { Sparkles, ArrowLeft, ExternalLink } from 'lucide-react'
import { siteConfig } from '@/lib/metadata'
import NewsletterSignup from '@/components/NewsletterSignup'

export const metadata: Metadata = {
  title: "What's New in Claude Code — Changes That Matter",
  description:
    'A plain-English digest of recent Claude Code releases: what changed, and what it actually means for how you work. Updated as new versions ship.',
  keywords: [
    'Claude Code changelog',
    "Claude Code what's new",
    'Claude Code updates',
    'Claude Code new features',
    'Claude Code release notes',
    'Claude Code version history',
  ],
  openGraph: {
    title: "What's New in Claude Code | Claude Code Learning Hub",
    description:
      'A plain-English digest of recent Claude Code releases and what they mean for your workflow.',
    url: `${siteConfig.url}/whats-new`,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "What's New in Claude Code",
    description:
      'What changed in recent Claude Code releases, and what it means for how you work.',
  },
  alternates: { canonical: `${siteConfig.url}/whats-new` },
}

/**
 * Each entry is our own summary of a change plus, more importantly, what it
 * changes about the way you work. Anthropic's changelog says what shipped;
 * this says whether you should care.
 */
interface Change {
  title: string
  category: 'config' | 'workflow' | 'safety' | 'extend' | 'models'
  what: string
  meaning: string
  href?: string
  hrefLabel?: string
}

const CATEGORY_LABEL: Record<Change['category'], string> = {
  config: 'Configuration',
  workflow: 'Everyday workflow',
  safety: 'Permissions & safety',
  extend: 'Extending Claude Code',
  models: 'Models & effort',
}

const CATEGORY_STYLE: Record<Change['category'], string> = {
  config:
    'bg-cobalt-100 text-cobalt-800 dark:bg-cobalt-900/50 dark:text-cobalt-200',
  workflow: 'bg-sage-100 text-sage-800 dark:bg-sage-900/50 dark:text-sage-200',
  safety:
    'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200',
  extend: 'bg-plum-100 text-plum-800 dark:bg-plum-900/50 dark:text-plum-200',
  models:
    'bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-200',
}

const CHANGES: Change[] = [
  {
    title: 'easel draws charts automatically, built in',
    category: 'extend',
    what: "Claude Code now ships with easel, a built-in mod that draws a chart when you ask for one, and under MCP metrics results, on Pro and Max plans -- and on Team and Enterprise where it's available -- on macOS and Linux.",
    meaning:
      "Ask for a visualization of some data and you may get an actual chart back with no setup on your end. If you'd rather it stayed out of the way, turn automatic charts off in /config.",
  },
  {
    title: 'Scheduled tasks and /loop now run for up to 30 days',
    category: 'workflow',
    what: 'A recurring scheduled task or /loop keeps running for up to 30 days now, instead of 7, as long as its session stays alive -- and Claude Code tells you when one is about to expire. Tasks you scheduled before this release are still on the old 7-day clock.',
    meaning:
      "If you lean on /loop for ongoing monitoring or automation, it now survives nearly a month unattended instead of a week. Recreate anything you scheduled earlier if you want it on the longer runway.",
    href: '/advanced-topics/productivity-features',
    hrefLabel: 'Scheduling tasks with /loop',
  },
  {
    title: '/code-review now splits bugs from cleanup, and labels severity',
    category: 'workflow',
    what: "/code-review on most models no longer reports reuse, simplification or efficiency suggestions -- it sticks to bugs and CLAUDE.md violations, tags each one Important, Pre-existing or Nit, and ends with a suggested fix. A new /simplify command covers the cleanup findings /code-review used to include.",
    meaning:
      "If you relied on /code-review for both correctness and quality nits, you now run two commands instead of one -- /code-review for bugs, /simplify for everything else. The trade-off is a shorter, more scannable report from each.",
  },
  {
    title: 'Auto mode now covers Opus 4.6 and Sonnet 4.6 on third-party platforms',
    category: 'safety',
    what: "Auto mode -- Claude Code's lighter-touch permission mode -- now works for Opus 4.6 and Sonnet 4.6 on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry and the Claude apps gateway. An interactive session on one of those that hasn't picked a permission mode now starts in auto mode instead of asking before every action.",
    meaning:
      "If you run Claude Code through one of these providers on a 4.6-generation model, expect fewer permission prompts by default from now on. Set disableAutoMode if you'd rather every session start in full manual mode.",
    href: '/advanced-topics/best-practices',
    hrefLabel: 'Configuring permissions',
  },
  {
    title: 'Shell start-up files can now run before you approve the command',
    category: 'safety',
    what: "To shave time off your first Bash command, Claude Code may now start running your shell's start-up files -- .bashrc, .zshrc, and the like -- before you've actually approved the command, and they keep running even if you end up declining it.",
    meaning:
      "If those files have side effects you don't want firing on a command you haven't approved yet, set CLAUDE_CODE_DISABLE_SHELL_HEAD_START=1 to turn this off. Otherwise you'll just notice your first command each session responding faster.",
  },
  {
    title: 'Sandboxed Bash commands now ask for permission by default',
    category: 'safety',
    what: "Bash commands that ran inside Claude Code's command sandbox used to execute without a prompt, since the sandbox itself was treated as the safety boundary. They now go through the normal permission flow like any other command.",
    meaning:
      "If you turned on sandboxing specifically to get hands-off, no-prompt execution, that stops working after this update -- set sandbox.autoAllowBashIfSandboxed: true to keep the old behavior. If you wanted the sandbox as a second layer behind real permission prompts, there's nothing to change.",
    href: '/advanced-topics/best-practices',
    hrefLabel: 'Configuring permissions',
  },
  {
    title: "Scheduled tasks and /loop now ask before running a skill with its own hooks",
    category: 'safety',
    what: 'A scheduled task or /loop run used to execute a skill that declares allowed-tools or hooks without pausing to ask. It now stops to ask first, the same way an interactive session would.',
    meaning:
      "If any of your unattended /loop runs or scheduled tasks invoke a skill like that, they'll now stall waiting for an answer nobody is there to give. Add Skill(name) to permissions.allow for that skill so the run keeps going unattended.",
    href: '/advanced-topics/productivity-features',
    hrefLabel: 'Scheduling tasks with /loop',
  },
  {
    title: 'Code Mode lets Claude write JavaScript to call its tools',
    category: 'extend',
    what: "Code Mode is a new experimental, opt-in mode where Claude calls its tools by writing and running a JavaScript script, instead of making one tool call at a time. It's off by default and switched on per organization.",
    meaning:
      "This targets complex, multi-step tool use -- chaining several tool calls together in one script rather than a back-and-forth sequence of individual calls. Nothing changes for you unless you or your organization turns it on.",
  },
  {
    title: 'Fable 5.2 is now the default Fable model',
    category: 'models',
    what: 'Claude Fable 5.2 (claude-fable-5-2) ships with a 1M-token context window and new per-token pricing, and existing Fable 5.1 picks move onto it automatically -- right away on Pro and Max, and on Team or Enterprise plans once the organization allows it.',
    meaning:
      "If you use Fable, you don't need to do anything -- you're carried onto the newer model and its larger context window. If you specifically relied on Fable 5.1's behavior, run /model claude-fable-5-1 to switch back.",
  },
  {
    title: 'MCP tool calls that run as tasks now move to the background automatically',
    category: 'workflow',
    what: "When an MCP server marks a tool call as a task -- its way of flagging a long-running job -- Claude Code in the terminal now moves it to the background right away and tells Claude the result once it finishes, instead of the turn sitting frozen on that one call. CLAUDE_CODE_DISABLE_MCP_TASK_BACKGROUND brings back the old wait-in-place behavior if you need it.",
    meaning:
      "If you connect MCP servers that kick off slow jobs -- a long query, a build, a deploy -- Claude Code no longer stalls on that single call, and you can keep giving it instructions while the job runs. You don't need to change anything to get this; it only kicks in for servers that actually declare tasks, and the environment variable exists for scripts that depended on the old blocking behavior.",
  },
  {
    title: 'permissions.denyInsteadOfPrompting skips the prompt and just says no',
    category: 'safety',
    what: 'A new permissions.denyInsteadOfPrompting setting changes what happens when a tool call would normally stop and wait for your permission decision: Claude Code denies the call outright and lets the turn continue, instead of showing a prompt. It applies in terminal sessions, subagents and teammates.',
    meaning:
      "This is for unattended or semi-unattended runs -- a scripted session, a background subagent -- where no one is actually there to answer a prompt, and you'd rather Claude route around a blocked action than hang waiting on an answer that will never come. It's off by default, and turning it on is a real tradeoff: some actions you'd normally approve by hand now get silently refused instead.",
    href: '/advanced-topics/best-practices',
    hrefLabel: 'Configuring permissions',
  },
  {
    title: 'Claude Code no longer auto-installs the IDE extension from inside the IDE terminal',
    category: 'workflow',
    what: "Starting Claude Code from a terminal inside VS Code or another supported editor used to install or update that editor's Claude Code extension on your behalf. It no longer does -- manage the extension yourself from the editor's extensions view, or run /ide from a terminal outside the editor.",
    meaning:
      "If you prefer the terminal workflow and never wanted the extension added, nothing will quietly install it anymore. If you do want the editor integration -- inline diffs, the sidebar panel -- you now add or update it the normal way through the Extensions panel, rather than it happening automatically the first time you ran claude inside an integrated terminal.",
    href: '/start-here/platforms',
    hrefLabel: 'Choosing where to run Claude Code',
  },
  {
    title: 'Claude Code now checks before a tool call can send your account email to the network',
    category: 'safety',
    what: "A new check asks for your approval before a web or shell tool call is allowed to send your account's email address out over the network -- for example, a script that would tuck it into a header, URL, or request body.",
    meaning:
      "This closes a quiet way a page or API could end up with your email without you noticing: a tool that wants to use it now has to ask first, the same way Claude Code already asks before running a risky command. You'll only see this as a one-off prompt the first time something actually tries it -- there's no setting to turn on.",
  },
  {
    title: 'Fast mode for Opus 4.8 is being retired',
    category: 'models',
    what: 'Fast mode for Opus 4.8 is deprecated as of October 30, 2026 and will be removed on November 30, 2026. After that date, a fast-mode request on Opus 4.8 returns an error instead of quietly falling back to standard Opus 4.8.',
    meaning:
      "If you've leaned on Opus 4.8 fast mode for the speed, move to Opus 5.5 before the end of November -- it's the model that keeps that speedup. Switching now beats discovering the hard error after removal day.",
  },
]

export default function WhatsNewPage() {
  const byCategory = CHANGES.reduce(
    (acc, c) => {
      ;(acc[c.category] ||= []).push(c)
      return acc
    },
    {} as Record<Change['category'], Change[]>
  )
  const categories = Object.keys(byCategory) as Change['category'][]

  return (
    <div className="min-h-screen bg-paper-50 dark:bg-ink-950">
      <div className="border-b border-ink-100 bg-white dark:border-ink-800 dark:bg-ink-900">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-ink-600 hover:text-primary-700 dark:text-ink-300 dark:hover:text-primary-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mb-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/50">
              <Sparkles className="h-6 w-6 text-primary-700 dark:text-primary-400" />
            </div>
            <h1 className="text-3xl font-bold text-ink-900 dark:text-paper-50">
              What&apos;s New in Claude Code
            </h1>
          </div>

          <p className="max-w-2xl text-lg text-ink-600 dark:text-ink-300">
            Claude Code ships constantly, and the official release notes are
            written for people who already know what every line refers to. This
            page covers the changes worth knowing about and, for each one, what
            it changes about the way you work.
          </p>

          <p className="mt-4 text-sm text-ink-600 dark:text-ink-300">
            Covering releases through <strong>2.1.330</strong> · last reviewed{' '}
            <time dateTime="2026-11-23">23 November 2026</time> ·{' '}
            <a
              href="https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary-700 underline underline-offset-2 dark:text-primary-400"
            >
              official changelog
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {categories.map((cat) => (
          <section key={cat} className="mb-12">
            <h2
              id={cat}
              className="mb-6 scroll-mt-24 text-xl font-bold text-ink-900 dark:text-paper-50"
            >
              {CATEGORY_LABEL[cat]}
            </h2>

            <div className="space-y-4">
              {byCategory[cat].map((c) => (
                <article
                  key={c.title}
                  className="rounded-xl border border-ink-100 bg-white p-6 dark:border-ink-800 dark:bg-ink-900"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-paper-50">
                      {c.title}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_STYLE[c.category]}`}
                    >
                      {CATEGORY_LABEL[c.category]}
                    </span>
                  </div>

                  <p className="mb-3 text-ink-600 dark:text-ink-300">
                    {c.what}
                  </p>

                  <p className="border-l-2 border-primary-400 pl-4 text-ink-700 dark:text-ink-200">
                    <strong className="font-semibold">What it means: </strong>
                    {c.meaning}
                  </p>

                  {c.href && (
                    <Link
                      href={c.href}
                      className="mt-4 inline-block text-sm font-medium text-primary-700 hover:underline dark:text-primary-400"
                    >
                      {c.hrefLabel} →
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}

        <div className="rounded-xl border border-ink-100 bg-white p-8 dark:border-ink-800 dark:bg-ink-900">
          <h2 className="mb-2 font-display text-xl font-bold text-ink-900 dark:text-paper-50">
            Get this as it happens
          </h2>
          <p className="mb-6 text-ink-600 dark:text-ink-300">
            We read the release notes so you don&apos;t have to, and send a
            short digest when something actually changes how you work. No
            release-note dumps.
          </p>
          <NewsletterSignup />
        </div>
      </div>
    </div>
  )
}
