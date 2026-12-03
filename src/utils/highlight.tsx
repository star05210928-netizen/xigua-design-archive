import React from 'react'

const TOKEN_REGEX =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|<!--[\s\S]*?-->|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|\b(?:import|export|from|const|let|return|function|default|interface|type|if|else|true|false|null|undefined|keyframes|@keyframes|from|to)\b|<\/?[A-Za-z][A-Za-z0-9.-]*|\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s|deg|vh|vw)?\b)/g

export function highlightCode(code: string): React.ReactNode[] {
  const lines = code.split('\n')

  return lines.map((line, lineIdx) => {
    const parts: React.ReactNode[] = []
    let lastIndex = 0
    TOKEN_REGEX.lastIndex = 0

    let match: RegExpExecArray | null
    while ((match = TOKEN_REGEX.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(line.slice(lastIndex, match.index))
      }

      const token = match[0]
      const key = `${lineIdx}-${match.index}`

      if (
        token.startsWith('/*') ||
        token.startsWith('//') ||
        token.startsWith('<!--')
      ) {
        parts.push(
          <span key={key} className="text-zinc-400 italic dark:text-zinc-500">
            {token}
          </span>,
        )
      } else if (/^#[0-9a-fA-F]{3,6}$/.test(token)) {
        parts.push(
          <span
            key={key}
            className="inline-flex items-center gap-1 rounded bg-zinc-200/70 px-1 py-0.5 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
          >
            <span
              className="inline-block h-2.5 w-2.5 rounded-xs border border-black/15 dark:border-white/20"
              style={{ backgroundColor: token }}
            />
            {token}
          </span>,
        )
      } else if (
        token.startsWith('"') ||
        token.startsWith("'") ||
        token.startsWith('`')
      ) {
        parts.push(
          <span key={key} className="text-emerald-600 dark:text-emerald-400">
            {token}
          </span>,
        )
      } else if (token.startsWith('<')) {
        parts.push(
          <span key={key} className="text-sky-600 dark:text-sky-400">
            {token}
          </span>,
        )
      } else if (
        /^(import|export|from|const|let|return|function|default|interface|type|if|else|true|false|null|undefined|@keyframes|keyframes)$/.test(
          token,
        )
      ) {
        parts.push(
          <span key={key} className="text-violet-600 dark:text-violet-400">
            {token}
          </span>,
        )
      } else if (/^\d/.test(token)) {
        parts.push(
          <span key={key} className="text-amber-600 dark:text-amber-400">
            {token}
          </span>,
        )
      } else {
        parts.push(token)
      }

      lastIndex = match.index + token.length
    }

    if (lastIndex < line.length) {
      parts.push(line.slice(lastIndex))
    }

    return (
      <div key={lineIdx} className="table-row">
        <span className="table-cell select-none pr-4 text-right text-[11px] text-zinc-400/70 dark:text-zinc-600">
          {lineIdx + 1}
        </span>
        <span className="table-cell whitespace-pre">{parts.length ? parts : ' '}</span>
      </div>
    )
  })
}
