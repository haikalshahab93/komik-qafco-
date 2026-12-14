import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import Logo from '../components/Logo.jsx'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f7fb]">
      <div className="container-page flex h-16 items-center">
        <Logo />
      </div>
      <div className="container-page flex flex-1 items-center justify-center py-16">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-600 shadow-soft">
            <Compass size={24} />
          </span>
          <p className="mt-6 font-display text-6xl text-brand-300">404</p>
          <h1 className="mt-2 text-2xl font-extrabold text-ink-900">Halaman tidak ditemukan</h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-500">
            Tautan ini mungkin sudah berubah atau tidak pernah ada. Mari kembali ke halaman utama.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link to="/" className="btn-primary">
              <ArrowLeft size={15} /> Ke beranda
            </Link>
            <Link to="/berita" className="btn-ghost">
              Lihat berita
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
