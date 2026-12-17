import { TagList } from '@/components/tag-list'
import type { ProjectEntry } from '@/content/types'

/**
 * Open source as a grid of cards, each a single link to where the work can be checked. Two
 * columns only where the reading column is wide enough for them, which is not the case between
 * `lg` and `xl`, where the sticky column takes half the screen.
 */
export function OpenSourceGrid({ entries }: { entries: ProjectEntry[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {entries.map((entry) => (
        <li key={entry.name}>
          <a
            href={entry.url}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col rounded-xl border border-border p-5 transition-colors hover:border-fg-muted hover:bg-bg-hover"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base leading-snug font-medium text-fg-primary">{entry.name}</h3>
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="mt-1 h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg-primary motion-reduce:transition-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {entry.metric ? (
              <p className="mt-1 text-sm font-semibold text-fg-primary">{entry.metric}</p>
            ) : null}
            <p className="mt-3 flex-1 text-sm leading-normal">{entry.description}</p>
            <TagList tags={entry.tags} />
          </a>
        </li>
      ))}
    </ul>
  )
}
