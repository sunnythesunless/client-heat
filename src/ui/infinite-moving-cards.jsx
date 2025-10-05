import { useMemo } from 'react'

export function InfiniteMovingCards({ items = [], direction = 'left', speed = 'slow' }) {
  const dir = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right'
  const spd = speed === 'fast' ? 'anim-duration-fast' : speed === 'medium' ? 'anim-duration-medium' : 'anim-duration-slow'
  const data = useMemo(() => (items?.length ? items : []), [items])

  return (
    <div className="relative w-full overflow-hidden py-2 min-h-[12rem]">
      <div className={`flex gap-6 whitespace-nowrap will-change-transform ${dir} ${spd}`} aria-live="polite">
        {[...data, ...data].map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl shadow-soft border border-slate-100 bg-gradient-to-br from-white to-brand-50/60 dark:from-slate-900 dark:to-slate-800 px-6 sm:px-7 py-5 sm:py-6 min-w-[22rem] sm:min-w-[26rem] max-w-[30rem] whitespace-normal break-words"
          >
            <div className="flex items-start gap-3">
              <div className="h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white flex items-center justify-center shadow-soft">⚠️</div>
              <div className="min-w-0">
                <p className="font-semibold text-slate-900 dark:text-white leading-snug">{item.name}</p>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.quote}</p>
                <p className="mt-2 text-xs text-slate-500">{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


