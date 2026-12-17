import { en } from '@/content/en'
import { OG_SIZE, renderShareCard } from '@/lib/og-image'

/** Share card of the English home page, served at /en/opengraph-image. Pages below it inherit it. */
export const alt = `${en.hero.name}, ${en.hero.role}`
export const size = OG_SIZE
export const contentType = 'image/png'
// Rendered once at build time. Under `output: 'export'` the route has to say so, or the build stops.
export const dynamic = 'force-static'

export default function Image() {
  return renderShareCard(en)
}
