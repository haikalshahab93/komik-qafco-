import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, UserPlus } from 'lucide-react'
import AuthShell from '../components/AuthShell.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useData } from '../context/DataContext.jsx'
import { DemoNotice, ErrorNotice } from '../components/Ui.jsx'

export default function Register() {
  const { signUp, friendlyError, isAuthenticated, demoMode } = useAuth()
  const { departments } = useData()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    departmentId: '',
    password: '',
    confirm: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true })
  }, [isAuthenticated, navigate])

  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value })

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (form.password.length < 6) {
      setError('Kata sandi minimal 6 karakter.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Konfirmasi kata sandi tidak sama.')
      return
    }
    setBusy(true)
    try {
      await signUp({
        name: form.name,
        email: form.email,
        password: form.password,
        departmentId: form.departmentId || null,
      })
      navigate('/dashboard', { replace: true })
    } catch (signUpError) {
      setError(friendlyError(signUpError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      title="Daftar anggota"
      subtitle="Isi data singkat berikut. Administrator akan memeriksa dan mengaktifkan akun Anda."
      footer={
        <>
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-brand-700 hover:underline">
            Masuk di sini
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <ErrorNotice>{error}</ErrorNotice>

        <div>
          <label htmlFor="name" className="label">
            Nama lengkap
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={update('name')}
            className="input"
            placeholder="Nama sesuai identitas"
          />
        </div>

        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
            className="input"
            placeholder="nama@email.com"
          />
        </div>

        <div>
          <label htmlFor="department" className="label">
            Minat departemen
          </label>
          <select
            id="department"
            value={form.departmentId}
            onChange={update('departmentId')}
            className="input"
          >
            <option value="">Belum menentukan</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="password" className="label">
            Kata sandi
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="new-password"
              value={form.password}
              onChange={update('password')}
              className="input pr-10"
              placeholder="Minimal 6 karakter"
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

        <div>
          <label htmlFor="confirm" className="label">
            Ulangi kata sandi
          </label>
          <input
            id="confirm"
            type="password"
            required
            autoComplete="new-password"
            value={form.confirm}
            onChange={update('confirm')}
            className="input"
            placeholder="Ulangi kata sandi"
          />
        </div>

        <button type="submit" disabled={busy} className="btn-primary w-full">
          {busy ? <Loader2 size={16} className="animate-spin" /> : <UserPlus size={16} />}
          {busy ? 'Mendaftarkan…' : 'Daftar sekarang'}
        </button>

        <p className="text-center text-[11px] leading-relaxed text-ink-400">
          Dengan mendaftar, Anda menyetujui kode etik organisasi. Akun baru berstatus menunggu
          persetujuan administrator.
        </p>
      </form>

      <DemoNotice className="mt-5" />
      {demoMode && (
        <p className="mt-3 text-center text-[11px] text-ink-400">
          Di mode demo, akun baru langsung bisa dipakai tetapi tetap menunggu persetujuan admin.
        </p>
      )}
    </AuthShell>
  )
}
