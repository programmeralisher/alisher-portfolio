import type { ReactNode } from 'react'

const tones = { light: 'bg-white text-black', gray: 'bg-cream text-black', dark: 'bg-black text-white' }

type Props = { id: string; title: string; tone?: keyof typeof tones; children: ReactNode }

export default function Section({ id, title, tone = 'light', children }: Props) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-16 overflow-x-clip border-b border-black py-20`}>
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-5 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
        <div aria-hidden className="mb-12 h-1.5 w-20 bg-peach" />
        {children}
      </div>
    </section>
  )
}
