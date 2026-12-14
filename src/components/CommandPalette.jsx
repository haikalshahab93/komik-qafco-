import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Boxes,
  CalendarDays,
  Command,
  FileText,
  Home,
  Info,
  Newspaper,
  Search,
} from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import { formatShortDate } from '../lib/ui.js'

export const SEARCH_EVENT = 'qafco:search'

const PAGES = [
  { label: 'Beranda', hint: 'Halaman utama', to: '/', icon: Home, group: 'Halaman' },
  { label: 'Berita & pengumuman', hint: 'Semua publikasi', to: '/berita', icon: Newspaper, group: 'Halaman' },
  { label: 'Departemen', hint: 'Struktur organisasi', to: '/departemen', icon: Boxes, group: 'Halaman' },
  { label: 'Agenda kegiatan', hint: 'Jadwal terdekat', to: '/agenda', icon: CalendarDays, group: 'Halaman' },
  { label: 'Tentang QAFCO', hint: 'Visi, misi, nilai', to: '/tentang', icon: Info, group: 'Halaman' },
]

/** Quick search across pages, news, departments and agenda. Opens with ⌘K / Ctrl+K. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { posts, departments, events } = useData()

  const items = useMemo(() => {
    const postItems = posts
      .filter((post) => post.audience === 'public' && post.published !== false)
      .map((post) => ({
        label: post.title,
        hint: post.excerpt,
        to: `/berita/${post.id}`,
        icon: FileText,
        group: 'Berita',
      }))
    const departmentItems = departments.map((department) => ({
      label: department.name,
      hint: department.tagline,
      to: `/departemen/${department.slug}`,
      icon: Boxes,
      group: 'Departemen',
    }))
    const eventItems = events
      .filter((event) => new Date(event.date).getTime() >= Date.now() - 86400000)
      .map((event) => ({
        label: event.title,
        hint: `${formatShortDate(event.date)}${event.time ? ` · ${event.time}` : ''}`,
        to: '/agenda',
        icon: CalendarDays,
        group: 'Agenda',
      }))
    return [...PAGES, ...postItems, ...departmentItems, ...eventItems]
  }, [posts, departments, events])

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items.slice(0, 7)
    return items
      .filter((item) =>
        `${item.label} ${item.hint || ''} ${item.group}`.toLowerCase().includes(needle),
      )
      .slice(0, 10)
  }, [items, query])

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setActive(0)
  }, [])

  const go = useCallback(
    (item) => {
      if (!item) return
      close()
      navigate(item.to)
    },
    [close, navigate],
  )

  useEffect(() => {
    const onKey = (event) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
      if (isShortcut) {
        event.preventDefault()
        setOpen((value) => !value)
        return
      }
      if (event.key === 'Escape') close()
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(SEARCH_EVENT, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(SEARCH_EVENT, onOpen)
    }
  }, [close])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(timer)
    }
  }, [open])

  useEffect(() => setActive(0), [query])

  if (!open) return null

  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => Math.min(index + 1, results.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      go(results[active])
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Pencarian cepat">
      <button
        type="button"
        aria-label="Tutup pencarian"
        onClick={close}
        className="absolute inset-0 cursor-default bg-ink-950/60 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_40px_100px_-30px_rgba(5,9,26,0.6)] animate-rise">
        <div className="flex items-center gap-3 border-b border-ink-900/8 px-4 py-3.5">
          <Search size={17} className="shrink-0 text-ink-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Cari berita, departemen, atau agenda…"
            className="w-full bg-transparent text-sm text-ink-900 placeholder:text-ink-400/70 focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded-md border border-ink-900/10 bg-ink-900/4 px-1.5 py-0.5 text-[10px] font-semibold text-ink-500 sm:block">
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {results.length ? (
            results.map((item, index) => (
              <button
                key={`${item.group}-${item.label}-${index}`}
                type="button"
                onMouseEnter={() => setActive(index)}
                onClick={() => go(item)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                  index === active ? 'bg-brand-50' : 'hover:bg-ink-900/4'
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                    index === active ? 'bg-brand-600 text-white' : 'bg-ink-900/5 text-ink-500'
                  }`}
                >
                  <item.icon size={15} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-ink-900">
                    {item.label}
                  </span>
                  {item.hint && (
                    <span className="block truncate text-[11px] text-ink-400">{item.hint}</span>
                  )}
                </span>
                <span className="hidden shrink-0 text-[10px] font-bold uppercase tracking-wider text-ink-400 sm:block">
                  {item.group}
                </span>
                <ArrowRight
                  size={14}
                  className={index === active ? 'shrink-0 text-brand-600' : 'shrink-0 text-transparent'}
                />
              </button>
            ))
          ) : (
            <p className="px-3 py-8 text-center text-[13px] text-ink-400">
              Tidak ada hasil untuk “{query}”.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-ink-900/8 bg-ink-900/2 px-4 py-2.5 text-[11px] text-ink-400">
          <span className="flex items-center gap-1.5">
            <Command size={11} /> Tekan Ctrl/Cmd + K kapan saja
          </span>
          <span className="hidden sm:block">↑ ↓ pilih · Enter buka</span>
        </div>
      </div>
    </div>
  )
}
