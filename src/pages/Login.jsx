import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, LogIn } from 'lucide-react'
import AuthShell from '../components/AuthShell.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { DemoNotice, ErrorNotice } from '../components/Ui.jsx'

const DEMO_ACCOUNTS = [
  { role: 'Administrator', email: 'admin@qafco.org', password: 'admin123' },
  { role: 'Ketua Umum', email: 'ketua@qafco.org', password: 'ketua123' },
  { role: 'Ketua Departemen Media', email: 'media@qafco.org', password: 'media123' },
  { role: 'Anggota Media', email: 'anggota@qafco.org', password: 'anggota123' },
]

export default function Login() {
  const { signIn, friendlyError, isAuthenticated, demoMode } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const from = location.state?.from || '/dashboard'

  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true })
  }, [isAuthenticated, from, navigate])

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await signIn(email, password)
    } catch (signInError) {
      setError(friendlyError(signInError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      title="Masuk ke portal"
      subtitle="Gunakan akun organisasi Anda. Akses konten mengikuti peran dan departemen."
      footer={
        <>
          Belum punya akun?{' '}
          <Link to="/daftar" className="font-semibold text-brand-700 hover:underline">
            Daftar sebagai anggota
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <ErrorNotice>{error}</ErrorNotice>

        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="input"
            placeholder="nama@qafco.org"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="label">
              Kata sandi
            </label>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="input pr-10"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-ink-400 transition hover:text-ink-700"
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button type="submit" disabled={busy} className="btn-primary w-full">
          {busy ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
          {busy ? 'Memeriksa akun…' : 'Masuk'}
        </button>
      </form>

      {demoMode && (
        <>
          <DemoNotice className="mt-5" />
          <div className="mt-5 rounded-xl border border-ink-900/8 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              Akun demo — klik untuk mengisi
            </p>
            <div className="mt-2.5 grid gap-1.5">
              {DEMO_ACCOUNTS.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email)
                    setPassword(account.password)
                    setError('')
                  }}
                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition hover:bg-brand-50"
                >
                  <span>
                    <span className="block text-[12px] font-semibold text-ink-800">{account.role}</span>
                    <span className="text-[11px] text-ink-400">{account.email}</span>
                  </span>
                  <span className="rounded bg-ink-900/5 px-1.5 py-0.5 font-mono text-[10px] text-ink-500">
                    {account.password}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </AuthShell>
  )
}
