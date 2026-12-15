export const SITE = 'Deeter Cesler'
export const SITE_URL = 'https://www.deetercesler.com'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-card.png`
// Animated version of og-card.png, rendered from scripts/og-video.html.
export const DEFAULT_OG_VIDEO = { url: `${SITE_URL}/og-video.mp4`, type: 'video/mp4', width: 1200, height: 630 }
export const DEFAULT_DESCRIPTION = 'Personal site of Deeter Cesler, product engineer and copywriter. Selected work, side projects, and writing on shipping software.'

const HOME_TITLE = `${SITE} | Product Engineer & Copywriter`

export const ROUTE_SEO = {
  '/': {
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/blog': {
    title: `Writing | ${SITE}`,
    description: 'Essays and notes on software, shipping, and side projects by Deeter Cesler.',
  },
  '/blog/death-of-the-developer-ego': {
    title: `Death of the Developer Ego | ${SITE}`,
    description: 'AI writes better code than any developer. What is left for developers is business judgment, taste, and stacking skills outside the code silo.',
  },
  '/blog/junior': {
    title: `6 Ways to De-Junior Your Code | ${SITE}`,
    description: 'Six small habits that quietly separate junior code from senior code.',
  },
  '/blog/senior': {
    title: `3 Ways a Senior Thinks | ${SITE}`,
    description: 'How a senior engineer reasons about scope, risk, and the code they choose not to write.',
  },
  '/blog/security': {
    title: `8 Security Principles Every Software Dev Should Know | ${SITE}`,
    description: 'A grounded introduction to the security principles every working developer should have in their head.',
  },
  '/blog/startups-vs-big-tech': {
    title: `Working at Big Tech vs Startups | ${SITE}`,
    description: 'What actually differs between big tech and startup engineering, beyond the cliches.',
  },
  '/blog/immutability': {
    title: `Immutability in JavaScript | ${SITE}`,
    description: 'Why immutability matters in JavaScript and how to write code that leans into it.',
  },
  '/blog/bdd': {
    title: `Intro to Behavior-Driven Development | ${SITE}`,
    description: 'A practical introduction to behavior-driven development for working software teams.',
  },
  '/blog/tdd': {
    title: `Use TDD for Faster Development | ${SITE}`,
    description: 'Test-driven development as a speed tool, not a ceremony.',
  },
  '/blog/looping': {
    title: `Looping in JavaScript | ${SITE}`,
    description: 'When to use map, filter, reduce, forEach, and plain for loops in JavaScript.',
  },
  '/blog/bootstrap-flexbox-css-grid': {
    title: `Bootstrap vs Flexbox vs CSS Grid | ${SITE}`,
    description: 'Bootstrap, Flexbox, and CSS Grid each solve different layout problems. A guide to picking the right one.',
  },
  '/work': {
    title: `Work | ${SITE}`,
    description: 'Selected work, products, and side projects by Deeter Cesler.',
  },
  '/dungeon': {
    title: `Dungeon | ${SITE}`,
    description: 'A small browser dungeon game, built in vanilla JS.',
  },
  '/war': {
    title: `Pick your war | ${SITE}`,
    description: 'Answer a few odd questions and get assigned a war from history.',
  },
  '/slop': {
    title: `Slop Bin | ${SITE}`,
    description: 'A bin of half-baked experiments, prototypes, and one-off ideas.',
  },
  '/now': {
    title: `Now | ${SITE}`,
    description: 'What Deeter is focused on right now, updated periodically.',
  },
  '/psychedelic': {
    title: `Psychedelic | ${SITE}`,
    description: 'An ambient visual experiment.',
  },
  '/privacy': {
    title: `Privacy | ${SITE}`,
    description: 'How analytics work on deetercesler.com.',
  },
  '/harmonize/privacy': {
    title: `Harmonize Privacy | ${SITE}`,
    description: 'Privacy policy for the Harmonize iOS app.',
  },
  '/norse/privacy': {
    title: `Norse Flashcards Privacy | ${SITE}`,
    description: 'Privacy policy for the Norse Flashcards iOS app.',
  },
  '/artweek/privacy': {
    title: `Miami Art Week Guide Privacy | ${SITE}`,
    description: 'Privacy policy for the Miami Art Week Guide iOS app.',
  },
  '/cherry/privacy': {
    title: `Cherry Privacy | ${SITE}`,
    description: 'Privacy policy for the Cherry iOS app.',
  },
  '/cherry/support': {
    title: `Cherry Support | ${SITE}`,
    description: 'Help and contact for the Cherry iOS app.',
  },
  '/notfound': {
    title: `Not Found | ${SITE}`,
    description: 'The page you are looking for does not exist.',
  },
}

// Routes intentionally kept out of the sitemap: the 404 and app-specific
// privacy policies. Everything else in ROUTE_SEO is indexable content.
export const SITEMAP_EXCLUDE = new Set([
  '/notfound',
  '/norse/privacy',
  '/harmonize/privacy',
  '/artweek/privacy',
  '/cherry/privacy',
  '/cherry/support',
])

// Last-modified date per route (YYYY-MM-DD) for the sitemap. Routes missing
// here fall back to the build date, so a newly added page still gets listed
// even if you forget to add it here. Update when a page's content changes.
export const LASTMOD = {
  '/': '2026-10-25',
  '/blog': '2026-09-30',
  '/blog/death-of-the-developer-ego': '2026-09-30',
  '/blog/junior': '2022-08-17',
  '/blog/senior': '2022-10-06',
  '/blog/security': '2022-08-31',
  '/blog/startups-vs-big-tech': '2022-04-02',
  '/blog/immutability': '2025-04-09',
  '/blog/bdd': '2025-04-09',
  '/blog/tdd': '2025-04-16',
  '/blog/looping': '2025-04-09',
  '/blog/bootstrap-flexbox-css-grid': '2025-04-09',
  '/work': '2026-11-02',
  '/dungeon': '2026-09-25',
  '/war': '2026-12-15',
  '/slop': '2026-09-18',
  '/now': '2026-11-02',
  '/psychedelic': '2026-05-23',
  '/privacy': '2026-05-24',
}

export function getRouteSeo(pathname) {
  return ROUTE_SEO[pathname] || {
    title: `Not Found | ${SITE}`,
    description: 'The page you are looking for does not exist.',
  }
}

// Blog post routes; each gets a generated share card at /og/<slug>.png.
export const BLOG_POSTS = Object.keys(ROUTE_SEO).filter((p) => p.startsWith('/blog/'))

export function ogImagePath(pathname) {
  return `/og/${pathname.split('/').pop()}.png`
}
