import type { LucideIcon } from 'lucide-react'

type SectionWatermarkProps = {
  icon: LucideIcon
  label: string
}

/** Decorative, non-interactive brand watermark. It intentionally uses line art, not photography. */
export default function SectionWatermark({ icon: Icon, label }: SectionWatermarkProps) {
  return (
    <div className="section-watermark" aria-hidden="true">
      <span className="watermark-orbit watermark-orbit-one" />
      <span className="watermark-orbit watermark-orbit-two" />
      <span className="watermark-grid" />
      <Icon className="watermark-icon" strokeWidth={0.8} />
      <span className="watermark-label">{label}</span>
    </div>
  )
}
