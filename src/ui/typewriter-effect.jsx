import { useEffect, useMemo, useState } from 'react'

export function TypewriterEffectSmooth({ words = [], speed = 50 }) {
  const texts = useMemo(() => words.map(w => (w?.text ?? '')), [words])
  const fullText = useMemo(() => texts.join(' '), [texts])
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!fullText.length) return
    let i = 0
    const id = setInterval(() => {
      i += 1
      setCount(prev => (prev < fullText.length ? prev + 1 : prev))
      if (i >= fullText.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [fullText, speed])

  // Render spans per word, showing only the typed portion crossing word boundaries
  let remaining = count
  return (
    <div className="flex flex-wrap items-baseline justify-center gap-x-2 text-center text-white">
      {words.map((w, idx) => {
        const word = w?.text ?? ''
        const visible = Math.max(0, Math.min(word.length, remaining))
        remaining -= Math.max(0, Math.min(remaining, word.length + (idx > 0 ? 1 : 0)))
        // add one char budget for the space between words (except before first)
        const showSpace = idx < words.length - 1
        return (
          <span key={idx}>
            <span>{word.slice(0, visible)}</span>
            {count < fullText.length && remaining >= 0 && visible < word.length && idx === words.findIndex(() => true) ? null : null}
            {visible >= word.length && showSpace ? <span>&nbsp;</span> : null}
          </span>
        )
      })}
      {count < fullText.length && <span className="caret ml-1">|</span>}
    </div>
  )
}


