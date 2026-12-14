import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, Menu, Search, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { SEARCH_EVENT } from './CommandPalette.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { initials, ROLE_LABEL } from '../lib/ui.js'

const LINKS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/berita', label: 'Berita' },
  { to: '/departemen', label: 'Departemen' },
  { to: '/agenda', label: 'Agenda' },
  { to: '/tentang', label: 'Tentang' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { profile, isAuthenticated, demoMode } = useAuth()
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-ink-900/8 bg-white/85 backdrop-blur-xl'
          : 'border-transparent bg-white/60 backdrop-blur-sm'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo />
          {demoMode && (
            <span className="hidden items-center gap-1.5 rounded-full bg-gold-400/15 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Demo
            </span>
          )}
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'text-brand-700 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-600' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(SEARCH_EVENT))}
            className="group flex items-center gap-2 rounded-xl border border-ink-900/10 bg-white py-2 pl-3 pr-2 text-[13px] font-medium text-ink-400 transition hover:border-brand-300 hover:text-ink-700"
            aria-label="Cari di situs"
          >
            <Search size={15} />
            <span>Cari…</span>
            <kbd className="ml-1 rounded-md border border-ink-900/10 bg-ink-900/4 px-1.5 py-0.5 text-[10px] font-semibold text-ink-500 transition group-hover:border-brand-200 group-hover:bg-brand-50">
              ⌘K
            </kbd>
          </button>
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="flex items-center gap-2 rounded-xl border border-ink-900/10 bg-white py-1.5 pl-1.5 pr-3 transition hover:border-brand-300 hover:shadow-soft"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
                {initials(profile?.name)}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="max-w-[130px] truncate text-[13px] font-semibold text-ink-900">
                  {profile?.name}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wide text-ink-400">
                  {ROLE_LABEL[profile?.role] || 'Anggota'}
                </span>
              </span>
              <LayoutDashboard size={15} className="ml-0.5 text-ink-400" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">
                Masuk
              </Link>
              <Link to="/daftar" className="btn-primary">
                Gabung
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-ink-900/10 bg-white text-ink-800 lg:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-900/8 bg-white lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                window.dispatchEvent(new Event(SEARCH_EVENT))
              }}
              className="mb-2 flex items-center gap-2 rounded-xl border border-ink-900/10 bg-white px-3 py-2.5 text-sm text-ink-400"
            >
              <Search size={16} /> Cari berita, departemen, agenda…
            </button>
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-ink-900/8 pt-3">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn-primary w-full">
                  <LayoutDashboard size={16} /> Buka Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn-ghost w-full">
                    Masuk
                  </Link>
                  <Link to="/daftar" className="btn-primary w-full">
                    Gabung sebagai anggota
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
