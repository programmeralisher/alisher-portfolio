import Section from '../components/layout/Section'
import Button from '../components/ui/Button'
import { events, services } from '../data/content'

export function Services() {
  return (
    <Section id="services" title="What I can build for you">
      <div className="grid gap-8 md:grid-cols-3">
        {services.map(({ title, text }) => (
          <div key={title} className="border border-black p-6">
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-neutral-700">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Events() {
  return (
    <Section id="events" title="Events, conferences and sessions" tone="gray">
      <div className="grid gap-14">
        {events.map(({ id, title, text, photos }) => (
          <div key={title}>
            <h3 className="text-2xl font-semibold">{title}</h3>
            <p className="mb-6 mt-2 max-w-3xl text-neutral-700">{text}</p>
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {(id ? photos.slice(0, 1) : photos).map(({ src, alt }) => (
                <li key={src}><img src={src} alt={alt} loading="lazy" className="aspect-[4/5] w-full border border-black object-cover grayscale transition duration-500 hover:grayscale-0" /></li>
              ))}
            </ul>
            {id && <Button href={`/events#${id}`} variant="outline" className="mt-6">View photos</Button>}
          </div>
        ))}
      </div>
    </Section>
  )
}
