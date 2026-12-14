import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import DeptIcon from './DeptIcon.jsx'
import { deptTheme } from '../lib/ui.js'

export default function DepartmentCard({ department, memberCount }) {
  const theme = deptTheme(department.color)
  return (
    <Link
      to={`/departemen/${department.slug}`}
      className="group card relative flex flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.gradient}`} />
      <div className="flex items-start justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-xl ${theme.chip}`}>
          <DeptIcon name={department.icon} size={21} />
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-900/4 text-ink-400 transition group-hover:bg-brand-600 group-hover:text-white">
          <ArrowUpRight size={15} />
        </span>
      </div>
      <h3 className="mt-5 text-[15px] font-bold leading-snug text-ink-900 group-hover:text-brand-700">
        {department.name}
      </h3>
      <p className="mt-1 text-[13px] leading-relaxed text-ink-500 line-clamp-2">{department.tagline}</p>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-ink-900/6 pt-4 text-[11px] text-ink-400">
        <span className="truncate">{department.leaderName || 'Ketua belum ditetapkan'}</span>
        <span className="shrink-0 font-semibold text-ink-700">
          {typeof memberCount === 'number' ? `${memberCount} anggota` : department.short}
        </span>
      </div>
    </Link>
  )
}
