import { useEffect } from 'react'
import Button from '../components/ui/Button'
import { events } from '../data/content'

export default function Events() {
  useEffect(() => {
    document.title = 'Events | Alisher Rattar'
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <main className="min-h-screen bg-cream px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Button href="/#events" variant="outline">Back to portfolio</Button>
        <h1 className="mb-5 mt-10 text-5xl font-extrabold tracking-tight">Conferences and sessions</h1>
        <div aria-hidden className="mb-12 h-1.5 w-20 bg-peach" />
        {events.filter((event) => event.id).map((event) => (
          <section key={event.id} id={event.id} className="scroll-mt-6">
            <h2 className="text-3xl font-semibold">{event.title}</h2>
            <p className="mb-8 mt-2 max-w-3xl text-neutral-800">{event.text}</p>
            <ul className="grid gap-5 md:grid-cols-2">
              {event.photos.map(({ src, alt }) => (
                <li key={src}><img src={src} alt={alt} loading="lazy" className="w-full border border-black grayscale transition hover:grayscale-0" /></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
