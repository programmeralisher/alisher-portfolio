import Section from '../components/layout/Section'
import ProjectCard from '../components/ProjectCard'
import { caseStudy, experience, projects } from '../data/content'

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </Section>
  )
}

export function CaseStudy() {
  const blocks = [['Process', caseStudy.process], ['Implementation choices', caseStudy.choices], ['Challenges', caseStudy.challenges], ['Outcome', caseStudy.outcome]] as const
  return (
    <Section id="case-study" title={`Case study: ${projects[0].title}`} tone="dark">
      <p className="mb-10 max-w-3xl text-xl text-neutral-300">{caseStudy.role}</p>
      <div className="grid gap-10 md:grid-cols-2">
        {blocks.map(([heading, list]) => (
          <div key={heading}>
            <h3 className="mb-3 text-xl font-semibold">{heading}</h3>
            <ul className="list-disc space-y-2 pl-5 text-neutral-300">
              {list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <ul aria-label="App screenshots" className="mt-14 flex snap-x gap-5 overflow-x-auto pb-4">
        {projects[0].images?.map((src, i) => (
          <li key={src} className="w-72 shrink-0 snap-start sm:w-96">
            <img src={src} alt={caseStudy.captions[i]} loading="lazy" className="w-full border border-white" />
            <p className="mt-2 text-sm text-neutral-400">{caseStudy.captions[i]}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Experience and training">
      <ol className="border-l border-black">
        {experience.map((job) => (
          <li key={job.title + job.org} className="relative pb-10 pl-8 last:pb-0">
            <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 bg-black" />
            <h3 className="text-xl font-semibold">{job.title}</h3>
            <p className="text-neutral-600">{job.org}, {job.period}</p>
            <p className="mt-2 max-w-3xl text-neutral-800">{job.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
