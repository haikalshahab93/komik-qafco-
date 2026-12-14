import { useEffect, useRef, useState } from 'react'

/** Animates a number from 0 to its value the first time it scrolls into view. */
export default function CountUp({ value, duration = 900 }) {
  const target = Number(value)
  const numeric = Number.isFinite(target)
  const ref = useRef(null)
  const [display, setDisplay] = useState(numeric ? 0 : value)

  useEffect(() => {
    if (!numeric) {
      setDisplay(value)
      return
    }
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplay(target)
      return
    }

    let frame = 0
    let start = 0
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      setDisplay(target)
      return
    }

    const step = (now) => {
      if (!start) start = now
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          frame = requestAnimationFrame(step)
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [numeric, target, value, duration])

  return <span ref={ref}>{display}</span>
}
