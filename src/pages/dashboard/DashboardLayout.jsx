import { useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import {
  CalendarDays,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareText,
  Newspaper,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import Logo from '../../components/Logo.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { initials, ROLE_LABEL } from '../../lib/ui.js'

const BASE_NAV = [
  { to: '/dashboard', label: 'Ringkasan', icon: LayoutDashboard, end: true },
  { to: '/dashboard/berita', label: 'Berita & Pengumuman', icon: Newspaper },
  { to: '/dashboard/agenda', label: 'Agenda', icon: CalendarDays },
]

const ADMIN_NAV = [
  { to: '/dashboard/pengguna', label: 'Pengguna & Akses', icon: Users },
  { to: '/dashboard/departemen', label: 'Departemen', icon: MessageSquareText },
]

const ACCOUNT_NAV = [{ to: '/dashboard/profil', label: 'Profil Saya', icon: UserRound }]

function NavItem({ item, onClick }) {
  const Icon = item.icon
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onClick}
      className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
    >
      <Icon size={17} />
      <span className="flex-1">{item.label}</span>
    </NavLink>
  )
}

export default function DashboardLayout() {
  const { profile, isAdmin, signOut, demoMode } = useAuth()
  const { departments } = useData()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const department = departments.find((item) => item.id === profile?.departmentId)

  const Sidebar = ({ onNavigate }) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-ink-900/8 px-5">
        <Logo />
        <button
          type="button"
          onClick={onNavigate}
          className="rounded-lg p-1.5 text-ink-400 lg:hidden"
          aria-label="Tutup menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
        <div>
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
            Ruang kerja
          </p>
          <div className="space-y-1">
            {BASE_NAV.map((item) => (
              <NavItem key={item.to} item={item} onClick={onNavigate} />
            ))}
          </div>
        </div>

        {isAdmin && (
          <div>
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
              Administrasi
            </p>
            <div className="space-y-1">
              {ADMIN_NAV.map((item) => (
                <NavItem key={item.to} item={item} onClick={onNavigate} />
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
            Akun
          </p>
          <div className="space-y-1">
            {ACCOUNT_NAV.map((item) => (
              <NavItem key={item.to} item={item} onClick={onNavigate} />
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-700">
            Departemen Anda
          </p>
          <p className="mt-1 text-[12px] font-semibold text-ink-900">
            {department?.name || 'Belum ditetapkan'}
          </p>
          <p className="mt-0.5 text-[11px] text-ink-500">
            Berita internal hanya untuk anggota departemen ini.
          </p>
        </div>
      </nav>

      <div className="border-t border-ink-900/8 p-3">
        <div className="flex items-center gap-2.5 rounded-xl px-2 py-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-[11px] font-bold text-white">
            {initials(profile?.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-ink-900">{profile?.name}</p>
            <p className="truncate text-[10px] text-ink-400">{ROLE_LABEL[profile?.role]}</p>
          </div>
        </div>
        <div className="mt-1 flex flex-col gap-1">
          <Link to="/" className="sidebar-link text-[12px]">
            <ExternalLink size={15} /> Lihat situs publik
          </Link>
          <button type="button" onClick={signOut} className="sidebar-link text-[12px]">
            <LogOut size={15} /> Keluar
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-ink-900/8 bg-white lg:block">
        <Sidebar onNavigate={() => {}} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 left-0 w-72 animate-rise bg-white shadow-lift">
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-ink-900/8 bg-white/85 px-4 backdrop-blur-xl sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-9 w-9 place-items-center rounded-xl border border-ink-900/10 text-ink-700 lg:hidden"
            aria-label="Buka menu"
          >
            <Menu size={18} />
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] text-ink-400">
              Portal organisasi
              <span className="mx-1.5">/</span>
              <span className="font-medium text-ink-600">
                {[...BASE_NAV, ...ADMIN_NAV, ...ACCOUNT_NAV].find(
                  (item) => item.to === location.pathname,
                )?.label || 'Ruang kerja'}
              </span>
            </p>
          </div>

          {demoMode && (
            <span className="hidden items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Mode demo
            </span>
          )}

          <Link
            to="/dashboard/profil"
            className="flex items-center gap-2 rounded-xl border border-ink-900/10 bg-white py-1 pl-1 pr-2.5 transition hover:border-brand-200"
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-ink-900 text-[10px] font-bold text-white">
              {initials(profile?.name)}
            </span>
            <span className="hidden text-[12px] font-semibold text-ink-800 sm:block">
              {profile?.name?.split(' ')[0]}
            </span>
          </Link>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>

        <footer className="px-4 pb-8 text-center text-[11px] text-ink-400 sm:px-6">
          QAFCO Portal · {demoMode ? 'Data demo lokal' : 'Terhubung ke Firebase Firestore'}
          <span className="mx-1.5">·</span>
          <a href="mailto:halo@qafco.org" className="inline-flex items-center gap-1 hover:text-ink-700">
            <Mail size={11} /> Bantuan admin
          </a>
        </footer>
      </div>
    </div>
  )
}
