import { useState } from 'react'
import { Loader2, LogOut, Save } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { updateUser } from '../../lib/api.js'
import { RoleBadge, StatusBadge } from '../../components/Badges.jsx'
import { DemoNotice, ErrorNotice } from '../../components/Ui.jsx'
import { formatDate, initials } from '../../lib/ui.js'

export default function Profile() {
  const { profile, refreshProfile, signOut } = useAuth()
  const { departments } = useData()
  const { push } = useToast()
  const [form, setForm] = useState({
    name: profile?.name || '',
    position: profile?.position || '',
    bio: profile?.bio || '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const department = departments.find((item) => item.id === profile?.departmentId)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!form.name.trim()) {
      setError('Nama tidak boleh kosong.')
      return
    }
    setBusy(true)
    try {
      await updateUser(profile.uid, {
        name: form.name.trim(),
        position: form.position.trim(),
        bio: form.bio.trim(),
      })
      await refreshProfile()
      push('Profil diperbarui.')
    } catch (saveError) {
      setError(saveError?.message || 'Gagal menyimpan profil.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Profil saya</h1>
        <p className="mt-1 text-[13px] text-ink-500">
          Perbarui data yang tampil pada publikasi dan kartu anggota.
        </p>
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-bold text-white">
            {initials(profile?.name)}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-extrabold text-ink-900">{profile?.name}</h2>
            <p className="truncate text-[13px] text-ink-500">{profile?.email}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <RoleBadge role={profile?.role} />
              <StatusBadge status={profile?.status} />
              <span className="chip bg-ink-900/5 text-ink-600">{department?.name || 'Tanpa departemen'}</span>
            </div>
          </div>
        </div>

        <dl className="mt-5 grid gap-3 border-t border-ink-900/8 pt-4 text-[12px] sm:grid-cols-2">
          <div>
            <dt className="text-ink-400">Bergabung</dt>
            <dd className="font-medium text-ink-800">{formatDate(profile?.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-ink-400">Departemen</dt>
            <dd className="font-medium text-ink-800">{department?.name || 'Belum ditetapkan'}</dd>
          </div>
        </dl>
      </div>

      <ErrorNotice>{error}</ErrorNotice>

      <form onSubmit={submit} className="card space-y-4 p-5 sm:p-6">
        <div>
          <label htmlFor="profile-name" className="label">
            Nama lengkap
          </label>
          <input
            id="profile-name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="input"
            required
          />
        </div>
        <div>
          <label htmlFor="profile-position" className="label">
            Jabatan
          </label>
          <input
            id="profile-position"
            value={form.position}
            onChange={(event) => setForm({ ...form, position: event.target.value })}
            className="input"
            placeholder="Contoh: Ketua Departemen Media"
          />
        </div>
        <div>
          <label htmlFor="profile-bio" className="label">
            Bio singkat
          </label>
          <textarea
            id="profile-bio"
            rows={3}
            value={form.bio}
            onChange={(event) => setForm({ ...form, bio: event.target.value })}
            className="input resize-none"
            placeholder="Ceritakan peran Anda di organisasi"
          />
        </div>

        <p className="text-[11px] text-ink-400">
          Email, peran, dan departemen hanya dapat diubah oleh administrator.
        </p>

        <div className="flex justify-end border-t border-ink-900/8 pt-4">
          <button type="submit" disabled={busy} className="btn-primary">
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {busy ? 'Menyimpan…' : 'Simpan profil'}
          </button>
        </div>
      </form>

      <DemoNotice />

      <button type="button" onClick={signOut} className="btn-ghost w-full">
        <LogOut size={16} /> Keluar dari akun
      </button>
    </div>
  )
}
