import { useMemo, useState } from 'react'
import { CalendarDays, CalendarPlus, Pencil, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { deleteEvent, saveEvent } from '../../lib/api.js'
import Modal from '../../components/Modal.jsx'
import { AudienceBadge } from '../../components/Badges.jsx'
import { EmptyState, ErrorNotice, Spinner } from '../../components/Ui.jsx'
import { AUDIENCE_LABEL, formatDate } from '../../lib/ui.js'

function toInputDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toISOString().slice(0, 10)
}

const blankForm = {
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  audience: 'members',
  departmentId: '',
}

export default function ManageEvents() {
  const { profile, isAdmin, isLeader } = useAuth()
  const { events, departments, loading, refresh } = useData()
  const { push } = useToast()
  const staff = isAdmin || isLeader

  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(blankForm)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [mode, setMode] = useState('upcoming')

  const today = new Date().setHours(0, 0, 0, 0)
  const filtered = useMemo(() => {
    const list = events.filter((event) =>
      mode === 'upcoming'
        ? new Date(event.date).getTime() >= today
        : new Date(event.date).getTime() < today,
    )
    return list.sort((a, b) =>
      mode === 'upcoming' ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date),
    )
  }, [events, mode, today])

  const canManage = (event) => isAdmin || (isLeader && event.departmentId === profile?.departmentId)

  const openCreate = () => {
    setEditingId(null)
    setForm({ ...blankForm, departmentId: profile?.departmentId || '' })
    setError('')
    setOpen(true)
  }

  const openEdit = (event) => {
    setEditingId(event.id)
    setForm({
      title: event.title || '',
      description: event.description || '',
      date: toInputDate(event.date),
      time: event.time || '',
      location: event.location || '',
      audience: event.audience || 'members',
      departmentId: event.departmentId || '',
    })
    setError('')
    setOpen(true)
  }

  const submit = async (submitEvent) => {
    submitEvent.preventDefault()
    setError('')
    if (!form.title.trim() || !form.date) {
      setError('Judul dan tanggal wajib diisi.')
      return
    }
    if (form.audience === 'department' && !form.departmentId) {
      setError('Pilih departemen untuk agenda internal departemen.')
      return
    }
    setBusy(true)
    try {
      await saveEvent(form, editingId)
      await refresh()
      push(editingId ? 'Agenda diperbarui.' : 'Agenda ditambahkan.')
      setOpen(false)
    } catch (saveError) {
      setError(saveError?.message || 'Gagal menyimpan agenda.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (event) => {
    if (!window.confirm(`Hapus agenda "${event.title}"?`)) return
    try {
      await deleteEvent(event.id)
      await refresh()
      push('Agenda dihapus.')
    } catch (deleteError) {
      push(deleteError?.message || 'Gagal menghapus agenda.', 'error')
    }
  }

  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Agenda organisasi</h1>
          <p className="mt-1 text-[13px] text-ink-500">
            Atur kegiatan publik dan internal. Agenda departemen hanya tampil untuk anggotanya.
          </p>
        </div>
        {staff && (
          <button type="button" onClick={openCreate} className="btn-primary shrink-0">
            <CalendarPlus size={15} /> Tambah agenda
          </button>
        )}
      </div>

      <div className="flex gap-1 rounded-xl bg-ink-900/4 p-1 sm:w-fit">
        {[
          ['upcoming', 'Akan datang'],
          ['past', 'Sudah lewat'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setMode(value)}
            className={`flex-1 rounded-lg px-4 py-2 text-[13px] font-semibold transition sm:flex-none ${
              mode === value ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <Spinner />
      ) : filtered.length ? (
        <div className="card divide-y divide-ink-900/6 overflow-hidden">
          {filtered.map((event) => (
            <div key={event.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink-900 text-white">
                <span className="text-[15px] font-bold leading-none">{new Date(event.date).getDate()}</span>
                <span className="mt-0.5 text-[9px] uppercase tracking-wider text-white/60">
                  {new Date(event.date).toLocaleDateString('id-ID', { month: 'short' }).replace('.', '')}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <p className="text-[14px] font-bold text-ink-900">{event.title}</p>
                  <AudienceBadge audience={event.audience} />
                </div>
                <p className="mt-0.5 line-clamp-1 text-[12px] text-ink-500">{event.description}</p>
                <p className="mt-1 text-[11px] text-ink-400">
                  {formatDate(event.date)} · {event.time || 'Waktu menyusul'} ·{' '}
                  {event.location || 'Lokasi menyusul'} ·{' '}
                  {departments.find((item) => item.id === event.departmentId)?.short || 'Umum'}
                </p>
              </div>
              {canManage(event) && (
                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(event)}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-ink-900/10 text-ink-500 hover:border-brand-200 hover:text-brand-700"
                    title="Ubah agenda"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(event)}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                    title="Hapus agenda"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={CalendarDays}
          title={mode === 'upcoming' ? 'Belum ada agenda mendatang' : 'Belum ada agenda lampau'}
          description="Tambahkan agenda agar anggota tahu jadwal kegiatan berikutnya."
          action={
            staff ? (
              <button type="button" onClick={openCreate} className="btn-primary">
                <CalendarPlus size={15} /> Tambah agenda
              </button>
            ) : null
          }
        />
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editingId ? 'Ubah agenda' : 'Tambah agenda'}
        description="Agenda publik tampil di halaman agenda situs."
      >
        <form onSubmit={submit} className="space-y-4">
          <ErrorNotice>{error}</ErrorNotice>
          <div>
            <label htmlFor="event-title" className="label">
              Judul kegiatan
            </label>
            <input
              id="event-title"
              value={form.title}
              onChange={update('title')}
              className="input"
              placeholder="Contoh: Rapat koordinasi bulanan"
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="event-date" className="label">
                Tanggal
              </label>
              <input
                id="event-date"
                type="date"
                value={form.date}
                onChange={update('date')}
                className="input"
                required
              />
            </div>
            <div>
              <label htmlFor="event-time" className="label">
                Waktu
              </label>
              <input
                id="event-time"
                type="time"
                value={form.time}
                onChange={update('time')}
                className="input"
              />
            </div>
          </div>
          <div>
            <label htmlFor="event-location" className="label">
              Lokasi
            </label>
            <input
              id="event-location"
              value={form.location}
              onChange={update('location')}
              className="input"
              placeholder="Ruang sekretariat / tautan rapat"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="event-audience" className="label">
                Sasaran
              </label>
              <select id="event-audience" value={form.audience} onChange={update('audience')} className="input">
                {['public', 'members', 'department'].map((value) => (
                  <option key={value} value={value}>
                    {AUDIENCE_LABEL[value]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="event-department" className="label">
                Departemen
              </label>
              <select
                id="event-department"
                value={form.departmentId}
                onChange={update('departmentId')}
                className="input"
                disabled={!isAdmin}
              >
                <option value="">Umum / tanpa departemen</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="event-description" className="label">
              Deskripsi
            </label>
            <textarea
              id="event-description"
              value={form.description}
              onChange={update('description')}
              rows={3}
              className="input resize-none"
              placeholder="Penjelasan singkat kegiatan"
            />
          </div>
          <div className="flex flex-col-reverse gap-2 border-t border-ink-900/8 pt-4 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setOpen(false)} className="btn-ghost">
              Batal
            </button>
            <button type="submit" disabled={busy} className="btn-primary">
              {busy ? 'Menyimpan…' : 'Simpan agenda'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
