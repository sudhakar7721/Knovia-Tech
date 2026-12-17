import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const TILT = '.feature-card,.service-tile,.product-card,.project-card,.value-card,.tech-card,.hero-art,.login-card'

/** Pointer-driven 3D tilt and light, delegated so every page gets it. */
export default function Effects() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    let last: HTMLElement | null = null
    const reset = () => { last?.style.removeProperty('--rx'); last?.style.removeProperty('--ry'); last = null }
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(TILT)
      if (el !== last) reset()
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
      el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
      last = el
    }
    document.addEventListener('pointermove', move)
    return () => { document.removeEventListener('pointermove', move); reset() }
  }, [])
  return <div key={pathname} className="page-sweep" aria-hidden="true" />
}
