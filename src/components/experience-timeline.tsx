import { TagList } from '@/components/tag-list'
import type { ExperienceEntry } from '@/content/types'
import { cn } from '@/lib/utils'

/**
 * Work history as a vertical timeline, most recent first. The first marker is filled and the others are
 * rings: it is the role held today, which is the one thing a reader looks for in a timeline.
 */
export function ExperienceTimeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ol className="ml-1 border-l border-border">
      {entries.map((entry, index) => (
        <li key={`${entry.period}-${entry.title}`} className="relative pb-12 pl-8 last:pb-0">
          <span
            aria-hidden="true"
            className={cn(
              'absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full border-[1.5px] ring-4 ring-bg-base',
              index === 0 ? 'border-fg-primary bg-fg-primary' : 'border-fg-muted bg-bg-base',
            )}
          />

          <p className="text-xs font-semibold tracking-wide text-fg-muted uppercase">
            {entry.period}
          </p>
          <h3 className="mt-1.5 text-base leading-tight font-medium text-fg-primary">
            {entry.title}
            {entry.company ? <span className="text-fg-muted"> · {entry.company}</span> : null}
          </h3>

          {entry.roles ? (
            <ol className="mt-1.5 space-y-0.5">
              {entry.roles.map((role) => (
                <li key={role.role} className="text-sm text-fg-muted">
                  {role.role}, {role.period}
                </li>
              ))}
            </ol>
          ) : null}

          <div className="mt-3 space-y-2">
            {entry.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-sm leading-normal">
                {paragraph}
              </p>
            ))}
          </div>

          <TagList tags={entry.tags} />
        </li>
      ))}
    </ol>
  )
}
