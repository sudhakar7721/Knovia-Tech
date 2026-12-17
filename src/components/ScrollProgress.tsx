import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/** Animated scroll experience: top progress beam, glowing rail, and a back-to-top ring with live percentage. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const [pct, setPct] = useState(0)
  const [visible, setVisible] = useState(false)
  const [scrolling, setScrolling] = useState(false)

  useEffect(() => {
    let raf = 0, idle = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
      bar.current?.style.setProperty('--p', String(p))
      ring.current?.style.setProperty('stroke-dashoffset', String(126 * (1 - p)))
      setPct(Math.round(p * 100))
      setVisible(scrollY > 320)
      setScrolling(true)
      clearTimeout(idle)
      idle = window.setTimeout(() => setScrolling(false), 700)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); clearTimeout(idle) }
  }, [])

  return <>
    <div className={`scroll-beam ${scrolling ? 'is-scrolling' : ''}`} ref={bar} aria-hidden="true"><i/><b/></div>
    <button type="button" className={`to-top ${visible ? 'is-visible' : ''} ${scrolling ? 'is-scrolling' : ''}`} aria-label={`Back to top, ${pct}% scrolled`} tabIndex={visible ? 0 : -1}
      onClick={() => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
      <svg viewBox="0 0 48 48" aria-hidden="true"><circle className="to-top-track" cx="24" cy="24" r="20"/><circle className="to-top-ring" ref={ring} cx="24" cy="24" r="20"/></svg>
      <ArrowUp size={17} className="to-top-arrow"/>
      <span className="to-top-pct" aria-hidden="true">{pct}%</span>
    </button>
  </>
}
