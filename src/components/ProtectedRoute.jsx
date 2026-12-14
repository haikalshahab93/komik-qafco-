import { Hourglass, LogOut } from 'lucide-react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { FullPageLoader, DemoNotice } from './Ui.jsx'
import Logo from './Logo.jsx'

export default function ProtectedRoute({ children }) {
  const { loading, isAuthenticated, profile, signOut } = useAuth()
  const location = useLocation()

  if (loading) return <FullPageLoader label="Memeriksa akses akun…" />

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (profile?.status !== 'active') {
    return (
      <div className="min-h-screen bg-[#f6f7fb]">
        <div className="container-page flex h-16 items-center">
          <Logo />
        </div>
        <div className="container-page flex items-center justify-center py-10">
          <div className="card w-full max-w-md p-7 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-amber-600">
              <Hourglass size={24} />
            </span>
            <h1 className="mt-5 text-xl font-extrabold text-ink-900">Akun menunggu persetujuan</h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Halo <strong className="text-ink-800">{profile?.name}</strong>, pendaftaran Anda sudah
              tersimpan. Administrator perlu mengaktifkan akun dan menetapkan departemen sebelum Anda bisa
              membuka portal internal.
            </p>
            <div className="mt-4 rounded-xl bg-ink-900/4 px-4 py-3 text-left text-[12px] text-ink-600">
              <p>
                <span className="font-semibold text-ink-800">Email:</span> {profile?.email}
              </p>
              <p className="mt-1">
                <span className="font-semibold text-ink-800">Status:</span> Menunggu persetujuan admin
              </p>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <button type="button" onClick={signOut} className="btn-ghost">
                <LogOut size={16} /> Keluar
              </button>
              <a href="/" className="text-[13px] font-semibold text-brand-700 hover:underline">
                Kembali ke halaman umum
              </a>
            </div>
            <DemoNotice className="mt-5 text-left" />
          </div>
        </div>
      </div>
    )
  }

  return children
}
