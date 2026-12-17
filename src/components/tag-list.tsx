export function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null

  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-accent-subtle px-3 py-1 text-xs leading-5 font-medium text-fg-primary"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
