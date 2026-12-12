/** Generate 1200 × 630 social previews from the same catalogue as the site. */
import satori, { type Font } from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { blogPosts } from '../src/data/blog'
import { postProducts, titleParts } from '../src/data/blog-meta'
import { products } from '../src/data/products'
import en from '../src/locales/en'
import ja from '../src/locales/ja'
import zh from '../src/locales/zh'
import type { BlogPost } from '../src/types/blog'
import type { Locale, Product } from '../src/types/product'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = join(root, 'public/og')
const size = { width: 1200, height: 630 }
const paper = '#faf9f5'
const ink = '#211f1c'
const muted = '#66635d'
const red = '#e24524'

const fontDir = join(root, 'node_modules/@fontsource/noto-sans-sc')
const fonts: Font[] = ([400, 700] as const).map(weight => ({
  name: 'Noto Sans SC',
  weight,
  data: readFileSync(join(fontDir, 'files',
    `noto-sans-sc-chinese-simplified-${weight}-normal.woff`)),
}))

// The main WOFF omits some Japanese kanji (e.g. 賃 and 圏). Satori requests
// missing characters in batches. Load just their local Fontsource subsets.
const fontRanges: Record<string, string> = JSON.parse(readFileSync(join(fontDir, 'unicode.json'), 'utf8'))
async function supplement(_language: string, segment: string): Promise<Font[]> {
  const codes = Array.from(segment, char => char.codePointAt(0)!)
  const extra: Font[] = []
  for (const [subset, ranges] of Object.entries(fontRanges)) {
    const matches = ranges.split(',').some(range => {
      const [start, end = start] = range.slice(2).split('-').map(hex => parseInt(hex, 16))
      return codes.some(code => code >= start && code <= end)
    })
    if (matches) {
      const id = subset.replace(/[\[\]]/g, '')
      extra.push({
        name: `Noto Sans SC ${id}`,
        weight: 700,
        data: readFileSync(join(fontDir, 'files', `noto-sans-sc-${id}-700-normal.woff`)),
      })
    }
  }
  return extra
}

function asset(path: string) {
  const data = readFileSync(join(root, 'public', path))
  // A few App Store icons are JPEG files with .png names.
  const type = path.endsWith('.svg') ? 'svg+xml' : data[0] === 0xff ? 'jpeg' : 'png'
  return `data:image/${type};base64,${data.toString('base64')}`
}

type Style = Record<string, string | number>
function box(style: Style, children: Parameters<typeof satori>[0]) {
  return { type: 'div', props: { style: { display: 'flex', ...style }, children } }
}

function image(src: string, style: Style) {
  return { type: 'img', props: { src, style } }
}

const logo = asset('favicon.svg')
const stars = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 400"
  fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">
  <path stroke="${red}" d="M37 47Q39 68 57 69Q38 70 37 91Q36 70 17 69Q36 68 37 47ZM372 311v24m-12-12h24"/>
  <path stroke="${ink}" d="M369 113Q370 131 384 132Q370 133 369 151Q368 133 353 132Q368 131 369 113ZM48 291v17m-8-9h17"/>
