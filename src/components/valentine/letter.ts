// SVG text has no native line wrapping. Keep words together, splitting long
// unbroken runs at grapheme boundaries so emoji and accents stay intact.
export function wrapLetter(text: string, fits: (line: string) => boolean) {
  const lines: string[] = []
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null
  for (const paragraph of text.trim().split(/\r?\n/)) {
    let line = ''
    const units = segmenter ? Array.from(segmenter.segment(paragraph), s => s.segment) : Array.from(paragraph)
    for (const unit of units) {
      if (!line && !unit.trim()) continue
      if (line && !fits(line + unit)) {
        const word = line.match(/[\p{Script=Latin}\d’'-]+$/u)?.[0]
        if (word && word.length < line.length && /^[\p{Script=Latin}\d]/u.test(unit) && fits(word + unit)) {
          lines.push(line.slice(0, -word.length).trimEnd())
          line = word
        } else if (/^[，。！？、：；…）」』,.!?]/u.test(unit) && Array.from(line).length > 1) {
          const last = segmenter?.segment(line).containing(line.length - 1)?.segment ?? Array.from(line).at(-1)!
          lines.push(line.slice(0, -last.length))
          line = last
        } else {
          lines.push(line.trimEnd())
          line = ''
        }
      }
      if (line || unit.trim()) line += unit
    }
    lines.push(line.trimEnd())
  }
  return lines
}
