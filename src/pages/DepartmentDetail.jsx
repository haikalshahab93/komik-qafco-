import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, Lock, Newspaper, UserRound } from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import PostCard from '../components/PostCard.jsx'
import EventCard from '../components/EventCard.jsx'
import DeptIcon from '../components/DeptIcon.jsx'
import { AudienceBadge } from '../components/Badges.jsx'
import { EmptyState, Spinner } from '../components/Ui.jsx'
import { deptTheme, formatDate } from '../lib/ui.js'

export default function DepartmentDetail() {
  const { slug } = useParams()
  const { departments, posts, events, loading } = useData()
  const { profile } = useAuth()

  const department = departments.find((item) => item.slug === slug)

  if (loading) return <Spinner className="py-32" />

  if (!department) {
    return (
      <div className="container-page py-24">
        <EmptyState
          icon={Newspaper}
          title="Departemen tidak ditemukan"
          description="Departemen ini mungkin sudah berganti nama atau tautannya tidak berlaku."
          action={
            <Link to="/departemen" className="btn-primary">
              Lihat semua departemen
            </Link>
          }
        />
      </div>
    )
  }

  const theme = deptTheme(department.color)
  const departmentPosts = posts.filter((post) => post.departmentId === department.id)
  const departmentEvents = events
    .filter((event) => event.departmentId === department.id)
    .filter((event) => new Date(event.date).getTime() >= Date.now() - 86400000)
  const isMember = profile?.departmentId === department.id && profile?.status === 'active'

  return (
    <>
      <section className={`relative overflow-hidden bg-gradient-to-br ${theme.gradient} text-white`}>
        <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
        <div className="absolute inset-0 bg-ink-950/45" aria-hidden="true" />
        <div className="container-page relative py-12 sm:py-16">
          <Link
            to="/departemen"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/70 transition hover:text-white"
          >
            <ArrowLeft size={14} /> Semua departemen
          </Link>

          <div className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-sm">
                  <DeptIcon name={department.icon} size={26} />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
                    {department.short}
                  </p>
                  <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl">{department.name}</h1>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                {department.description}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:w-72">
              <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">Ketua</p>
                <p className="mt-1 text-[13px] font-semibold">{department.leaderName || '—'}</p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">Publikasi</p>
                <p className="mt-1 text-[13px] font-semibold">{departmentPosts.length} tulisan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page -mt-6 pb-10">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="card p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold text-ink-900">Publikasi departemen</h2>
                <AudienceBadge audience={isMember ? 'department' : 'public'} />
              </div>
              <p className="mt-1 text-[13px] text-ink-500">
                {isMember
                  ? 'Anda anggota departemen ini, sehingga pengumuman internal ikut tampil.'
                  : 'Berita internal departemen hanya tampil untuk anggotanya.'}
              </p>

              <div className="mt-6 space-y-4">
                {departmentPosts.length ? (
                  departmentPosts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/berita/${post.id}`}
                      className="group flex items-start gap-4 rounded-xl border border-ink-900/8 p-4 transition hover:border-brand-200 hover:bg-brand-50/30"
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${theme.chip}`}>
                        <Newspaper size={17} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-bold leading-snug text-ink-900 group-hover:text-brand-700">
                          {post.title}
                        </p>
                        <p className="mt-1 line-clamp-1 text-[12px] text-ink-500">{post.excerpt}</p>
                        <p className="mt-1.5 text-[11px] text-ink-400">
                          {formatDate(post.createdAt)} · {post.authorName}
                        </p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <EmptyState
                    icon={Newspaper}
                    title="Belum ada publikasi"
                    description="Departemen ini belum menerbitkan berita yang bisa Anda akses."
                  />
                )}
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {departmentPosts.slice(0, 2).map((post) => (
                <PostCard key={post.id} post={post} department={department} />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card p-6">
              <div className="flex items-center gap-2 text-brand-600">
                <CalendarDays size={17} />
                <h2 className="text-sm font-bold uppercase tracking-wider">Agenda departemen</h2>
              </div>
              <div className="mt-4 space-y-3">
                {departmentEvents.length ? (
                  departmentEvents.slice(0, 3).map((event) => (
                    <EventCard key={event.id} event={event} compact />
                  ))
                ) : (
                  <p className="rounded-xl bg-ink-900/4 px-4 py-5 text-center text-[12px] text-ink-500">
                    Belum ada agenda terjadwal.
                  </p>
                )}
              </div>
              <Link to="/agenda" className="mt-4 inline-flex text-[12px] font-semibold text-brand-700">
                Semua agenda →
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-ink-900 p-6 text-white">
              <div className="absolute inset-0 grid-lines opacity-50" aria-hidden="true" />
              <div className="relative">
                <UserRound size={19} className="text-gold-300" />
                <h3 className="mt-3 text-base font-extrabold leading-snug">
                  {isMember ? 'Portal departemen Anda' : 'Akses internal departemen'}
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-white/55">
                  {isMember
                    ? 'Kelola publikasi dan lihat agenda internal departemen melalui portal.'
                    : 'Masuk dengan akun anggota untuk membaca pengumuman departemen Anda.'}
                </p>
                <Link
                  to={profile ? '/dashboard' : '/login'}
                  className="mt-4 inline-flex w-full items-center justify-between rounded-xl bg-white px-4 py-2.5 text-[13px] font-bold text-ink-900"
                >
                  {profile ? 'Buka dashboard' : 'Masuk portal'}
                  <ArrowRight size={15} />
                </Link>
                {!profile && (
                  <p className="mt-3 flex items-center gap-1.5 text-[11px] text-white/40">
                    <Lock size={11} /> Hanya untuk anggota aktif
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