</svg>`

function artwork(product?: Product) {
  const apps = product ? [product] : products.slice(0, 4)
  const side = product ? 262 : 122
  return box({
    position: 'absolute', right: 44, top: 109, width: 420, height: 400,
    alignItems: 'center', justifyContent: 'center',
  }, [
    image(`data:image/svg+xml;base64,${Buffer.from(stars).toString('base64')}`, {
      position: 'absolute', width: 420, height: 400,
    }),
    box({ width: 262, gap: 18, flexWrap: 'wrap', transform: 'rotate(-6deg)' },
      apps.map(app => image(asset(app.icon), {
        width: side, height: side, borderRadius: side * .2237,
        backgroundColor: app.icon.endsWith('.svg') ? '#fff' : 'transparent',
        boxShadow: '0 14px 30px -10px rgba(56,35,20,.19)',
      })),
    ),
  ])
}

function card(product?: Product) {
  const label = product?.category.en ?? en.hero.badge
  const heading = { fontWeight: 700, fontSize: 80, letterSpacing: -2.5, lineHeight: 1.23 }
  const title = product ? [
    box({ ...heading, fontSize: 98, letterSpacing: -3.5 }, product.name),
    box({ fontSize: 34, lineHeight: 1.38, textWrap: 'balance', color: muted, marginTop: 16 }, product.subtitle.en),
  ] : [
    box(heading, en.hero.title),
    box({ ...heading, color: red }, en.hero.lead + en.hero.emphasis),
  ]
  return frame(product, label, title, product ? product.platforms.join(' / ') : 'iPhone / iPad / Mac / Web')
}

function frame(product: Product | undefined, label: string, title: ReturnType<typeof box>[], footer: string) {
  return box({
    ...size, flexDirection: 'column', padding: '54px 74px 44px',
    fontFamily: 'Noto Sans SC', backgroundColor: paper, color: ink,
  }, [
    box({ alignItems: 'center', gap: 12, fontSize: 36, fontWeight: 700, letterSpacing: -1.8 }, [
      image(logo, { width: 50, height: 46 }),
      '100Plans',
    ]),
    box({ flexGrow: 1, width: 665, flexDirection: 'column', justifyContent: 'center' }, [
      box({
        fontWeight: 700, fontSize: 19, letterSpacing: 3, alignItems: 'center',
        gap: 16, marginBottom: 20,
      }, [
        box({ width: 42, height: 4, backgroundColor: red }, null),
        label.toUpperCase(),
      ]),
      ...title,
    ]),
    artwork(product),
    box({
      borderTop: '2px solid #e0ded6', paddingTop: 24, justifyContent: 'space-between',
      fontSize: 24, letterSpacing: -.4, color: muted,
    }, [
      box({}, footer),
      box({ fontWeight: 700, color: ink }, '100plans.app'),
    ]),
  ])
}

async function article(post: BlogPost, locale: Locale) {
  const product = postProducts(post)[0]
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(post.date))
  const footer = product ? `${date} / ${product.name}` : date
  const label = { zh, en, ja }[locale].blog.title
  // Curly quotes use full-width advances in Noto Sans SC.
  const title = locale === 'en'
    ? post.title.en.replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
    : post.title[locale]
  const lines = titleParts(title).map(part => part.trim())

  // Fit the actual wrapped lines, including headlines mixing Latin and CJK.
  for (let fontSize = locale === 'en' ? 74 : 62; fontSize >= 32; fontSize -= 6) {
    const headings = lines.map(line => box({
      fontWeight: 700, fontSize, lineHeight: 1.26, letterSpacing: -1.4,
      flexShrink: 0, textWrap: 'balance',
    }, line))
    let height = 0
    const svg = await satori(frame(product, label, headings, footer), {
      ...size, fonts, loadAdditionalAsset: supplement,
      onNodeDetected(node) {
        if (node.textContent && lines.includes(node.textContent)) height += node.height
      },
    })
    if (lines.length > 1 && fontSize > 56 && height > lines.length * fontSize * 1.3) continue
    if (height <= 300) return svg
  }
  throw new Error(`Article title too long for preview: ${locale}/${post.slug}`)
}

function save(file: string, svg: string) {
  const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng()
  writeFileSync(file, png)
}

async function main() {
  mkdirSync(output, { recursive: true })
  for (const product of [...products, undefined]) {
    const svg = await satori(card(product), { ...size, fonts })
    save(join(output, `${product?.slug ?? 'default'}.png`), svg)
  }
  const locales = ['zh', 'en', 'ja'] as const
  for (const locale of locales) {
    const folder = join(output, 'blog', locale)
    mkdirSync(folder, { recursive: true })
    for (const post of blogPosts) {
      save(join(folder, `${post.slug}.png`), await article(post, locale))
    }
  }
  console.log(`[generate-og] wrote ${products.length + 1} catalogue and ${blogPosts.length * locales.length} article previews`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
