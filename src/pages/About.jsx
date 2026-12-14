import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Target, Telescope } from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import DeptIcon from '../components/DeptIcon.jsx'
import { PageHero } from '../components/Ui.jsx'
import { deptTheme } from '../lib/ui.js'

const VALUES = [
  ['Kolaborasi', 'Keputusan dan kerja besar dijalankan bersama lintas departemen.'],
  ['Integritas', 'Setiap informasi dan laporan disampaikan apa adanya.'],
  ['Pembelajaran', 'Setiap kegiatan meninggalkan pengetahuan yang bisa dibagikan.'],
  ['Kebermanfaatan', 'Program diarahkan pada manfaat nyata, bukan sekadar acara.'],
]

export default function About() {
  const { departments } = useData()

  return (
    <>
      <PageHero
        eyebrow="Tentang kami"
        title="Organisasi yang tumbuh bersama anggotanya"
        description="QAFCO menghimpun mahasiswa dari berbagai latar belakang untuk belajar berorganisasi, mengelola program, dan memberi kontribusi bagi masyarakat."
      />

      <section className="container-page py-14">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Cerita singkat</h2>
            <div className="prose-body mt-4">
              <p>
                QAFCO berdiri dari kebiasaan sederhana: berkumpul, berdiskusi, lalu mengerjakan sesuatu
                bersama. Dari lingkaran kecil itu, organisasi ini tumbuh menjadi enam departemen dengan
                program kerja yang saling melengkapi.
              </p>
              <p>
                Kami percaya organisasi bukan hanya tentang rapat dan laporan. Organisasi adalah tempat
                orang belajar memimpin, menyelesaikan masalah, dan merawat hubungan kerja yang sehat.
              </p>
              <p>
                Melalui portal ini, setiap keputusan dan informasi dibagikan secara terstruktur: publik
                dapat membaca berita resmi, anggota dapat membaca pengumuman departemennya, dan pengurus
                dapat mengelola konten sesuai perannya.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-brand-50 p-5">
                <Target size={19} className="text-brand-600" />
                <h3 className="mt-3 text-sm font-bold text-ink-900">Misi</h3>
                <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink-600">
                  <li>Menyediakan ruang belajar dan berkarya.</li>
                  <li>Mengelola program yang terukur dan berdampak.</li>
                  <li>Menjaga koordinasi yang transparan.</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-ink-900 p-5 text-white">
                <Telescope size={19} className="text-gold-300" />
                <h3 className="mt-3 text-sm font-bold">Visi</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-white/60">
                  Menjadi wadah organisasi yang membuat setiap anggota tumbuh dan setiap program
                  dirasakan manfaatnya.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink-400">Nilai kami</h3>
              <ul className="mt-4 space-y-4">
                {VALUES.map(([title, text], index) => (
                  <li key={title} className="flex gap-3">
                    <span className="font-display text-lg text-brand-300">0{index + 1}</span>
                    <div>
                      <p className="text-[13px] font-bold text-ink-900">{title}</p>
                      <p className="mt-0.5 text-[12px] leading-relaxed text-ink-500">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6" id="kontak">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink-400">Kontak</h3>
              <ul className="mt-4 space-y-3 text-[13px] text-ink-600">
                <li className="flex gap-2.5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-ink-400" />
                  Gedung Sekretariat, Lantai 2, Kampus Utama
                </li>
                <li className="flex gap-2.5">
                  <Mail size={16} className="mt-0.5 shrink-0 text-ink-400" />
                  <a href="mailto:halo@qafco.org" className="text-brand-700 hover:underline">
                    halo@qafco.org
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-[12px] text-ink-400">Senin–Jumat, 09.00–16.00 WIB</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="flex flex-col gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">
            Struktur pengurus
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Departemen & ketua</h2>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-ink-900/8 bg-white">
          {departments.map((department, index) => {
            const theme = deptTheme(department.color)
            return (
              <Link
                key={department.id}
                to={`/departemen/${department.slug}`}
                className={`group flex items-center gap-4 px-5 py-4 transition hover:bg-brand-50/40 ${
                  index !== departments.length - 1 ? 'border-b border-ink-900/6' : ''
                }`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${theme.chip}`}>
                  <DeptIcon name={department.icon} size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold text-ink-900 group-hover:text-brand-700">
                    {department.name}
                  </p>
                  <p className="truncate text-[12px] text-ink-500">{department.tagline}</p>
                </div>
                <span className="hidden text-[12px] text-ink-500 sm:block">
                  {department.leaderName || '—'}
                </span>
                <ArrowRight size={15} className="shrink-0 text-ink-300 group-hover:text-brand-600" />
              </Link>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink-950 p-7 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-extrabold">Siap berkontribusi bersama?</h3>
            <p className="mt-1 text-[13px] text-white/55">
              Pendaftaran anggota dibuka sepanjang periode. Setiap minat punya tempat.
            </p>
          </div>
          <Link to="/daftar" className="btn bg-white text-ink-900 hover:bg-white/90">
            Daftar sekarang <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  )
}
