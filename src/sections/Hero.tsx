import { site } from '../data/content'
import Button from '../components/ui/Button'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-black bg-cream pb-0 pt-28 md:pt-36">
      <div aria-hidden className="absolute -left-40 top-48 size-[32rem] rounded-full bg-peach/80" />
      <div aria-hidden className="absolute -right-48 top-1/3 size-[36rem] rounded-full bg-neutral-700" />
      <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-6 md:grid-cols-[1.4fr_1fr]">
        <div className="pb-16">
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
        <img src="/images/hero.png" alt="Portrait of Alisher Rattar in a dark suit and red tie" className="mx-auto w-full max-w-md object-contain grayscale transition duration-500 hover:grayscale-0" />
      </div>
    </section>
  )
}
