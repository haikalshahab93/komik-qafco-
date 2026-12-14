import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Search, ShieldAlert, Users } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { fetchUsers, updateUser } from '../../lib/api.js'
import { RoleBadge, StatusBadge } from '../../components/Badges.jsx'
import { EmptyState, ErrorNotice, Spinner, StatCard } from '../../components/Ui.jsx'
import { formatDate, initials } from '../../lib/ui.js'

export default function ManageUsers() {
  const { profile, isAdmin, refreshProfile, demoMode } = useAuth()
  const { departments } = useData()
  const { push } = useToast()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [busyUid, setBusyUid] = useState(null)

  const load = async () => {
    try {
      setError('')
      setUsers(await fetchUsers())
    } catch (loadError) {
      setError(loadError?.message || 'Gagal memuat pengguna.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false)
      return
    }
    load()
  }, [isAdmin])

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    return users
      .filter((user) => (status === 'all' ? true : user.status === status))
      .filter((user) =>
        keyword ? `${user.name} ${user.email}`.toLowerCase().includes(keyword) : true,
      )
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
  }, [users, search, status])

  if (!isAdmin) {
    return (
      <EmptyState
        icon={ShieldAlert}
        title="Khusus administrator"
        description="Halaman pengelolaan pengguna hanya dapat dibuka oleh administrator organisasi."
      />
    )
  }

  const apply = async (user, patch, message) => {
    setBusyUid(user.uid)
    try {
      await updateUser(user.uid, patch)
      await load()
      if (user.uid === profile?.uid) await refreshProfile()
      push(message)
    } catch (updateError) {
      push(updateError?.message || 'Gagal memperbarui pengguna.', 'error')
    } finally {
      setBusyUid(null)
    }
  }

  const pending = users.filter((user) => user.status === 'pending')
  const active = users.filter((user) => user.status === 'active')

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">Pengguna & akses</h1>
        <p className="mt-1 text-[13px] text-ink-500">
          Aktifkan akun baru, tetapkan peran, dan tempatkan anggota pada departemen yang sesuai.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total akun" value={users.length} icon={Users} tone="ink" />
        <StatCard label="Aktif" value={active.length} icon={CheckCircle2} tone="emerald" />
        <StatCard label="Menunggu" value={pending.length} icon={ShieldAlert} tone="amber" />
      </div>

      {demoMode && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[12px] leading-relaxed text-amber-900">
          Mode demo: perubahan peran dan status langsung berlaku. Akun demo memakai kata sandi yang
          tertera di halaman masuk.
        </div>
      )}

      <ErrorNotice>{error}</ErrorNotice>

      <div className="card flex flex-col gap-2.5 p-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama atau email…"
            className="input pl-9"
          />
        </div>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="input sm:w-48">
          <option value="all">Semua status</option>
          <option value="active">Aktif</option>
          <option value="pending">Menunggu persetujuan</option>
        </select>
      </div>

      {loading ? (
        <Spinner />
      ) : filtered.length ? (
        <div className="card overflow-hidden">
          <div className="hidden grid-cols-[2fr_1.1fr_1fr_1fr_auto] gap-3 border-b border-ink-900/8 bg-ink-900/3 px-5 py-2.5 text-[10px] font-bold uppercase tracking-wider text-ink-400 lg:grid">
            <span>Anggota</span>
            <span>Departemen</span>
            <span>Peran</span>
            <span>Status</span>
            <span />
          </div>
          <div className="divide-y divide-ink-900/6">
            {filtered.map((user) => {
              const isSelf = user.uid === profile?.uid
              const busy = busyUid === user.uid
              return (
                <div
                  key={user.uid}
                  className={`grid gap-3 px-4 py-4 sm:px-5 lg:grid-cols-[2fr_1.1fr_1fr_1fr_auto] lg:items-center ${
                    busy ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-[11px] font-bold text-white">
                      {initials(user.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-ink-900">
                        {user.name} {isSelf && <span className="text-[11px] text-ink-400">(Anda)</span>}
                      </p>
                      <p className="truncate text-[11px] text-ink-400">{user.email}</p>
                      <p className="mt-0.5 text-[10px] text-ink-300">
                        Daftar {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 lg:block">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-ink-400 lg:hidden">
                      Dept
                    </span>
                    <select
                      value={user.departmentId || ''}
                      disabled={busy}
                      onChange={(event) =>
                        apply(
                          user,
                          { departmentId: event.target.value || null },
                          'Departemen pengguna diperbarui.',
                        )
                      }
                      className="input py-1.5 text-[12px]"
                      aria-label={`Departemen ${user.name}`}
                    >
                      <option value="">Belum ditetapkan</option>
                      {departments.map((department) => (
                        <option key={department.id} value={department.id}>
                          {department.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2 lg:block">
                    {user.role === 'admin' && isSelf ? (
                      <RoleBadge role={user.role} />
                    ) : (
                      <select
                        value={user.role}
                        disabled={busy || isSelf}
                        onChange={(event) =>
                          apply(user, { role: event.target.value }, 'Peran pengguna diperbarui.')
                        }
                        className="input py-1.5 text-[12px]"
                        aria-label={`Peran ${user.name}`}
                      >
                        <option value="member">Anggota</option>
                        <option value="leader">Ketua</option>
                        <option value="admin">Administrator</option>
                      </select>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusBadge status={user.status} />
                    {user.status === 'pending' && (
                      <span className="text-[11px] text-ink-400">
                        Belum dapat membuka portal
                      </span>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-1.5">
                    {user.status === 'pending' ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          apply(user, { status: 'active' }, `Akun ${user.name} diaktifkan.`)
                        }
                        className="btn-primary h-8 px-2.5 text-[11px]"
                      >
                        <CheckCircle2 size={13} /> Setujui
                      </button>
                    ) : isSelf ? (
                      <span className="rounded-lg bg-ink-900/4 px-2 py-1.5 text-[11px] text-ink-400">
                        Akun Anda
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          apply(user, { status: 'pending' }, `Akun ${user.name} dinonaktifkan.`)
                        }
                        className="btn-ghost h-8 px-2.5 text-[11px]"
                      >
                        Nonaktifkan
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <EmptyState
          icon={Users}
          title="Tidak ada pengguna yang cocok"
          description="Ubah pencarian atau filter status untuk melihat akun lain."
        />
      )}

      <p className="text-[11px] leading-relaxed text-ink-400">
        Catatan: akun masuk dibuat melalui halaman daftar (Firebase Authentication). Administrator
        hanya mengatur peran, departemen, dan status persetujuan.
      </p>
    </div>
  )
}
