import { Link } from 'react-router-dom'
import { ArrowRight, Layers, Users } from 'lucide-react'
import { useData } from '../context/DataContext.jsx'
import DepartmentCard from '../components/DepartmentCard.jsx'
import { PageHero, Spinner } from '../components/Ui.jsx'

export default function Departments() {
  const { departments, loading } = useData()

  return (
    <>
      <PageHero
        eyebrow="Struktur"
        title="Departemen & bidang kerja"
        description="Enam departemen bekerja dalam satu koordinasi. Setiap departemen memiliki ketua, program kerja, dan kanal informasi internal sendiri."
      />

      <section className="container-page py-14">
        {loading ? (
          <Spinner />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((department) => (
              <DepartmentCard key={department.id} department={department} />
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <div className="card p-6 lg:col-span-2">
            <div className="flex items-center gap-2 text-brand-600">
              <Layers size={18} />
              <h2 className="text-sm font-bold uppercase tracking-wider">Cara kerja koordinasi</h2>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Ketua menetapkan arah',
                  text: 'Ketua departemen menyusun program dan menetapkan prioritas kerja.',
                },
                {
                  step: '02',
                  title: 'Informasi dibagikan',
                  text: 'Pengumuman dikirim ke anggota departemen atau ke publik melalui portal.',
                },
                {
                  step: '03',
                  title: 'Anggota menindaklanjuti',
                  text: 'Anggota melihat agenda dan berita sesuai akses departemennya.',
                },
              ].map((item) => (
                <div key={item.step}>
                  <span className="font-display text-2xl text-brand-300">{item.step}</span>
                  <h3 className="mt-1 text-[13px] font-bold text-ink-900">{item.title}</h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-ink-500">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-ink-900 p-6 text-white">
            <div>
              <Users size={20} className="text-gold-300" />
              <h3 className="mt-4 text-lg font-extrabold leading-snug">
                Ingin bergabung dengan salah satu departemen?
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/55">
                Daftar melalui portal, lalu administrator akan menempatkan Anda sesuai minat dan
                kebutuhan organisasi.
              </p>
            </div>
            <Link
              to="/daftar"
              className="mt-6 inline-flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-[13px] font-bold text-ink-900"
            >
              Daftar anggota <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
