import { TagList } from '@/components/tag-list'
import type { SiteContent } from '@/content/types'

/**
 * The cases, one card each. The three parts are a definition list with the label in its own
 * column, so a reader can scan straight to "what changed" without parsing a paragraph.
 */
export function CaseList({ cases }: { cases: SiteContent['cases'] }) {
  const parts = ['problem', 'solution', 'outcome'] as const

  return (
    <ul className="space-y-6">
      {cases.entries.map((entry) => (
        <li key={entry.title}>
          <article className="rounded-xl border border-border bg-bg-surface p-6 md:p-7">
            <header className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg leading-snug font-semibold text-fg-primary">{entry.title}</h3>
              <span className="shrink-0 text-xs font-semibold tracking-wide text-fg-muted">
                {entry.period}
              </span>
            </header>

            <dl className="mt-5 space-y-4">
              {parts.map((part) => (
                <div key={part} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                  <dt className="text-xs leading-6 font-semibold tracking-wide text-fg-muted uppercase">
                    {cases.labels[part]}
                  </dt>
                  <dd className="text-sm leading-relaxed">{entry[part]}</dd>
                </div>
              ))}
            </dl>

            <TagList tags={entry.tags} />
          </article>
        </li>
      ))}
    </ul>
  )
}
