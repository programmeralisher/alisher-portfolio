import type { SimpleIcon } from 'simple-icons'

type Props = { icon: SimpleIcon; label: string; rotate: number; className: string }

export default function Sticker({ icon, label, rotate, className }: Props) {
  return (
    <div role="img" aria-label={label} style={{ rotate: `${rotate}deg` }} className={`absolute grid size-14 place-items-center rounded-2xl bg-white shadow-lg shadow-black/50 md:size-16 ${className}`}>
      <svg viewBox="0 0 24 24" className="size-8" fill={`#${icon.hex}`}>
        <path d={icon.path} />
      </svg>
    </div>
  )
}
