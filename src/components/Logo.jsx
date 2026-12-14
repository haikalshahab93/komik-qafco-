import { Link } from 'react-router-dom'

export default function Logo({ light = false, compact = false }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5">
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-ink-900 shadow-[0_6px_16px_-8px_rgba(10,16,38,0.9)]">
        <span className="absolute -right-3 -top-3 h-7 w-7 rounded-full bg-brand-500/80 blur-[6px]" />
        <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" aria-hidden="true">
          <path d="M5 17V8.5L12 4l7 4.5V17l-7 4-4-2.3" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="11.6" r="2.6" fill="#fbbf24" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-[17px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink-900'}`}>
          QAFCO
        </span>
        {!compact && (
          <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] ${light ? 'text-white/45' : 'text-ink-400'}`}>
            Organisasi
          </span>
        )}
      </span>
    </Link>
  )
}
