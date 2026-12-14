import { ArrowLeft, ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-ink-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
        <div
          className="absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-brand-600/35 blur-[100px]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-gold-400/12 blur-[90px]"
          aria-hidden="true"
        />

        <div className="relative">
          <Logo light />
        </div>

        <div className="relative max-w-md">
          <p className="font-display text-3xl leading-snug text-white/90">
            “Satu portal untuk berita, agenda, dan koordinasi setiap departemen.”
          </p>
          <p className="mt-5 text-sm leading-relaxed text-white/50">
            Ketua dapat mengirim pengumuman ke anggota departemennya atau ke publik. Anggota melihat
            informasi sesuai akses departemennya.
          </p>

          <div className="mt-9 space-y-3">
            {[
              { icon: Users, title: 'Akses berjenjang', text: 'Administrator, ketua departemen, dan anggota.' },
              { icon: ShieldCheck, title: 'Terkendali', text: 'Firestore Security Rules membatasi setiap akses.' },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10">
                  <item.icon size={15} />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">{item.title}</p>
                  <p className="text-[12px] text-white/45">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-[11px] uppercase tracking-[0.2em] text-white/30">
          QAFCO · Portal Organisasi
        </p>
      </aside>

      <main className="flex flex-col bg-white">
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-500 transition hover:text-ink-900"
          >
            <ArrowLeft size={15} /> Kembali ke situs
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-12 sm:px-10">
          <div className="w-full max-w-sm">
            <h1 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-[28px]">{title}</h1>
            {subtitle && <p className="mt-2 text-sm leading-relaxed text-ink-500">{subtitle}</p>}
            <div className="mt-7">{children}</div>
            {footer && <div className="mt-6 text-center text-[13px] text-ink-500">{footer}</div>}
          </div>
        </div>
      </main>
    </div>
  )
}
