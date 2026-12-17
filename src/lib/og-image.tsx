import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import type { SiteContent } from '@/content/types'
import { SITE } from '@/lib/site'

/**
 * The share card of the home page, one per language, rendered to PNG at build time.
 *
 * The image is drawn by Satori, which reads inline styles and knows nothing of Tailwind or CSS
 * custom properties. Rather than copy the palette here, the light theme is read out of
 * src/styles/globals.css, so the card cannot drift from the site and the rule that colours live in
 * that one file still holds.
 */

export const OG_SIZE = { width: 1200, height: 630 }

const TOKENS = ['bg-surface', 'fg-primary', 'fg-secondary', 'fg-muted', 'border'] as const
type Token = (typeof TOKENS)[number]

async function lightTokens(): Promise<Record<Token, string>> {
  const css = await readFile(join(process.cwd(), 'src/styles/globals.css'), 'utf8')
  // The first :root block is the light theme; the dark one is nested in a media query below it.
  const root = css.match(/:root\s*\{([^}]*)\}/)?.[1] ?? ''
  const tokens = {} as Record<Token, string>
  for (const token of TOKENS) {
    const value = root.match(new RegExp(`--${token}:\\s*([^;]+);`))?.[1]?.trim()
    if (!value)
      throw new Error(`Share card: --${token} not found in the :root block of globals.css`)
    tokens[token] = value
  }
  return tokens
}

/** Satori takes WOFF but not WOFF2, which is why the .woff files are the ones read. */
async function inter(weight: 400 | 700) {
  const file = `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`
  return {
    name: 'Inter',
    data: await readFile(join(process.cwd(), file)),
    weight,
    style: 'normal' as const,
  }
}

export async function renderShareCard(content: SiteContent) {
  const [color, regular, bold] = await Promise.all([lightTokens(), inter(400), inter(700)])

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 88,
        backgroundColor: color['bg-surface'],
        fontFamily: 'Inter',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2, color: color['fg-primary'] }}
        >
          {content.hero.name}
        </div>
        <div style={{ marginTop: 12, fontSize: 40, fontWeight: 700, color: color['fg-primary'] }}>
          {content.hero.role}
        </div>
        <div
          style={{
            marginTop: 36,
            maxWidth: 900,
            fontSize: 36,
            lineHeight: 1.4,
            color: color['fg-secondary'],
          }}
        >
          {content.hero.tagline}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          paddingTop: 28,
          borderTop: `2px solid ${color.border}`,
          fontSize: 28,
          color: color['fg-muted'],
        }}
      >
        {new URL(SITE.url).host}
      </div>
    </div>,
    { ...OG_SIZE, fonts: [regular, bold] },
  )
}
