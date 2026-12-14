import { ArrowUpRight, CalendarDays, Clock, Pin } from 'lucide-react'
import { Link } from 'react-router-dom'
import DeptIcon from './DeptIcon.jsx'
import { AudienceBadge, TypeBadge } from './Badges.jsx'
import { deptTheme, formatDate, readingTime } from '../lib/ui.js'

function Cover({ post, department, height }) {
  const theme = deptTheme(department?.color)
  return (
    <div className={`relative overflow-hidden rounded-t-2xl bg-gradient-to-br ${theme.gradient} ${height}`}>
      <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay grid-lines" />
      <div className="absolute -bottom-10 -right-6 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute right-4 top-4 flex gap-1.5">
        <span className="rounded-md bg-black/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90 backdrop-blur-sm">
          {post.type === 'pengumuman' ? 'Pengumuman' : 'Berita'}
        </span>
        {!post.published && (
          <span className="rounded-md bg-black/35 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Draf
          </span>
        )}
      </div>
      <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
        <div className="text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
            {department?.short || 'QAFCO'}
          </p>
          <p className="mt-1 max-w-[85%] text-lg font-bold leading-tight">
            {post.pinned && <Pin size={13} className="mb-0.5 mr-1 inline -rotate-45" />}
            {department?.name || 'Organisasi'}
          </p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-sm">
          <DeptIcon name={department?.icon} size={20} />
        </span>
      </div>
    </div>
  )
}

export default function PostCard({ post, department, featured = false }) {
  if (!post) return null
  const date = post.createdAt || post.updatedAt

  return (
    <Link
      to={`/berita/${post.id}`}
      className="group card flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <Cover post={post} department={department} height={featured ? 'h-56 sm:h-64' : 'h-40'} />
      <div className={`flex flex-1 flex-col ${featured ? 'p-6 sm:p-7' : 'p-5'}`}>
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <TypeBadge type={post.type} />
          <AudienceBadge audience={post.audience} />
        </div>
        <h3
          className={`font-bold leading-snug text-ink-900 transition group-hover:text-brand-700 ${
            featured ? 'text-xl sm:text-2xl' : 'text-[15px]'
          }`}
        >
          {post.title}
        </h3>
        <p className={`mt-2 text-ink-500 ${featured ? 'line-clamp-3 text-sm leading-relaxed' : 'line-clamp-2 text-[13px] leading-relaxed'}`}>
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="flex min-w-0 items-center gap-2 text-[11px] text-ink-400">
            <span className="truncate font-semibold text-ink-700">{post.authorName}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <CalendarDays size={11} />
              {formatDate(date, { year: undefined })}
            </span>
            {featured && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex shrink-0 items-center gap-1">
                  <Clock size={11} />
                  {readingTime(post.content)} mnt
                </span>
              </>
            )}
          </div>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-900/4 text-ink-500 transition group-hover:bg-brand-600 group-hover:text-white">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  )
}
