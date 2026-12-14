import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Globe2,
  Layers,
  Lock,
  Newspaper,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import PostCard from '../components/PostCard.jsx'
import DepartmentCard from '../components/DepartmentCard.jsx'
import EventCard from '../components/EventCard.jsx'
import { SectionHeading, Spinner, EmptyState } from '../components/Ui.jsx'
import CountUp from '../components/CountUp.jsx'

const VALUES = [
  {
    icon: Users,
    title: 'Kolaborasi',
    text: 'Setiap departemen bergerak dalam satu arah dan saling menguatkan.',
  },
  {
    icon: ShieldCheck,
    title: 'Integritas',
    text: 'Informasi disampaikan terbuka, akurat, dan dapat dipertanggungjawabkan.',
  },
  {
    icon: Sparkles,
    title: 'Dampak',
    text: 'Program diukur dari manfaat nyata bagi anggota dan masyarakat.',
  },
  {
    icon: Layers,
    title: 'Terstruktur',
    text: 'Koordinasi berjalan melalui peran dan departemen yang jelas.',
  },
]

export default function Home() {
  const { departments, posts, events, loading } = useData()

  const publicPosts = posts.filter((post) => post.audience === 'public' && post.published !== false)
  const featured = publicPosts[0]
  const secondary = publicPosts.slice(1, 3)
  const upcomingEvents = events
    .filter((event) => new Date(event.date).getTime() >= Date.now() - 86400000)
    .slice(0, 3)
  const departmentById = (id) => departments.find((item) => item.id === id) || null

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
        <div
          className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-brand-700/35 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-gold-400/12 blur-[100px]"
          aria-hidden="true"
        />

        <div className="container-page relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-400" />
              </span>
              Periode 2026 · {departments.length || 6} departemen
            </span>

            <h1 className="mt-6 text-[38px] font-extrabold leading-[1.05] tracking-tight sm:text-[52px]">
              Bergerak bersama,
              <br />
              <span className="font-display font-normal italic text-gold-300">berkarya</span> untuk
              sekitar.
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/60">
              QAFCO adalah organisasi mahasiswa yang menghimpun energi lintas departemen. Satu tempat
              untuk berita resmi, agenda kegiatan, dan koordinasi internal yang rapi.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/berita" className="btn-primary">
                Baca berita terbaru <ArrowRight size={16} />
              </Link>
              <Link
                to="/daftar"
                className="btn border border-white/15 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10"
              >
                Gabung sebagai anggota
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[
                ['Departemen', departments.length || 6],
                ['Publikasi', publicPosts.length || '—'],
                ['Tingkat akses', 3],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/35">
                    {label}
                  </dt>
                  <dd className="mt-1 text-2xl font-extrabold tracking-tight text-white">
                    <CountUp value={value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Portal preview */}
          <div className="relative animate-rise delay-2">
            <div
              className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-brand-500/25 via-transparent to-gold-400/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.06] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Portal anggota
                </div>
                <div className="flex gap-1">
                  {['Admin', 'Ketua', 'Anggota'].map((role) => (
                    <span
                      key={role}
                      className="rounded-md bg-white/8 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white/55"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-ink-950/50 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-300/80">
                  Berita terbaru
                </p>
                {loading ? (
                  <div className="mt-3 space-y-2">
                    <div className="h-3 w-4/5 animate-pulse rounded bg-white/10" />
                    <div className="h-3 w-2/3 animate-pulse rounded bg-white/10" />
                  </div>
                ) : featured ? (
                  <>
                    <p className="mt-2 text-[15px] font-bold leading-snug text-white">{featured.title}</p>
                    <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-white/45">
                      {featured.excerpt}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-[11px]">
                      <span className="text-white/50">
                        {departmentById(featured.departmentId)?.short || 'QAFCO'}
                      </span>
                      <Link
                        to={`/berita/${featured.id}`}
                        className="inline-flex items-center gap-1 font-semibold text-gold-300"
                      >
                        Baca <ArrowUpRight size={12} />
                      </Link>
                    </div>
                  </>
                ) : (
                  <p className="mt-2 text-[12px] text-white/45">Belum ada publikasi.</p>
                )}
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/45">
                    <CalendarDays size={11} /> Agenda
                  </div>
                  {upcomingEvents[0] ? (
                    <>
                      <p className="mt-2 line-clamp-2 text-[12px] font-semibold leading-snug text-white">
                        {upcomingEvents[0].title}
                      </p>
                      <p className="mt-1 text-[10px] text-white/40">
                        {new Date(upcomingEvents[0].date).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                        })}{' '}
                        · {upcomingEvents[0].time || 'TBA'}
                      </p>
                    </>
                  ) : (
                    <p className="mt-2 text-[11px] text-white/40">Belum ada agenda.</p>
                  )}
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/45">
                    <Lock size={11} /> Akses
                  </div>
                  <p className="mt-2 text-[12px] font-semibold leading-snug text-white">
                    Berita sesuai departemen
                  </p>
                  <p className="mt-1 text-[10px] text-white/40">Publik · anggota · internal</p>
                </div>
              </div>

              <Link
                to="/login"
                className="mt-4 flex w-full items-center justify-between rounded-xl bg-white px-4 py-2.5 text-[13px] font-bold text-ink-900 transition hover:bg-white/90"
              >
                Masuk ke portal
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Values strip */}
        <div className="container-page relative pb-12">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div key={value.title} className="bg-ink-950/40 p-5">
                <value.icon size={18} className="text-gold-300" />
                <p className="mt-3 text-[13px] font-bold text-white">{value.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-white/40">{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ticker kabar terbaru */}
        {publicPosts.length > 0 && (
          <div className="relative border-t border-white/10 bg-ink-950/70">
            <div className="container-page flex items-center gap-4 py-3">
              <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">
                <Newspaper size={12} /> Kabar terbaru
              </span>
              <div className="ticker relative flex-1 overflow-hidden">
                <div className="ticker-track flex w-max items-center gap-10 text-[12px] text-white/55">
                  {[...publicPosts.slice(0, 5), ...publicPosts.slice(0, 5)].map((post, index) => (
                    <Link
                      key={`${post.id}-${index}`}
                      to={`/berita/${post.id}`}
                      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap transition hover:text-white"
                    >
                      <span className="h-1 w-1 rounded-full bg-gold-400/70" />
                      {post.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Berita */}
      <section className="container-page pt-16 sm:pt-20">
        <SectionHeading
          eyebrow="Kabar organisasi"
          title="Berita & pengumuman terbaru"
          description="Informasi resmi dari pengurus, ketua departemen, dan administrator organisasi."
          action={
            <Link to="/berita" className="btn-ghost shrink-0">
              Semua berita <ArrowRight size={15} />
            </Link>
          }
        />

        {loading ? (
          <Spinner />
        ) : featured ? (
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
            <PostCard post={featured} department={departmentById(featured.departmentId)} featured />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {secondary.map((post) => (
                <PostCard key={post.id} post={post} department={departmentById(post.departmentId)} />
              ))}
              {secondary.length < 2 && (
                <div className="card flex flex-col justify-center p-6">
                  <Newspaper size={22} className="text-brand-600" />
                  <h3 className="mt-3 text-sm font-bold text-ink-900">Arsip berita organisasi</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-500">
                    Semua publikasi tersimpan rapi dan dapat dibaca kembali kapan saja.
                  </p>
                  <Link to="/berita" className="mt-4 text-[13px] font-semibold text-brand-700">
                    Buka arsip →
                  </Link>
                </div>
              )}
            </div>
          </div>
        ) : (
          <EmptyState
            className="mt-8"
            icon={Newspaper}
            title="Belum ada publikasi"
            description="Berita akan tampil di sini setelah administrator menerbitkannya."
            action={
              <Link to="/login" className="btn-soft">
                Masuk portal
              </Link>
            }
          />
        )}
      </section>

      {/* Departemen */}
      <section className="container-page pt-20">
        <SectionHeading
          eyebrow="Struktur organisasi"
          title="Enam departemen, satu tujuan"
          description="Setiap departemen punya fokus kerja, ketua, dan kanal informasinya sendiri."
          action={
            <Link to="/departemen" className="btn-ghost shrink-0">
              Lihat struktur <ArrowRight size={15} />
            </Link>
          }
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(loading ? [] : departments).map((department) => (
            <DepartmentCard key={department.id} department={department} />
          ))}
        </div>
        {loading && <Spinner />}
      </section>

      {/* Agenda + portal */}
      <section className="container-page pt-20">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="card p-6 sm:p-8">
            <SectionHeading
              eyebrow="Agenda"
              title="Kegiatan terdekat"
              action={
                <Link to="/agenda" className="btn-ghost shrink-0">
                  Semua agenda
                </Link>
              }
            />
            <div className="mt-6 space-y-3">
              {upcomingEvents.length ? (
                upcomingEvents.map((event) => <EventCard key={event.id} event={event} compact />)
              ) : (
                <p className="rounded-xl bg-ink-900/4 px-4 py-6 text-center text-[13px] text-ink-500">
                  Belum ada agenda yang dijadwalkan.
                </p>
              )}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-ink-900 p-7 text-white sm:p-8">
            <div className="absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
            <div
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-600/40 blur-[70px]"
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10">
                <Globe2 size={20} className="text-gold-300" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold leading-snug">
                Satu akun untuk seluruh kebutuhan anggota.
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/55">
                Masuk untuk membaca pengumuman departemen, mengikuti agenda internal, dan menerima berita
                langsung dari ketua Anda.
              </p>
              <ul className="mt-5 space-y-2 text-[12px] text-white/60">
                {['Berita sesuai departemen', 'Agenda internal', 'Kelola konten untuk pengurus'].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-gold-400" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
              <Link
                to="/login"
                className="mt-auto inline-flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 pt-3 text-[13px] font-bold text-ink-900 transition hover:bg-white/90"
              >
                Masuk ke portal
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Visi */}
      <section className="container-page pt-20">
        <div className="relative overflow-hidden rounded-3xl border border-ink-900/8 bg-white p-8 sm:p-12">
          <Quote size={40} className="text-brand-200" />
          <p className="mt-4 max-w-3xl font-display text-2xl leading-snug text-ink-900 sm:text-[32px]">
            “Menjadi wadah yang membuat setiap anggota tumbuh, dan setiap program memberi manfaat yang
            bisa dirasakan.”
          </p>
          <p className="mt-5 text-[13px] font-semibold text-ink-500">Visi Organisasi · Periode 2026</p>
          <Link
            to="/tentang"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5"
          >
            Kenali QAFCO lebih dekat <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  )
}
