import { ptBR } from '@/content/pt-BR'
import { OG_SIZE, renderShareCard } from '@/lib/og-image'

/** Share card of the Portuguese home page, served at /opengraph-image. Pages below it inherit it. */
export const alt = `${ptBR.hero.name}, ${ptBR.hero.role}`
export const size = OG_SIZE
export const contentType = 'image/png'
// Rendered once at build time. Under `output: 'export'` the route has to say so, or the build stops.
export const dynamic = 'force-static'

export default function Image() {
  return renderShareCard(ptBR)
}
