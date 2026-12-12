import MarkdownIt from 'markdown-it'

const md = new MarkdownIt()
const escape = md.utils.escapeHtml

/** Build the same article and captions for the browser and for static deep links. */
export function renderPost(source: string) {
  const tokens = md.parse(source, {})
  // Early posts included their own h1. The masthead now supplies it.
  if (tokens[0]?.tag === 'h1') tokens.splice(0, 3)

  const blocks: string[] = []
  let from = 0
  let photos: string[] = []
  function flush(end: number) {
    if (photos.length) {
      blocks.push(`<div class="post-photos">${photos.join('')}</div>`)
      photos = []
    }
    blocks.push(md.renderer.render(tokens.slice(from, end), md.options, {}))
  }

  for (let i = 0; i < tokens.length; i++) {
    const start = tokens[i]
    if (start.type !== 'paragraph_open' || start.level !== 0) continue
    const inline = tokens[i + 1]
    const image = inline.children?.[0]
    if (inline.children?.length !== 1 || image?.type !== 'image') continue

    // Two consecutive standalone images share a row. Links work without the viewer.
    if (i > from || photos.length === 2) flush(i)
    const url = escape(image.attrGet('src') ?? '')
    const caption = image.attrGet('title')
    photos.push(
      `<figure><a href="${url}" data-preview aria-haspopup="dialog"><img src="${url}" alt="${escape(image.content)}" loading="lazy" decoding="async"></a>` +
      (caption ? `<figcaption>${escape(caption)}</figcaption>` : '') + '</figure>',
    )
    from = i + 3
  }
  flush(tokens.length)
  return blocks.join('')
}
