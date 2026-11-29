import Button from './ui/Button'
import Tags from './ui/Tags'
import type { Project } from '../data/content'

export default function ProjectCard({ project: p }: { project: Project }) {
  const details = [['Problem', p.problem], ['Solution', p.solution], ['My role', p.role]]
  return (
    <article className="flex flex-col border border-black bg-white p-6 transition-shadow hover:shadow-[6px_6px_0_0_#000]">
      {p.images && (
        <img src={p.images[0]} alt={`${p.title} screenshot`} loading="lazy" className="mb-5 aspect-video w-full border border-black object-cover object-top" />
      )}
      <h3 className="text-2xl font-bold">{p.title}</h3>
      <p className="mt-1 text-neutral-600">{p.summary}</p>
      <dl className="mt-5 space-y-3 text-sm leading-relaxed">
        {details.map(([term, text]) => (
          <div key={term}>
            <dt className="font-semibold">{term}</dt>
            <dd className="text-neutral-700">{text}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5"><Tags items={p.stack} /></div>
      {p.more && (
        <details className="mt-5">
          <summary className="cursor-pointer font-semibold">More screenshots</summary>
          <ul className="mt-3 grid grid-cols-2 gap-3">
            {p.more.map((src) => (
              <li key={src}><img src={src} alt={`${p.title} screenshot`} loading="lazy" className="w-full border border-black" /></li>
            ))}
          </ul>
        </details>
      )}
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {p.live && <Button href={p.live}>Live site</Button>}
        {p.repo && <Button href={p.repo} variant="outline">Source code</Button>}
      </div>
    </article>
  )
}
