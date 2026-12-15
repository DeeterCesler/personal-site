import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// The war list lives in public/war/quiz.html (the quiz is a standalone page).
// Read it from there at build time so there is one source of truth.
const html = readFileSync(join(process.cwd(), 'public/war/quiz.html'), 'utf8')
const raw = html.match(/const RAW=`([\s\S]*?)`;/)[1]

// Must match slug() in public/war/quiz.html.
export const slugify = (name) =>
  name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Bare years under 1000 ("9", "43–84") read as AD. Same rule as the quiz.
const displayYears = (y) => (!/BC|[a-z]/i.test(y) && parseInt(y, 10) < 1000 ? `AD ${y}` : y)

export const WARS = raw.split('\n').map((line) => {
  const [name, years] = line.split('|')
  return { name, years: displayYears(years), slug: slugify(name) }
})

export const warBySlug = (slug) => WARS.find((w) => w.slug === slug)
