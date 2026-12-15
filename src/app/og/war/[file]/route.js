import { renderWarOgImage } from '@/seo/warOgImage'
import { WARS, warBySlug } from '@/seo/wars'

// Emits out/og/war/<slug>.png for every war at build time (link previews for /war/<slug>).
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return WARS.map((w) => ({ file: `${w.slug}.png` }))
}

export async function GET(_req, { params }) {
  const { file } = await params
  return renderWarOgImage(warBySlug(file.replace(/\.png$/, '')))
}
