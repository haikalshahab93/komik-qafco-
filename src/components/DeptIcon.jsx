import {
  Compass,
  GraduationCap,
  HeartHandshake,
  Megaphone,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'

const ICONS = { Compass, GraduationCap, HeartHandshake, Megaphone, Sparkles, Trophy, Users }

export default function DeptIcon({ name, size = 20, className = '' }) {
  const Icon = ICONS[name] || Users
  return <Icon size={size} className={className} strokeWidth={1.9} />
}
