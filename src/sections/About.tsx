import Section from '../components/layout/Section'
import Tags from '../components/ui/Tags'
import { site } from '../data/content'

export function About() {
  return (
    <Section id="about" title="Software that keeps working when conditions don't" tone="gray">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
        <img src="/images/about.jpg" alt="Alisher Rattar outdoors in a white shalwar kameez and a patterned scarf" className="w-full border border-black grayscale" />
        <div className="space-y-5 text-lg leading-relaxed text-neutral-800">
          {site.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <h3 className="pt-2 text-xl font-semibold text-black">Strengths</h3>
          <Tags items={site.strengths} />
        </div>
      </div>
    </Section>
  )
}

export function Objective() {
  return (
    <Section id="objective" title="Career objective" tone="dark">
      <div className="grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
        <p className="text-2xl leading-snug md:text-4xl">{site.objective}</p>
        <div className="relative">
          <div aria-hidden className="absolute -bottom-4 -right-4 size-full bg-peach" />
          <img src="/images/objective.jpg" alt="Side profile of Alisher Rattar standing outdoors" className="relative aspect-[4/5] w-full border border-white object-cover object-top grayscale contrast-125 brightness-75" />
        </div>
      </div>
    </Section>
  )
}
