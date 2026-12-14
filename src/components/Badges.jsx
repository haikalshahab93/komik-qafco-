import { Globe, Lock, Users } from 'lucide-react'
import { AUDIENCE_LABEL, ROLE_LABEL, STATUS_LABEL } from '../lib/ui.js'

const AUDIENCE_STYLE = {
  public: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100',
  members: 'bg-sky-50 text-sky-700 ring-1 ring-sky-100',
  department: 'bg-violet-50 text-violet-700 ring-1 ring-violet-100',
}

const AUDIENCE_ICON = {
  public: Globe,
  members: Users,
  department: Lock,
}

export function AudienceBadge({ audience, className = '' }) {
  const Icon = AUDIENCE_ICON[audience] || Users
  return (
    <span className={`chip ${AUDIENCE_STYLE[audience] || AUDIENCE_STYLE.members} ${className}`}>
      <Icon size={11} strokeWidth={2.5} />
      {AUDIENCE_LABEL[audience] || audience}
    </span>
  )
}

export function TypeBadge({ type }) {
  const isAnnouncement = type === 'pengumuman'
  return (
    <span
      className={`chip ${
        isAnnouncement ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-100' : 'bg-ink-900/5 text-ink-700'
      }`}
    >
      {isAnnouncement ? 'Pengumuman' : 'Berita'}
    </span>
  )
}

const STATUS_STYLE = {
  active: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100',
  pending: 'bg-amber-50 text-amber-700 ring-1 ring-amber-100',
}

export function StatusBadge({ status }) {
  return (
    <span className={`chip ${STATUS_STYLE[status] || 'bg-ink-900/5 text-ink-600'}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'active' ? 'bg-emerald-500' : status === 'pending' ? 'bg-amber-500' : 'bg-ink-400'
        }`}
      />
      {STATUS_LABEL[status] || status}
    </span>
  )
}

const ROLE_STYLE = {
  admin: 'bg-brand-600 text-white',
  leader: 'bg-violet-100 text-violet-700',
  member: 'bg-ink-900/6 text-ink-700',
}

export function RoleBadge({ role }) {
  return (
    <span className={`chip normal-case tracking-normal ${ROLE_STYLE[role] || ROLE_STYLE.member}`}>
      {ROLE_LABEL[role] || 'Anggota'}
    </span>
  )
}
