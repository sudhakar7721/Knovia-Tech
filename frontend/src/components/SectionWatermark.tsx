import { useId } from 'react'
import type { LucideIcon } from 'lucide-react'

type SectionWatermarkProps = {
  icon: LucideIcon
  label: string
}

/**
 * Decorative, non-interactive brand watermark (line art, no photography).
 * The artwork is unchanged; motion is layered on top: rotating orbits with
 * travelling comets, a shine that sweeps across the icon strokes, a blinking
 * icon, twinkling sparks and a slow breathing glow (see styles.css).
 */
export default function SectionWatermark({ icon: Icon, label }: SectionWatermarkProps) {
  const gid = `wm-shine-${useId().replace(/:/g, '')}`
  const still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <div className="section-watermark" aria-hidden="true">
      <svg className="watermark-defs" width="0" height="0" focusable="false">
        <defs>
          <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="0" gradientTransform="translate(-24 0)">
            <stop offset="0" stopColor="#520b1d" />
            <stop offset=".38" stopColor="#520b1d" />
            <stop offset=".5" stopColor="#ff5a7a" />
            <stop offset=".62" stopColor="#520b1d" />
            <stop offset="1" stopColor="#520b1d" />
            {!still && <animateTransform attributeName="gradientTransform" type="translate" values="-24 0;-24 0;24 0;24 0" keyTimes="0;.15;.55;1" dur="6.5s" repeatCount="indefinite" />}
          </linearGradient>
        </defs>
      </svg>
      <span className="watermark-orbit watermark-orbit-one" />
      <span className="watermark-orbit watermark-orbit-two" />
      <span className="watermark-grid" />
      <span className="watermark-icon-wrap"><Icon className="watermark-icon" strokeWidth={0.8} stroke={`url(#${gid})`} /></span>
      <span className="watermark-spark spark-a" />
      <span className="watermark-spark spark-b" />
      <span className="watermark-spark spark-c" />
      <span className="watermark-label">{label}</span>
    </div>
  )
}
