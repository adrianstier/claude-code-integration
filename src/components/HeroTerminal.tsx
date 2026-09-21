'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * The hero's one orchestrated moment.
 *
 * This site teaches a tool whose whole interface is a prompt, and the page that
 * sells it used to open with a gradient headline and a pulsing badge — chrome
 * that would suit any product. So open with the actual thing instead: the four
 * lines it takes to go from nothing to Claude reading your code.
 *
 * It types once on load and then stops. No loop, no replay, nothing else on the
 * page moves. Anyone who has asked for reduced motion gets the finished state
 * immediately, which is the same information without the performance.
 */

interface Line {
  /** Shell prompt, model response, or plain status output. */
  kind: 'command' | 'response' | 'status'
  text: string
}

const SCRIPT: Line[] = [
  { kind: 'command', text: 'npm install -g @anthropic-ai/claude-code' },
  { kind: 'status', text: 'added 1 package in 3s' },
  { kind: 'command', text: 'claude' },
  { kind: 'response', text: 'What would you like to work on?' },
]

/** Characters per second, fast enough to finish before anyone waits on it. */
const TYPE_MS = 22
const LINE_PAUSE_MS = 260

const FULL_LENGTH = SCRIPT.reduce((n, line) => n + line.text.length, 0)

export default function HeroTerminal() {
  // Start finished. Anyone with JS off, or on the server pass, sees the whole
  // sequence rather than an empty box — the content is the point, not the type-on.
  const [typed, setTyped] = useState(FULL_LENGTH)
  const [done, setDone] = useState(true)
  const frame = useRef<number>()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return

    setTyped(0)
    setDone(false)

    let count = 0
    let last = performance.now()
    let pauseUntil = 0

    const step = (now: number) => {
      if (now < pauseUntil) {
        frame.current = requestAnimationFrame(step)
        return
      }
      if (now - last >= TYPE_MS) {
        last = now
        count += 1
        setTyped(count)

        // Breathe at each line break so the sequence reads as four steps
        // rather than one undifferentiated stream of characters.
        let walked = 0
        for (const line of SCRIPT) {
          walked += line.text.length
          if (count === walked) {
            pauseUntil = now + LINE_PAUSE_MS
            break
          }
        }
      }
      if (count >= FULL_LENGTH) {
        setDone(true)
        return
      }
      frame.current = requestAnimationFrame(step)
    }

    frame.current = requestAnimationFrame(step)
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [])

  // Split the running character budget back across the lines.
  let remaining = typed
  const visible = SCRIPT.map((line) => {
    const shown = Math.max(0, Math.min(line.text.length, remaining))
    remaining -= line.text.length
    return { ...line, shown }
  })

  return (
    <div
      className="overflow-hidden rounded-xl border border-ink-700 bg-ink-950 shadow-2xl ring-1 ring-black/5 dark:border-ink-600"
      // The typed-out sequence is decorative duplication of the aria-label
      // below; a screen reader should hear it once, whole, not character by
      // character as state updates land.
      role="img"
      aria-label="A terminal session: install Claude Code with npm, run the claude command, and it asks what you would like to work on."
    >
      <div className="flex flex-col gap-1 px-6 py-7 font-mono text-[13px] leading-[2] sm:px-8 sm:py-8 sm:text-[15px]">
        {visible.map((line, i) => {
          if (line.shown === 0 && !done) return null
          const text = line.text.slice(0, line.shown)
          const isLast = i === visible.length - 1
          const cursorHere = done ? isLast : line.shown < line.text.length

          return (
            <div key={line.text} aria-hidden="true" className="flex gap-2.5">
              {line.kind === 'command' && (
                <span className="select-none text-primary-400">$</span>
              )}
              {line.kind === 'response' && (
                <span className="select-none text-ink-500">&gt;</span>
              )}
              <span
                className={
                  line.kind === 'status'
                    ? 'pl-[18px] text-ink-500'
                    : line.kind === 'response'
                      ? 'text-paper-200'
                      : 'text-paper-50'
                }
              >
                {text}
                {cursorHere && (
                  <span className="ml-0.5 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-primary-400 motion-safe:animate-pulse" />
                )}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
