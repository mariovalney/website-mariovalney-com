import type { SiteContent } from '@/content/types'
import { absoluteUrl, LOCALES, SITE } from '@/lib/site'

/**
 * schema.org Person for the home page, in the language of the page.
 *
 * The JSON goes in as a text child, not through dangerouslySetInnerHTML: React writes the text of
 * a <script> without HTML escaping and breaks up a closing </script> inside it, so the output is
 * valid JSON and cannot end the tag early.
 */
export function PersonJsonLd({ content }: { content: SiteContent }) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: content.hero.name,
    jobTitle: content.hero.role,
    url: absoluteUrl(LOCALES[content.locale].path),
    sameAs: SITE.profiles,
  }

  return <script type="application/ld+json">{JSON.stringify(person)}</script>
}
