import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  Globe2,
  Lock,
  Newspaper,
  PenLine,
  Plus,
  Users,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { fetchUsers } from '../../lib/api.js'
import { AudienceBadge, RoleBadge, StatusBadge } from '../../components/Badges.jsx'
import { DemoNotice, StatCard } from '../../components/Ui.jsx'
import { formatDate, relativeTime } from '../../lib/ui.js'

function greeting() {
  const hour = new Date().getHours()
  if (hour < 11) return 'Selamat pagi'
  if (hour < 15) return 'Selamat siang'
  if (hour < 18) return 'Selamat sore'
  return 'Selamat malam'
}

export default function Overview() {
  const { profile, isAdmin, isLeader, demoMode } = useAuth()
  const { posts, events, departments } = useData()
  const [users, setUsers] = useState([])

  useEffect(() => {
    if (!isAdmin) return
    let active = true
    fetchUsers()
      .then((list) => active && setUsers(list))
      .catch(() => {})
    return () => {
      active = false
    }
  }, [isAdmin])

  const staff = isAdmin || isLeader
  const department = departments.find((item) => item.id === profile?.departmentId)
  const publicPosts = posts.filter((post) => post.audience === 'public')
  const internalPosts = posts.filter((post) => post.audience !== 'public')
  const drafts = posts.filter((post) => post.published === false).length
  const departmentPosts = posts.filter((post) => post.departmentId === profile?.departmentId)
  const pendingUsers = users.filter((user) => user.status === 'pending')
  const upcoming = events
    .filter((event) => new Date(event.date).getTime() >= new Date().setHours(0, 0, 0, 0))
    .slice(0, 4)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">
            {greeting()}, {profile?.name?.split(' ')[0]}
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-[28px]">
            Ringkasan ruang kerja
          </h1>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <RoleBadge role={profile?.role} />
            <span className="chip bg-ink-900/5 text-ink-600">{department?.name || 'Belum ada departemen'}</span>
            <StatusBadge status={profile?.status} />
          </div>
        </div>
        {staff && (
          <div className="flex flex-wrap gap-2">
            <Link to="/dashboard/berita/baru" className="btn-primary">
              <PenLine size={15} /> Tulis berita
            </Link>
            <Link to="/dashboard/agenda" className="btn-ghost">
              <Plus size={15} /> Agenda
            </Link>
          </div>
        )}
      </div>

      <DemoNotice />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Publikasi publik"
          value={publicPosts.length}
          hint="Dapat dibaca siapa saja"
          icon={Globe2}
          tone="emerald"
        />
        <StatCard
          label="Informasi internal"
          value={internalPosts.length}
          hint="Anggota & departemen"
          icon={Lock}
          tone="brand"
        />
        <StatCard
          label="Agenda mendatang"
          value={upcoming.length}
          hint={upcoming[0] ? relativeTime(upcoming[0].date) : 'Belum ada jadwal'}
          icon={CalendarDays}
          tone="amber"
        />
        {isAdmin ? (
          <StatCard
            label="Menunggu persetujuan"
            value={pendingUsers.length}
            hint={`${users.length} akun terdaftar`}
            icon={Users}
            tone="rose"
          />
        ) : (
          <StatCard
            label="Publikasi departemen"
            value={departmentPosts.length}
            hint={department?.short || 'Belum ditetapkan'}
            icon={Newspaper}
            tone="ink"
          />
        )}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-ink-900/8 px-5 py-4">
            <div>
              <h2 className="text-sm font-bold text-ink-900">Publikasi terbaru</h2>
              <p className="text-[11px] text-ink-400">Sesuai akses akun Anda</p>
            </div>
            <Link
              to="/dashboard/berita"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand-700"
            >
              Kelola <ArrowRight size={13} />
            </Link>
          </div>

          <div className="divide-y divide-ink-900/6">
            {posts.slice(0, 5).map((post) => (
              <Link
                key={post.id}
                to={`/berita/${post.id}`}
                className="group flex items-start gap-3 px-5 py-3.5 transition hover:bg-brand-50/40"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink-900/5 text-ink-500">
                  <FileText size={15} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-ink-900 group-hover:text-brand-700">
                    {post.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-400">
                    {post.authorName} · {formatDate(post.createdAt)}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <AudienceBadge audience={post.audience} />
                  {post.published === false && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                      Draf
                    </span>
                  )}
                </div>
              </Link>
            ))}
            {!posts.length && (
              <p className="px-5 py-10 text-center text-[13px] text-ink-400">Belum ada publikasi.</p>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} className="text-brand-600" />
              <h2 className="text-sm font-bold text-ink-900">Agenda mendatang</h2>
            </div>
            <div className="mt-4 space-y-3">
              {upcoming.length ? (
                upcoming.map((event) => (
                  <div key={event.id} className="flex gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-900 text-white">
                      <span className="text-[13px] font-bold">{new Date(event.date).getDate()}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-ink-900">{event.title}</p>
                      <p className="text-[11px] text-ink-400">
                        {new Date(event.date).toLocaleDateString('id-ID', { month: 'short' })} ·{' '}
                        {event.time || 'TBA'} · {event.location || 'Lokasi menyusul'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="rounded-lg bg-ink-900/4 px-3 py-4 text-center text-[12px] text-ink-400">
                  Tidak ada agenda mendatang.
                </p>
              )}
            </div>
            <Link to="/dashboard/agenda" className="mt-4 inline-flex text-[12px] font-semibold text-brand-700">
              Lihat semua agenda →
            </Link>
          </div>

          {isAdmin && (
            <div className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-ink-900">Persetujuan akun</h2>
                <Link to="/dashboard/pengguna" className="text-[12px] font-semibold text-brand-700">
                  Kelola
                </Link>
              </div>
              {pendingUsers.length ? (
                <div className="mt-3 space-y-2">
                  {pendingUsers.slice(0, 3).map((user) => (
                    <div key={user.uid} className="flex items-center gap-2.5 rounded-lg bg-amber-50/70 px-3 py-2">
                      <Clock size={14} className="text-amber-600" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] font-semibold text-ink-800">{user.name}</p>
                        <p className="truncate text-[10px] text-ink-500">{user.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 flex items-center gap-2 text-[12px] text-emerald-700">
                  <CheckCircle2 size={14} /> Semua akun sudah ditinjau.
                </p>
              )}
            </div>
          )}

          <div className="rounded-2xl bg-ink-900 p-5 text-white">
            <h2 className="text-sm font-bold">Akses akun Anda</h2>
            <p className="mt-1 text-[12px] text-white/50">
              {isAdmin
                ? 'Administrator dapat mengelola seluruh konten, pengguna, dan departemen.'
                : isLeader
                  ? 'Ketua dapat menulis berita untuk departemennya, anggota, atau publik.'
                  : 'Anggota dapat membaca berita publik, internal anggota, dan berita departemennya.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide">
                {staff ? 'Menulis' : 'Membaca'}
              </span>
              <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide">
                {department?.short || 'Tanpa dept'}
              </span>
              {isAdmin && (
                <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide">
                  Admin
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {demoMode && drafts > 0 && (
        <p className="text-[12px] text-ink-400">
          Ada {drafts} draf yang belum diterbitkan. Draf hanya terlihat oleh penulis dan administrator.
        </p>
      )}
    </div>
  )
}
