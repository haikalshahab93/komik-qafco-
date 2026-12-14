import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Info, Newspaper, Search } from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import PostCard from '../components/PostCard.jsx'
import { EmptyState, PageHero, Spinner } from '../components/Ui.jsx'

const TABS = [
  { value: 'all', label: 'Semua' },
  { value: 'berita', label: 'Berita' },
  { value: 'pengumuman', label: 'Pengumuman' },
]

export default function News() {
  const { posts, departments, loading } = useData()
  const { isAuthenticated } = useAuth()
  const [type, setType] = useState('all')
  const [departmentId, setDepartmentId] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    return posts.filter((post) => {
      if (type !== 'all' && post.type !== type) return false
      if (departmentId !== 'all' && post.departmentId !== departmentId) return false
      if (keyword) {
        const haystack = `${post.title} ${post.excerpt} ${post.authorName}`.toLowerCase()
        if (!haystack.includes(keyword)) return false
      }
      return true
    })
  }, [posts, type, departmentId, search])

  return (
    <>
      <PageHero
        eyebrow="Publikasi"
        title="Berita & pengumuman"
        description="Kumpulan informasi resmi organisasi: program kerja, kegiatan, dan pengumuman dari setiap departemen."
      />

      <section className="container-page -mt-8 pb-4">
        <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="flex gap-1 rounded-xl bg-ink-900/4 p-1">
            {TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setType(tab.value)}
                className={`rounded-lg px-3.5 py-2 text-[13px] font-semibold transition ${
                  type === tab.value
                    ? 'bg-white text-ink-900 shadow-sm'
                    : 'text-ink-500 hover:text-ink-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:justify-end">
            <select
              value={departmentId}
              onChange={(event) => setDepartmentId(event.target.value)}
              className="input sm:max-w-[220px]"
              aria-label="Filter departemen"
            >
              <option value="all">Semua departemen</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
            <div className="relative sm:w-60">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari judul atau penulis…"
                className="input pl-9"
                aria-label="Cari berita"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pb-10">
        {loading ? (
          <Spinner />
        ) : filtered.length ? (
          <>
            <p className="mb-5 text-[13px] text-ink-400">
              Menampilkan <strong className="text-ink-700">{filtered.length}</strong> publikasi
              {isAuthenticated && ' yang boleh Anda akses'}
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  department={departments.find((item) => item.id === post.departmentId)}
                />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            icon={Newspaper}
            title="Tidak ada publikasi yang cocok"
            description="Coba ubah kata kunci, jenis publikasi, atau filter departemen."
            action={
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setType('all')
                  setDepartmentId('all')
                  setSearch('')
                }}
              >
                Reset filter
              </button>
            }
          />
        )}

        {!isAuthenticated && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-100 bg-brand-50/70 p-6 sm:flex-row sm:items-center">
            <div className="flex gap-3">
              <Info size={18} className="mt-0.5 shrink-0 text-brand-600" />
              <div>
                <p className="text-sm font-bold text-ink-900">Ada informasi khusus anggota</p>
                <p className="mt-1 text-[13px] text-ink-500">
                  Pengumuman internal dan berita departemen hanya tampil setelah Anda masuk sebagai
                  anggota aktif.
                </p>
              </div>
            </div>
            <Link to="/login" className="btn-primary shrink-0">
              Masuk portal
            </Link>
          </div>
        )}
      </section>
    </>
  )
}
