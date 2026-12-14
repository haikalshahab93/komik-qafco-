import { Link } from 'react-router-dom'
import { Instagram, Mail, MapPin, Youtube } from 'lucide-react'
import Logo from './Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const DEPARTMENTS = [
  ['Badan Pengurus Harian', '/departemen/bph'],
  ['Media & Informasi', '/departemen/media-informasi'],
  ['Pendidikan & Riset', '/departemen/pendidikan-riset'],
  ['Sosial & Pengabdian', '/departemen/sosial'],
]

export default function Footer() {
  const { demoMode } = useAuth()

  return (
    <footer className="mt-24 bg-ink-950 text-white">
      <div className="container-page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
            Wadah kolaborasi mahasiswa untuk belajar, berkarya, dan memberi manfaat nyata bagi
            masyarakat sekitar.
          </p>
          <div className="mt-6 flex gap-2">
            {[Instagram, Youtube, Mail].map((Icon, index) => (
              <a
                key={index}
                href={index === 2 ? 'mailto:halo@qafco.org' : '#kontak'}
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
                aria-label="Kanal resmi QAFCO"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">Navigasi</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ['Beranda', '/'],
              ['Berita', '/berita'],
              ['Departemen', '/departemen'],
              ['Agenda', '/agenda'],
              ['Tentang', '/tentang'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-white/65 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">Departemen</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {DEPARTMENTS.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-white/65 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">Kontak</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/65">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-white/35" />
              Gedung Sekretariat, Lantai 2, Kampus Utama
            </li>
            <li className="flex gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0 text-white/35" />
              <a href="mailto:halo@qafco.org" className="transition hover:text-white">
                halo@qafco.org
              </a>
            </li>
          </ul>
          <Link to="/daftar" className="mt-5 inline-flex text-sm font-semibold text-gold-300 hover:text-gold-400">
            Gabung sebagai anggota →
          </Link>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} QAFCO. Seluruh hak cipta dilindungi.</p>
          <div className="flex flex-wrap items-center gap-4">
            {demoMode && <span className="text-gold-300/80">Mode demo — data contoh tersimpan di peramban.</span>}
            <Link to="/login" className="transition hover:text-white/70">
              Portal anggota
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
