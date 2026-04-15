import { useRef, useState, useEffect } from 'react'

function useCountUp(end, duration = 2500, started) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!started) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, end, duration])

  return count
}

export default function StatCounter({ end, label, suffix = '+' }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const count = useCountUp(end, 2500, started)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="stat place-items-center">
      <div className="stat-value text-primary text-3xl">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="stat-desc text-base-content/70 mt-1">{label}</div>
    </div>
  )
}
