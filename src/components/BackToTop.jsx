import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** Floating button that scrolls the page back to the top. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Kembali ke atas"
      className={`fixed bottom-6 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink-900 text-white shadow-lift transition-all duration-300 hover:bg-brand-600 sm:right-8 ${
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp size={18} />
    </button>
  )
}
