import { useState } from 'react'
import { Layers, Pencil, Plus, ShieldAlert, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { deleteDepartment, saveDepartment, seedSampleContent } from '../../lib/api.js'
import Modal from '../../components/Modal.jsx'
import DeptIcon from '../../components/DeptIcon.jsx'
import { EmptyState, ErrorNotice } from '../../components/Ui.jsx'
import { COLOR_OPTIONS, deptTheme } from '../../lib/ui.js'

const ICON_OPTIONS = ['Compass', 'Megaphone', 'GraduationCap', 'HeartHandshake', 'Sparkles', 'Trophy', 'Users']

const blankForm = {
  name: '',
  slug: '',
  short: '',
  tagline: '',
  description: '',
  leaderName: '',
  color: 'indigo',
  icon: 'Users',
  order: 99,
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export default function ManageDepartments() {
  const { isAdmin, profile, demoMode } = useAuth()
  const { departments, refresh } = useData()
  const { push } = useToast()
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(blankForm)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!isAdmin) {
    return (
      <EmptyState
        icon={ShieldAlert}
        title="Khusus administrator"
        description="Pengelolaan departemen hanya dapat dilakukan oleh administrator organisasi."
      />
    )
  }

  const openCreate = () => {
    setEditingId(null)
    setForm({ ...blankForm, order: departments.length + 1 })
    setError('')
    setOpen(true)
  }

  const openEdit = (department) => {
    setEditingId(department.id)
    setForm({
      name: department.name || '',
      slug: department.slug || '',
      short: department.short || '',
      tagline: department.tagline || '',
      description: department.description || '',
      leaderName: department.leaderName || '',
      color: department.color || 'indigo',
      icon: department.icon || 'Users',
      order: department.order || 99,
    })
    setError('')
    setOpen(true)
  }

  const update = (key) => (event) =>
    setForm((current) => ({
      ...current,
      [key]: key === 'order' ? Number(event.target.value) : event.target.value,
      ...(key === 'name' && !editingId ? { slug: slugify(event.target.value) } : {}),
    }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!form.name.trim() || !form.slug.trim()) {
      setError('Nama dan slug departemen wajib diisi.')
      return
    }
    setBusy(true)
    try {
      await saveDepartment(form, editingId)
      await refresh()
      push(editingId ? 'Departemen diperbarui.' : 'Departemen ditambahkan.')
      setOpen(false)
    } catch (saveError) {
      setError(saveError?.message || 'Gagal menyimpan departemen.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (department) => {
    if (
      !window.confirm(
        `Hapus departemen "${department.name}"? Publikasi dan agenda yang terkait tidak ikut terhapus.`,
      )
    ) {
      return
    }
    try {
      await deleteDepartment(department.id)
      await refresh()
      push('Departemen dihapus.')
    } catch (deleteError) {
      push(deleteError?.message || 'Gagal menghapus departemen.', 'error')
    }
  }

  const seed = async () => {
    if (!window.confirm('Muat data contoh? Data dengan ID yang sama akan ditimpa.')) return
    try {
      await seedSampleContent(profile)
      await refresh()
      push('Data contoh dimuat.')
    } catch (seedError) {
      push(seedError?.message || 'Gagal memuat data contoh.', 'error')
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Departemen</h1>
          <p className="mt-1 text-[13px] text-ink-500">
            Atur struktur departemen, ketua, dan identitas visual yang tampil di situs.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {demoMode && (
            <button type="button" onClick={seed} className="btn-ghost">
              Muat data contoh
            </button>
          )}
          <button type="button" onClick={openCreate} className="btn-primary">
            <Plus size={15} /> Departemen baru
          </button>
        </div>
      </div>

      {departments.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {departments.map((department) => {
            const theme = deptTheme(department.color)
            return (
              <div key={department.id} className="card flex flex-col p-5">
                <div className="flex items-start justify-between">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl ${theme.chip}`}>
                    <DeptIcon name={department.icon} size={20} />
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(department)}
                      className="grid h-8 w-8 place-items-center rounded-lg text-ink-400 hover:bg-ink-900/5 hover:text-ink-800"
                      title="Ubah departemen"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(department)}
                      className="grid h-8 w-8 place-items-center rounded-lg text-red-500 hover:bg-red-50"
                      title="Hapus departemen"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <h3 className="mt-4 text-[15px] font-bold leading-snug text-ink-900">{department.name}</h3>
                <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-ink-500">
                  {department.tagline}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-ink-900/6 pt-3 text-[11px] text-ink-400">
                  <span className="truncate">{department.leaderName || 'Ketua belum ditetapkan'}</span>
                  <span className="rounded bg-ink-900/5 px-1.5 py-0.5 font-mono">{department.slug}</span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={Layers}
          title="Belum ada departemen"
          description="Tambahkan departemen pertama atau muat data contoh untuk mulai."
          action={
            <button type="button" onClick={openCreate} className="btn-primary">
              <Plus size={15} /> Departemen baru
            </button>
          }
        />
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editingId ? 'Ubah departemen' : 'Departemen baru'}
        description="Slug dipakai pada alamat halaman publik departemen."
        width="max-w-xl"
      >
        <form onSubmit={submit} className="space-y-4">
          <ErrorNotice>{error}</ErrorNotice>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="dept-name" className="label">
                Nama departemen
              </label>
              <input
                id="dept-name"
                value={form.name}
                onChange={update('name')}
                className="input"
                placeholder="Departemen Media & Informasi"
                required
              />
            </div>
            <div>
              <label htmlFor="dept-slug" className="label">
                Slug URL
              </label>
              <input
                id="dept-slug"
                value={form.slug}
                onChange={update('slug')}
                className="input font-mono text-[12px]"
                placeholder="media-informasi"
                required
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="dept-short" className="label">
                Nama pendek
              </label>
              <input
                id="dept-short"
                value={form.short}
                onChange={update('short')}
                className="input"
                placeholder="Media"
              />
            </div>
            <div>
              <label htmlFor="dept-leader" className="label">
                Nama ketua
              </label>
              <input
                id="dept-leader"
                value={form.leaderName}
                onChange={update('leaderName')}
                className="input"
                placeholder="Nama ketua departemen"
              />
            </div>
          </div>
          <div>
            <label htmlFor="dept-tagline" className="label">
              Tagline
            </label>
            <input
              id="dept-tagline"
              value={form.tagline}
              onChange={update('tagline')}
              className="input"
              placeholder="Satu kalimat tentang fokus departemen"
            />
          </div>
          <div>
            <label htmlFor="dept-description" className="label">
              Deskripsi
            </label>
            <textarea
              id="dept-description"
              value={form.description}
              onChange={update('description')}
              rows={3}
              className="input resize-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="label">Warna</span>
              <div className="flex flex-wrap gap-2">
                {COLOR_OPTIONS.map((color) => {
                  const theme = deptTheme(color)
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setForm({ ...form, color })}
                      className={`h-8 w-8 rounded-lg bg-gradient-to-br ${theme.gradient} ${
                        form.color === color ? 'ring-2 ring-ink-900 ring-offset-2' : ''
                      }`}
                      aria-label={`Warna ${color}`}
                    />
                  )
                })}
              </div>
            </div>
            <div>
              <label htmlFor="dept-icon" className="label">
                Ikon
              </label>
              <select id="dept-icon" value={form.icon} onChange={update('icon')} className="input">
                {ICON_OPTIONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col-reverse gap-2 border-t border-ink-900/8 pt-4 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setOpen(false)} className="btn-ghost">
              Batal
            </button>
            <button type="submit" disabled={busy} className="btn-primary">
              {busy ? 'Menyimpan…' : 'Simpan departemen'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
