import { Clock, MapPin } from 'lucide-react'
import { AudienceBadge } from './Badges.jsx'
import { formatDate, relativeTime } from '../lib/ui.js'

export default function EventCard({ event, compact = false }) {
  if (!event) return null
  const date = new Date(event.date)
  const day = Number.isNaN(date.getTime()) ? '—' : date.getDate()
  const month = Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('id-ID', { month: 'short' }).replace('.', '')
  const isPast = !Number.isNaN(date.getTime()) && date.getTime() < Date.now() - 86400000

  return (
    <div
      className={`group flex gap-4 rounded-2xl border border-ink-900/8 bg-white p-4 transition hover:border-brand-200 hover:shadow-soft ${
        compact ? '' : 'sm:p-5'
      } ${isPast ? 'opacity-60' : ''}`}
    >
      <div className="grid h-16 w-14 shrink-0 place-items-center rounded-xl bg-ink-900 text-white">
        <span className="text-xl font-bold leading-none">{day}</span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/60">{month}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-bold leading-snug text-ink-900">{event.title}</h3>
          {event.audience !== 'public' && <AudienceBadge audience={event.audience} />}
        </div>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-500">{event.description}</p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-400">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={12} /> {event.time || 'Waktu menyusul'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={12} /> {event.location || 'Lokasi menyusul'}
          </span>
          <span className="font-semibold text-brand-700">{isPast ? 'Selesai' : relativeTime(event.date)}</span>
        </div>
        {!compact && (
          <p className="mt-1 text-[11px] text-ink-400">Agenda {formatDate(event.date)}</p>
        )}
      </div>
    </div>
  )
}
