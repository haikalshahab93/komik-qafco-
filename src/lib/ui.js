/** Shared presentation helpers: department colours, roles, date formatting. */

export const ROLE_LABEL = {
  admin: 'Administrator',
  leader: 'Ketua',
  member: 'Anggota',
}

export const AUDIENCE_LABEL = {
  public: 'Publik',
  members: 'Semua Anggota',
  department: 'Departemen',
}

export const STATUS_LABEL = {
  active: 'Aktif',
  pending: 'Menunggu Persetujuan',
}

export const DEPT_THEME = {
  indigo: {
    chip: 'bg-indigo-50 text-indigo-700',
    dot: 'bg-indigo-500',
    gradient: 'from-indigo-500 via-indigo-600 to-violet-700',
    soft: 'bg-indigo-50/70',
    text: 'text-indigo-600',
    border: 'border-indigo-100',
  },
  sky: {
    chip: 'bg-sky-50 text-sky-700',
    dot: 'bg-sky-500',
    gradient: 'from-sky-500 via-cyan-600 to-blue-700',
    soft: 'bg-sky-50/70',
    text: 'text-sky-600',
    border: 'border-sky-100',
  },
  emerald: {
    chip: 'bg-emerald-50 text-emerald-700',
    dot: 'bg-emerald-500',
    gradient: 'from-emerald-500 via-teal-600 to-emerald-700',
    soft: 'bg-emerald-50/70',
    text: 'text-emerald-600',
    border: 'border-emerald-100',
  },
  rose: {
    chip: 'bg-rose-50 text-rose-700',
    dot: 'bg-rose-500',
    gradient: 'from-rose-500 via-pink-600 to-rose-700',
    soft: 'bg-rose-50/70',
    text: 'text-rose-600',
    border: 'border-rose-100',
  },
  amber: {
    chip: 'bg-amber-50 text-amber-700',
    dot: 'bg-amber-500',
    gradient: 'from-amber-400 via-orange-500 to-amber-600',
    soft: 'bg-amber-50/70',
    text: 'text-amber-600',
    border: 'border-amber-100',
  },
  violet: {
    chip: 'bg-violet-50 text-violet-700',
    dot: 'bg-violet-500',
    gradient: 'from-violet-500 via-purple-600 to-fuchsia-700',
    soft: 'bg-violet-50/70',
    text: 'text-violet-600',
    border: 'border-violet-100',
  },
}

export const COLOR_OPTIONS = Object.keys(DEPT_THEME)

export function deptTheme(color) {
  return DEPT_THEME[color] || DEPT_THEME.indigo
}

export function formatDate(value, options = {}) {
  if (!value) return '—'
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  }).format(date)
}

export function formatShortDate(value) {
  return formatDate(value, { day: '2-digit', month: 'short', year: 'numeric' })
}

export function relativeTime(value) {
  if (!value) return ''
  const date = new Date(value)
  const diff = Date.now() - date.getTime()
  const day = 86400000
  if (Number.isNaN(diff)) return ''
  if (diff < 0) {
    const days = Math.ceil(-diff / day)
    if (days === 1) return 'besok'
    if (days < 30) return `${days} hari lagi`
    return formatDate(value)
  }
  if (diff < 3600000) return 'baru saja'
  if (diff < day) return `${Math.floor(diff / 3600000)} jam lalu`
  if (diff < day * 7) return `${Math.floor(diff / day)} hari lalu`
  return formatShortDate(value)
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export function readingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

/** Removes blank trailing characters for short previews. */
export function truncate(text = '', max = 160) {
  if (text.length <= max) return text
  return `${text.slice(0, max).trimEnd()}…`
}
