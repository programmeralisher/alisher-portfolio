import type { CSSProperties } from 'react'
import { siClaude, siDocker, siFirebase, siGithubcopilot, siGooglegemini, siOpenai, siReact, siTailwindcss, siTypescript, siVercel } from 'simple-icons'

const icons = [
  [siClaude, 'Claude', 'left-[6%] top-[8%]', 6, 0, -8],
  [siOpenai, 'OpenAI', 'right-[8%] top-[10%]', 7, -2, 7],
  [siGooglegemini, 'Gemini', 'left-[3%] top-[42%] hidden md:grid', 8, -4, 5],
  [siGithubcopilot, 'GitHub Copilot', 'right-[4%] top-[44%] hidden md:grid', 6.5, -1, -6],
  [siReact, 'React', 'left-[10%] bottom-[10%]', 7.5, -3, 8],
  [siTypescript, 'TypeScript', 'right-[12%] bottom-[9%]', 6, -5, -7],
  [siTailwindcss, 'Tailwind CSS', 'left-[28%] top-[4%] hidden md:grid', 8, -2, 4],
  [siFirebase, 'Firebase', 'right-[28%] bottom-[5%] hidden md:grid', 7, -4, -5],
  [siDocker, 'Docker', 'right-[26%] top-[4%] hidden md:grid', 6.5, -6, 6],
  [siVercel, 'Vercel', 'left-[26%] bottom-[5%] hidden md:grid', 7.5, -1, -4],
] as const

const mono = ['OpenAI', 'Gemini', 'GitHub Copilot', 'Vercel']
const fill = (hex: string, label: string) => (mono.includes(label) ? '#ffffff' : `#${hex}`)

export default function Landing({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#1c1c1c,#000_70%)] px-6 py-10 text-white">
      <h1 className="sr-only">Alisher Rattar, Frontend and Hybrid Mobile Developer</h1>
      {icons.map(([icon, label, position, duration, delay, rotate]) => (
        <div
          key={label}
          role="img"
          aria-label={label}
          style={{ '--d': `${duration}s`, '--delay': `${delay}s`, '--r': `${rotate}deg` } as CSSProperties}
          className={`float pointer-events-none absolute size-12 place-items-center rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm md:size-14 ${position.includes('hidden') ? position : `grid ${position}`}`}
        >
          <svg viewBox="0 0 24 24" className="size-6 opacity-80 md:size-7" fill={fill(icon.hex, label)}>
            <path d={icon.path} />
          </svg>
        </div>
      ))}
      <div className="relative z-10 w-full max-w-3xl text-center">
        <img src="/images/landing.gif" alt="A code editor on a dark desk setup showing the line const user equals programmeralisher" className="w-full border border-white/20 shadow-2xl shadow-black" />
        <button onClick={onEnter} className="mt-10 bg-peach px-8 py-3 text-lg font-bold text-black transition-colors hover:bg-white">
          Explore portfolio
        </button>
      </div>
    </main>
  )
}
