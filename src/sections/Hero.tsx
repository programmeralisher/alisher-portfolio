import { site } from '../data/content'
import Button from '../components/ui/Button'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-black bg-cream pb-16 pt-28 md:pt-36">
      <div aria-hidden className="absolute -left-24 top-40 size-72 rounded-full bg-peach/70" />
      <div aria-hidden className="absolute -right-20 bottom-0 h-40 w-80 bg-peach/60" />
      <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-6 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="mb-4 text-lg font-medium">{site.headline}</p>
          <h1 className="text-[clamp(3.5rem,11vw,9rem)] font-extrabold leading-[0.88] tracking-tighter">
            {site.name.split(' ').map((word) => <span key={word} className="block">{word}</span>)}
          </h1>
          <p className="mt-8 max-w-xl text-lg text-neutral-800">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">View projects</Button>
            <Button href={site.cv} download variant="outline">Download CV</Button>
            <Button href={`mailto:${site.email}`} variant="outline">Contact me</Button>
          </div>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute -bottom-4 -right-4 size-full bg-peach" />
          <img src="/images/hero.jpg" alt="Portrait of Alisher Rattar in a dark suit and red tie" className="relative w-full border border-black bg-white object-cover grayscale transition hover:grayscale-0" />
        </div>
      </div>
    </section>
  )
}
