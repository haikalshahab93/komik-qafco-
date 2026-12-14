import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Link2,
  Lock,
  Newspaper,
  Share2,
} from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { canViewPost, fetchPostById } from '../lib/api.js'
import { deptTheme, formatDate, initials, readingTime } from '../lib/ui.js'
import { AudienceBadge, TypeBadge } from '../components/Badges.jsx'
import DeptIcon from '../components/DeptIcon.jsx'
import PostCard from '../components/PostCard.jsx'
import Markdown from '../components/Markdown.jsx'
import { EmptyState, Spinner } from '../components/Ui.jsx'
import { useToast } from '../context/ToastContext.jsx'

export default function NewsDetail() {
  const { id } = useParams()
  const { posts, departments, loading } = useData()
  const { profile } = useAuth()
  const { push } = useToast()
  const [post, setPost] = useState(() => posts.find((item) => item.id === id) || null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const found = posts.find((item) => item.id === id)
    if (found) {
      setPost(found)
      setStatus('ready')
      return
    }
    if (loading) return
    let active = true
    fetchPostById(id)
      .then((data) => {
        if (!active) return
        if (data && canViewPost(data, profile)) {
          setPost(data)
          setStatus('ready')
        } else {
          setStatus('denied')
        }
      })
      .catch(() => active && setStatus('denied'))
    return () => {
      active = false
    }
  }, [id, posts, loading, profile])

  if (status === 'loading' && !post) return <Spinner className="py-32" />

  if (!post || status === 'denied') {
    return (
      <div className="container-page py-24">
        <EmptyState
          icon={Lock}
          title="Publikasi tidak ditemukan atau terbatas"
          description="Berita ini mungkin hanya untuk anggota aktif atau departemen tertentu. Masuk dengan akun yang sesuai untuk membacanya."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Link to="/login" className="btn-primary">
                Masuk portal
              </Link>
              <Link to="/berita" className="btn-ghost">
                Kembali ke berita
              </Link>
            </div>
          }
        />
      </div>
    )
  }

  const department = departments.find((item) => item.id === post.departmentId)
  const theme = deptTheme(department?.color)
  const related = posts
    .filter(
      (item) => item.id !== post.id && item.audience === 'public' && item.published !== false,
    )
    .slice(0, 3)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      push('Tautan berita disalin.')
    } catch {
      push('Tautan tidak dapat disalin.', 'error')
    }
  }

  return (
    <article>
      <div className={`relative overflow-hidden bg-gradient-to-br ${theme.gradient} text-white`}>
        <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
        <div className="absolute inset-0 bg-ink-950/45" aria-hidden="true" />
        <div className="container-page relative py-12 sm:py-16">
          <Link
            to="/berita"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/70 transition hover:text-white"
          >
            <ArrowLeft size={14} /> Semua berita
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <TypeBadge type={post.type} />
            <AudienceBadge audience={post.audience} />
            {department && (
              <Link
                to={`/departemen/${department.slug}`}
                className="chip bg-white/15 text-white ring-1 ring-white/20"
              >
                {department.name}
              </Link>
            )}
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-[42px]">
            {post.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-[15px]">
            {post.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/15 pt-5 text-[12px] text-white/70">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-[11px] font-bold text-white">
                {initials(post.authorName)}
              </span>
              <span>
                <span className="block font-semibold text-white">{post.authorName}</span>
                <span className="text-[11px] text-white/50">
                  {post.authorPosition || 'Pengurus'}
                </span>
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={13} /> {formatDate(post.createdAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} /> {readingTime(post.content)} menit baca
            </span>
            <button
              type="button"
              onClick={copyLink}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 font-semibold text-white transition hover:bg-white/20"
            >
              <Share2 size={13} /> Bagikan
            </button>
          </div>
        </div>
      </div>

      <div className="container-page -mt-8 pb-16">
        <div className="mx-auto max-w-3xl">
          <div className="card p-6 sm:p-9">
            <Markdown content={post.content} />

            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl bg-ink-900/4 px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <span className={`grid h-9 w-9 place-items-center rounded-lg ${theme.chip}`}>
                  <DeptIcon name={department?.icon} size={17} />
                </span>
                <div>
                  <p className="text-[12px] font-semibold text-ink-900">
                    {department?.name || 'Organisasi'}
                  </p>
                  <p className="text-[11px] text-ink-400">Ketua: {department?.leaderName || '—'}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-brand-700"
              >
                <Link2 size={14} /> Salin tautan
              </button>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-ink-900">Berita lain</h2>
                <Link to="/berita" className="text-[13px] font-semibold text-brand-700">
                  Lihat semua
                </Link>
              </div>
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <PostCard
                    key={item.id}
                    post={item}
                    department={departments.find((entry) => entry.id === item.departmentId)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 flex items-center justify-center">
            <Link to="/berita" className="btn-ghost">
              <Newspaper size={15} /> Kembali ke daftar berita
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
