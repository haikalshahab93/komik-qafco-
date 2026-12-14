import { Fragment } from 'react'

/** Minimal, safe markdown: headings, lists, quotes, bold, italic and inline code. */

function inline(text, keyPrefix) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean)
  return tokens.map((token, index) => {
    const key = `${keyPrefix}-${index}`
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={key}>{token.slice(2, -2)}</strong>
    }
    if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      return <em key={key}>{token.slice(1, -1)}</em>
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code key={key} className="rounded bg-ink-900/6 px-1.5 py-0.5 font-mono text-[13px] text-ink-800">
          {token.slice(1, -1)}
        </code>
      )
    }
    return <Fragment key={key}>{token}</Fragment>
  })
}

function parse(content = '') {
  const lines = content.replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  let paragraph = []
  let list = null

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: 'p', text: paragraph.join(' ') })
      paragraph = []
    }
  }
  const flushList = () => {
    if (list) {
      blocks.push(list)
      list = null
    }
  }

  lines.forEach((raw) => {
    const line = raw.trim()
    if (!line) {
      flushParagraph()
      flushList()
      return
    }
    if (line.startsWith('### ')) {
      flushParagraph(); flushList()
      blocks.push({ type: 'h3', text: line.slice(4) })
      return
    }
    if (line.startsWith('## ')) {
      flushParagraph(); flushList()
      blocks.push({ type: 'h2', text: line.slice(3) })
      return
    }
    if (line.startsWith('> ')) {
      flushParagraph(); flushList()
      blocks.push({ type: 'quote', text: line.slice(2) })
      return
    }
    if (/^[-*]\s+/.test(line)) {
      flushParagraph()
      if (!list || list.type !== 'ul') {
        flushList()
        list = { type: 'ul', items: [] }
      }
      list.items.push(line.replace(/^[-*]\s+/, ''))
      return
    }
    if (/^\d+\.\s+/.test(line)) {
      flushParagraph()
      if (!list || list.type !== 'ol') {
        flushList()
        list = { type: 'ol', items: [] }
      }
      list.items.push(line.replace(/^\d+\.\s+/, ''))
      return
    }
    flushList()
    paragraph.push(line)
  })

  flushParagraph()
  flushList()
  return blocks
}

export default function Markdown({ content = '' }) {
  const blocks = parse(content)

  return (
    <div className="prose-body">
      {blocks.map((block, index) => {
        const key = `block-${index}`
        if (block.type === 'h2') return <h2 key={key}>{inline(block.text, key)}</h2>
        if (block.type === 'h3') return <h3 key={key}>{inline(block.text, key)}</h3>
        if (block.type === 'quote') return <blockquote key={key}>{inline(block.text, key)}</blockquote>
        if (block.type === 'ul') {
          return (
            <ul key={key}>
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>{inline(item, `${key}-${itemIndex}`)}</li>
              ))}
            </ul>
          )
        }
        if (block.type === 'ol') {
          return (
            <ol key={key}>
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>{inline(item, `${key}-${itemIndex}`)}</li>
              ))}
            </ol>
          )
        }
        return <p key={key}>{inline(block.text, key)}</p>
      })}
    </div>
  )
}
