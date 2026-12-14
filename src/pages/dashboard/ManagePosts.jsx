import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ExternalLink,
  Lock,
  Newspaper,
  PenLine,
  Search,
  Trash2,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { deletePost } from '../../lib/api.js'
import { AudienceBadge, TypeBadge } from '../../components/Badges.jsx'
import { EmptyState, Spinner } from '../../components/Ui.jsx'
import { formatDate } from '../../lib/ui.js'

export default function ManagePosts() {
  const { profile, isAdmin, isLeader } = useAuth()
  const { posts, departments, loading, refresh } = useData()
  const { push } = useToast()
  const [search, setSearch] = useState('')
  const [audience, setAudience] = useState('all')
  const [status, setStatus] = useState('all')
  const staff = isAdmin || isLeader

  const canEdit = (post) => isAdmin || (isLeader && post.authorId === profile?.uid)

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    return posts.filter((post) => {
      if (audience !== 'all' && post.audience !== audience) return false
      if (status === 'published' && post.published === false) return false
      if (status === 'draft' && post.published !== false) return false
      if (keyword && !`${post.title} ${post.authorName}`.toLowerCase().includes(keyword)) return false
      return true
    })
  }, [posts, search, audience, status])

  const remove = async (post) => {
    if (!window.confirm(`Hapus "${post.title}"? Tindakan ini tidak dapat dibatalkan.`)) return
    try {
      await deletePost(post.id)
      await refresh()
      push('Publikasi dihapus.')
    } catch (error) {
      push(error?.message || 'Gagal menghapus publikasi.', 'error')
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Berita & pengumuman</h1>
          <p className="mt-1 text-[13px] text-ink-500">
            {staff
              ? 'Tulis dan atur publikasi sesuai sasaran pembaca: publik, anggota, atau departemen.'
              : 'Daftar informasi yang dapat Anda akses sesuai departemen.'}
          </p>
        </div>
        {staff && (
          <Link to="/dashboard/berita/baru" className="btn-primary shrink-0">
            <PenLine size={15} /> Tulis publikasi
          </Link>
        )}
      </div>

      <div className="card flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari judul atau penulis…"
            className="input pl-9"
          />
        </div>
        <select value={audience} onChange={(event) => setAudience(event.target.value)} className="input sm:w-44">
          <option value="all">Semua sasaran</option>
          <option value="public">Publik</option>
          <option value="members">Semua anggota</option>
          <option value="department">Departemen</option>
        </select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="input sm:w-40">
          <option value="all">Semua status</option>
          <option value="published">Terbit</option>
          <option value="draft">Draf</option>
        </select>
      </div>

      {loading ? (
        <Spinner />
      ) : filtered.length ? (
        <div className="card divide-y divide-ink-900/6 overflow-hidden">
          {filtered.map((post) => {
            const department = departments.find((item) => item.id === post.departmentId)
            return (
              <div key={post.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <TypeBadge type={post.type} />
                    <AudienceBadge audience={post.audience} />
                    {post.published === false && (
                      <span className="chip bg-amber-50 text-amber-700 ring-1 ring-amber-100">Draf</span>
                    )}
                    {post.pinned && (
                      <span className="chip bg-brand-50 text-brand-700">Disematkan</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[14px] font-bold leading-snug text-ink-900">{post.title}</p>
                  <p className="mt-0.5 text-[11px] text-ink-400">
                    {department?.short || 'Tanpa departemen'} · {post.authorName} ·{' '}
                    {formatDate(post.createdAt)}
                    {post.published === false && ' · belum diterbitkan'}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <Link
                    to={`/berita/${post.id}`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-ink-900/10 text-ink-500 transition hover:border-brand-200 hover:text-brand-700"
                    title="Lihat publikasi"
                  >
                    <ExternalLink size={15} />
                  </Link>
                  {canEdit(post) ? (
                    <>
                      <Link to={`/dashboard/berita/${post.id}/edit`} className="btn-ghost h-9 px-3 text-[12px]">
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(post)}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100"
                        title="Hapus publikasi"
                      >
                        <Trash2 size={15} />
                      </button>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-ink-900/4 px-2.5 py-1.5 text-[11px] font-medium text-ink-500">
                      <Lock size={12} /> Hanya baca
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={Newspaper}
          title="Belum ada publikasi"
          description={
            staff
              ? 'Mulai dengan menulis berita atau pengumuman pertama untuk organisasi.'
              : 'Belum ada informasi yang dibagikan untuk akses Anda.'
          }
          action={
            staff ? (
              <Link to="/dashboard/berita/baru" className="btn-primary">
                <PenLine size={15} /> Tulis publikasi
              </Link>
            ) : null
          }
        />
      )}
    </div>
  )
}
