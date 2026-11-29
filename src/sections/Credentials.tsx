import Section from '../components/layout/Section'
import Button from '../components/ui/Button'
import { achievements, certificates } from '../data/content'

export function Certifications() {
  return (
    <Section id="credentials" title="Certificates and courses" tone="gray">
      <div className="grid gap-8 md:grid-cols-3">
        {certificates.filter((c) => c.main).map((cert) => (
          <article key={cert.id} className="flex flex-col border border-black bg-white p-6">
            <h3 className="text-xl font-semibold">{cert.title}</h3>
            <p className="mt-1 text-neutral-600">{cert.issuer}, {cert.date}</p>
            <p className="mt-3 text-neutral-800">{cert.text}</p>
            <div className="mt-auto pt-5">
              <Button small variant="outline" href={`/certificates#${cert.id}`}>View certificate</Button>
            </div>
          </article>
        ))}
      </div>
      <Button href="/certificates" className="mt-10">View all certificates</Button>
    </Section>
  )
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements" tone="dark">
      <div className="grid gap-8 md:grid-cols-2">
        {achievements.map(({ title, text }) => (
          <div key={title} className="border-t border-white pt-5">
            <h3 className="text-2xl font-semibold">{title}</h3>
            <p className="mt-2 text-neutral-300">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
