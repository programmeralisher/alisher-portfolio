import Section from '../components/layout/Section'
import Tags from '../components/ui/Tags'
import { education, skills } from '../data/content'

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid max-w-5xl gap-6 md:grid-cols-2">
        {education.map((item) => (
          <div key={item.degree} className="border border-black p-8">
            <h3 className="text-2xl font-bold">{item.degree}</h3>
            <p className="mt-1 text-lg">{item.school}</p>
            <p className="text-neutral-600">{item.period}</p>
            {item.highlights.length > 0 && (
              <ul className="mt-6 list-disc space-y-2 pl-5 text-neutral-800">
                {item.highlights.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills" tone="dark">
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map(({ group, items }) => (
          <div key={group} className="border border-white p-6">
            <h3 className="mb-4 text-xl font-semibold">{group}</h3>
            <Tags items={items} />
          </div>
        ))}
      </div>
    </Section>
  )
}
