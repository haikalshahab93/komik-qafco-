import { AlertTriangle, Info, Loader2, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-32 h-72 w-72 rounded-full bg-brand-600/35 blur-[90px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 left-10 h-64 w-64 rounded-full bg-gold-400/10 blur-[80px]"
        aria-hidden="true"
      />
      <div className="container-page relative py-14 sm:py-16">
        {eyebrow && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[44px]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-[15px]">{description}</p>
        )}
        {children}
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, description, action, className = '' }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>
        )}
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-[28px]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-relaxed text-ink-500">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function EmptyState({ icon: Icon = Sparkles, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-900/15 bg-white/60 px-6 py-14 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
        <Icon size={22} />
      </span>
      <h3 className="mt-4 text-base font-bold text-ink-900">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-ink-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Spinner({ label = 'Memuat data…', className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 py-16 text-sm text-ink-400 ${className}`}>
      <Loader2 size={17} className="animate-spin" />
      {label}
    </div>
  )
}

export function FullPageLoader({ label = 'Menyiapkan halaman…' }) {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f6f7fb]">
      <div className="flex flex-col items-center gap-3 text-sm font-medium text-ink-500">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink-900">
          <Loader2 size={20} className="animate-spin text-white" />
        </span>
        {label}
      </div>
    </div>
  )
}

export function DemoNotice({ className = '' }) {
  const { demoMode } = useAuth()
  if (!demoMode) return null
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[12px] leading-relaxed text-amber-900 ${className}`}
    >
      <Info size={16} className="mt-0.5 shrink-0" />
      <span>
        <strong className="font-semibold">Mode demo aktif.</strong> Data contoh tersimpan di peramban ini.
        Isi kredensial Firebase pada berkas <code className="rounded bg-amber-100 px-1">.env</code> untuk
        memakai Firestore sungguhan.
      </span>
    </div>
  )
}

export function ErrorNotice({ children, className = '' }) {
  if (!children) return null
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-800 ${className}`}
      role="alert"
    >
      <AlertTriangle size={16} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  )
}

export function StatCard({ label, value, hint, icon: Icon, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
    ink: 'bg-ink-900/5 text-ink-700',
  }
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">{label}</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900">{value}</p>
        </div>
        {Icon && (
          <span className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone] || tones.brand}`}>
            <Icon size={18} />
          </span>
        )}
      </div>
      {hint && <p className="mt-2 text-[11px] text-ink-400">{hint}</p>}
    </div>
  )
}
