// A card's text: the README's first paragraph of prose, without markdown, at most 50 words.
export function extractSummaryFromReadme(readmeContent, repoDescription) {
  const proseLines = []

  // HTML comments are notes for editors, and may span several lines
  const visible = (readmeContent ?? '').replace(/<!--[\s\S]*?-->/g, '')

  for (const line of visible.split('\n')) {
    const trimmed = line.trim()
    // Skip headings
    if (trimmed.startsWith('#')) continue
    // Skip empty lines
    if (trimmed === '') {
      if (proseLines.length > 0) break // End of first paragraph
      continue
    }
    // Skip HTML tags
    if (/^<.*>$/.test(trimmed)) continue
    // Skip lines that are only a link, an image, or a badge (a linked image)
    if (/^!?\[.*\]\(.*\)$/.test(trimmed)) continue

    proseLines.push(trimmed)
  }

  if (proseLines.length === 0) {
    return repoDescription || 'No description available'
  }

  // Strip remaining markdown: bold, italic, inline code, links
  const cleaned = proseLines
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // [text](url) -> text
    .replace(/[*_]{1,2}([^*_]+)[*_]{1,2}/g, '$1') // bold/italic
    .replace(/`([^`]+)`/g, '$1') // inline code

  const words = cleaned.split(/\s+/)
  if (words.length > 50) {
    return words.slice(0, 50).join(' ') + '...'
  }
  return cleaned
}
