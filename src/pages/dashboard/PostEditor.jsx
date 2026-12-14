import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Loader2, Save, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { deletePost, savePost } from '../../lib/api.js'
import { EmptyState, ErrorNotice } from '../../components/Ui.jsx'
import { AUDIENCE_LABEL } from '../../lib/ui.js'

const EMPTY = {
  title: '',
  type: 'berita',
  audience: 'public',
  departmentId: '',
  excerpt: '',
  content: '',
  published: true,
  pinned: false,
}

export default function PostEditor() {
  const { id } = useParams()
  const editing = Boolean(id)
  const { profile, isAdmin, isLeader } = useAuth()
  const { posts, departments, loading, refresh } = useData()
  const { push } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY)
  const [ready, setReady] = useState(!editing)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const original = editing ? posts.find((post) => post.id === id) : null
  const allowed = !editing || isAdmin || (isLeader && original?.authorId === profile?.uid)

  useEffect(() => {
    if (!editing) return
    if (!original) return
    setForm({
      title: original.title || '',
      type: original.type || 'berita',
      audience: original.audience || 'public',
      departmentId: original.departmentId || profile?.departmentId || '',
      excerpt: original.excerpt || '',
      content: original.content || '',
      published: original.published !== false,
      pinned: Boolean(original.pinned),
    })
    setReady(true)
  }, [editing, original, profile?.departmentId])

  useEffect(() => {
    if (!editing && profile?.departmentId) {
      setForm((current) => ({ ...current, departmentId: current.departmentId || profile.departmentId }))
    }
  }, [editing, profile?.departmentId])

  if (!isAdmin && !isLeader) {
    return (
      <EmptyState
        icon={Save}
        title="Akses terbatas"
        description="Hanya administrator dan ketua departemen yang dapat menulis publikasi."
        action={
          <Link to="/dashboard/berita" className="btn-ghost">
            Kembali
          </Link>
        }
      />
    )
  }

  if (editing && loading && !original) {
    return <div className="py-16 text-center text-sm text-ink-400">Memuat publikasi…</div>
  }

  if (editing && !original) {
    return (
      <EmptyState
        icon={Save}
        title="Publikasi tidak ditemukan"
        description="Publikasi ini sudah dihapus atau tidak dapat Anda akses."
        action={
          <Link to="/dashboard/berita" className="btn-ghost">
            Kembali
          </Link>
        }
      />
    )
  }

  if (!allowed) {
    return (
      <EmptyState
        icon={Save}
        title="Bukan publikasi Anda"
        description="Anda hanya dapat mengubah publikasi yang Anda tulis sendiri."
        action={
          <Link to="/dashboard/berita" className="btn-ghost">
            Kembali
          </Link>
        }
      />
    )
  }

  const update = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setForm((current) => ({ ...current, [key]: value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!form.title.trim()) return setError('Judul wajib diisi.')
    if (!form.content.trim()) return setError('Isi publikasi wajib diisi.')
    if (form.audience === 'department' && !form.departmentId) {
      return setError('Pilih departemen tujuan untuk publikasi internal departemen.')
    }

    setBusy(true)
    try {
      await savePost(
        {
          ...form,
          departmentId: form.departmentId || profile?.departmentId || null,
          authorId: original?.authorId || profile?.uid,
          authorName: original?.authorName || profile?.name,
          authorPosition: original?.authorPosition || profile?.position,
        },
        id,
      )
      await refresh()
      push(editing ? 'Publikasi diperbarui.' : 'Publikasi dibuat.')
      navigate('/dashboard/berita')
    } catch (saveError) {
      setError(saveError?.message || 'Gagal menyimpan publikasi.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async () => {
    if (!window.confirm('Hapus publikasi ini?')) return
    try {
      await deletePost(id)
      await refresh()
      push('Publikasi dihapus.')
      navigate('/dashboard/berita')
    } catch (deleteError) {
      push(deleteError?.message || 'Gagal menghapus.', 'error')
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/dashboard/berita"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft size={15} /> Kembali
        </Link>
        {editing && (
          <button type="button" onClick={remove} className="btn-danger h-9 px-3 text-[12px]">
            <Trash2 size={14} /> Hapus
          </button>
        )}
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">
          {editing ? 'Ubah publikasi' : 'Tulis publikasi baru'}
        </h1>
        <p className="mt-1 text-[13px] text-ink-500">
          Publikasi publik tampil di situs. Publikasi anggota dan departemen hanya tampil di portal.
        </p>
      </div>

      <ErrorNotice>{error}</ErrorNotice>

      {ready && (
        <form onSubmit={submit} className="card space-y-5 p-5 sm:p-6">
          <div>
            <label htmlFor="title" className="label">
              Judul
            </label>
            <input
              id="title"
              value={form.title}
              onChange={update('title')}
              className="input text-[15px] font-semibold"
              placeholder="Judul yang jelas dan informatif"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="type" className="label">
                Jenis
              </label>
              <select id="type" value={form.type} onChange={update('type')} className="input">
                <option value="berita">Berita</option>
                <option value="pengumuman">Pengumuman</option>
              </select>
            </div>
            <div>
              <label htmlFor="audience" className="label">
                Sasaran pembaca
              </label>
              <select id="audience" value={form.audience} onChange={update('audience')} className="input">
                {['public', 'members', 'department'].map((value) => (
                  <option key={value} value={value}>
                    {AUDIENCE_LABEL[value]}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-ink-400">
                {form.audience === 'public'
                  ? 'Terbaca siapa saja, termasuk pengunjung tanpa akun.'
                  : form.audience === 'members'
                    ? 'Hanya anggota aktif yang sudah masuk.'
                    : 'Hanya anggota aktif dari departemen yang dipilih.'}
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="department" className="label">
              Departemen penanggung jawab
            </label>
            {isAdmin ? (
              <select id="department" value={form.departmentId} onChange={update('departmentId')} className="input">
                <option value="">Tanpa departemen</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            ) : (
              <div className="flex items-center justify-between rounded-xl border border-ink-900/10 bg-ink-900/3 px-3.5 py-2.5 text-sm">
                <span className="font-medium text-ink-700">
                  {departments.find((item) => item.id === profile?.departmentId)?.name ||
                    'Belum ditetapkan'}
                </span>
                <span className="text-[11px] text-ink-400">Terkunci sesuai akun</span>
              </div>
            )}
            {isAdmin && form.audience === 'department' && (
              <p className="mt-1 text-[11px] text-ink-400">
                Departemen ini menentukan siapa yang boleh membaca publikasi.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="excerpt" className="label">
              Ringkasan
            </label>
            <textarea
              id="excerpt"
              value={form.excerpt}
              onChange={update('excerpt')}
              rows={2}
              className="input resize-none"
              placeholder="Dua kalimat ringkas tentang isi publikasi"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="content" className="label mb-0">
                Isi publikasi
              </label>
              <span className="text-[11px] text-ink-400">
                Format: ## judul, **tebal**, - daftar, &gt; kutipan
              </span>
            </div>
            <textarea
              id="content"
              value={form.content}
              onChange={update('content')}
              rows={12}
              className="input mt-1.5 resize-y font-mono text-[13px] leading-relaxed"
              placeholder={'## Ringkasan\n\nTulis isi publikasi di sini…'}
              required
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-900/10 p-3.5">
              <input
                type="checkbox"
                checked={form.published}
                onChange={update('published')}
                className="mt-0.5 h-4 w-4 accent-brand-600"
              />
              <span>
                <span className="block text-[13px] font-semibold text-ink-900">Terbitkan sekarang</span>
                <span className="text-[11px] text-ink-400">Jika tidak dicentang, disimpan sebagai draf.</span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-900/10 p-3.5">
              <input
                type="checkbox"
                checked={form.pinned}
                onChange={update('pinned')}
                className="mt-0.5 h-4 w-4 accent-brand-600"
              />
              <span>
                <span className="block text-[13px] font-semibold text-ink-900">Sematkan di atas</span>
                <span className="text-[11px] text-ink-400">Untuk pengumuman penting.</span>
              </span>
            </label>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-ink-900/8 pt-4 sm:flex-row sm:justify-end">
            <Link to="/dashboard/berita" className="btn-ghost">
              Batal
            </Link>
            <button type="submit" disabled={busy} className="btn-primary">
              {busy ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {busy ? 'Menyimpan…' : editing ? 'Simpan perubahan' : 'Simpan publikasi'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
