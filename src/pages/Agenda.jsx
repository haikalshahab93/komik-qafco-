import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, CalendarX2, ChevronRight } from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import EventCard from '../components/EventCard.jsx'
import { EmptyState, PageHero, Spinner } from '../components/Ui.jsx'
import { formatDate } from '../lib/ui.js'

export default function Agenda() {
  const { events, departments, loading } = useData()
  const [mode, setMode] = useState('upcoming')
  const [departmentId, setDepartmentId] = useState('all')

  const today = new Date().setHours(0, 0, 0, 0)

  const filtered = useMemo(() => {
    const list = events.filter((event) =>
      departmentId === 'all' ? true : event.departmentId === departmentId,
    )
    if (mode === 'upcoming') {
      return list
        .filter((event) => new Date(event.date).getTime() >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
    }
    return list
      .filter((event) => new Date(event.date).getTime() < today)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [events, departmentId, mode, today])

  const grouped = filtered.reduce((acc, event) => {
    const key = new Date(event.date).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    acc[key] = acc[key] || []
    acc[key].push(event)
    return acc
  }, {})

  return (
    <>
      <PageHero
        eyebrow="Jadwal"
        title="Agenda kegiatan"
        description="Rapat, kelas, pengabdian, dan acara organisasi. Agenda internal hanya tampil setelah Anda masuk sebagai anggota."
      />

      <section className="container-page py-12">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1 rounded-xl bg-ink-900/4 p-1">
            {[
              ['upcoming', 'Akan datang'],
              ['past', 'Sudah lewat'],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                className={`rounded-lg px-4 py-2 text-[13px] font-semibold transition ${
                  mode === value ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <select
            value={departmentId}
            onChange={(event) => setDepartmentId(event.target.value)}
            className="input sm:max-w-[240px]"
            aria-label="Filter departemen"
          >
            <option value="all">Semua departemen</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <Spinner />
        ) : filtered.length ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-8">
              {Object.entries(grouped).map(([month, list]) => (
                <div key={month}>
                  <h2 className="mb-3 flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-ink-400">
                    <CalendarDays size={14} /> {month}
                  </h2>
                  <div className="space-y-3">
                    {list.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <aside className="space-y-5">
              <div className="card p-6">
                <h3 className="text-sm font-bold text-ink-900">Ringkasan</h3>
                <dl className="mt-4 space-y-3 text-[13px]">
                  {[
                    ['Agenda tampil', filtered.length],
                    ['Departemen difilter', departmentId === 'all' ? 'Semua' : departments.find((d) => d.id === departmentId)?.short],
                    ['Hari ini', formatDate(new Date())],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-3">
                      <dt className="text-ink-400">{label}</dt>
                      <dd className="font-semibold text-ink-800">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-6">
                <h3 className="text-sm font-bold text-ink-900">Agenda khusus anggota</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink-500">
                  Sebagian agenda hanya untuk departemen tertentu. Masuk untuk melihat jadwal lengkap
                  departemen Anda.
                </p>
                <Link
                  to="/login"
                  className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-700"
                >
                  Masuk portal <ChevronRight size={14} />
                </Link>
              </div>
            </aside>
          </div>
        ) : (
          <EmptyState
            className="mt-8"
            icon={CalendarX2}
            title={mode === 'upcoming' ? 'Belum ada agenda mendatang' : 'Belum ada agenda lampau'}
            description="Agenda baru akan tampil di sini setelah pengurus menambahkannya."
          />
        )}
      </section>
    </>
  )
}
