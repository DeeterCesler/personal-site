import Page from '@/FUN/war'
import { buildMetadata } from '@/seo/metadata'
import { WARS, warBySlug } from '@/seo/wars'

// A shareable result: /war/<slug> shows the quiz, and its link preview shows
// the war the sharer was assigned. Canonical points at /war so search engines
// treat these as one page.
export const dynamicParams = false

export function generateStaticParams() {
  return WARS.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const war = warBySlug(slug)
  const meta = buildMetadata('/war', {
    title: `Assigned: ${war.name}`,
    description: 'Answer a few questions. Get deployed.',
    image: `/og/war/${slug}.png`,
  })
  return { ...meta, openGraph: { ...meta.openGraph, url: `/war/${slug}` }, robots: { index: false } }
}

export default function Route() {
  return <Page />
}
