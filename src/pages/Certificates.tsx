import { useEffect } from 'react'
import Button from '../components/ui/Button'
import { certificates } from '../data/content'

export default function Certificates() {
  useEffect(() => {
    document.title = 'Certificates | Alisher Rattar'
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <main className="min-h-screen bg-cream px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Button href="/#credentials" variant="outline">Back to portfolio</Button>
        <h1 className="mb-5 mt-10 text-5xl font-extrabold tracking-tight">Certificates</h1>
        <div aria-hidden className="mb-12 h-1.5 w-20 bg-peach" />
        <div className="grid gap-10 md:grid-cols-2">
          {certificates.map((cert) => (
            <article key={cert.id} id={cert.id} className="scroll-mt-6 border border-black bg-white">
              {cert.image && <img src={cert.image} alt={`${cert.title} certificate from ${cert.issuer}`} loading="lazy" className="w-full border-b border-black" />}
              <div className="p-6">
                <h2 className="text-2xl font-semibold">{cert.title}</h2>
                <p className="text-neutral-600">{cert.issuer}, {cert.date}</p>
                <p className="mt-3 text-neutral-800">{cert.text}</p>
                {cert.verify && <Button small variant="outline" href={cert.verify} className="mt-5">Verify online</Button>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
