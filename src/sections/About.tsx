import Section from '../components/layout/Section'
import Tags from '../components/ui/Tags'
import { siAmazonwebservices, siClaude, siCplusplus, siGithub, siOpenjdk, siPytorch, siTypescript } from 'simple-icons'
import Sticker from '../components/Sticker'
import { site } from '../data/content'

const fade = 'grayscale transition duration-500 hover:grayscale-0'
const stickers = [
  [siClaude, 'Claude', 'left-0 top-[4%]', -12],
  [siGithub, 'GitHub', 'left-[-3%] top-[30%]', 8],
  [siTypescript, 'TypeScript', 'left-1 top-[56%]', -6],
  [siOpenjdk, 'Java', 'left-[-2%] top-[80%]', 10],
  [siAmazonwebservices, 'AWS', 'right-0 top-[10%]', 9],
  [siCplusplus, 'C++', 'right-[-3%] top-[42%]', -10],
  [siPytorch, 'PyTorch', 'right-1 top-[72%]', 7],
] as const

export function About() {
  return (
    <Section id="about" title="Software that keeps working when conditions don't" tone="gray">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
        <div className="grid gap-4">
          <img src="/images/laptop.jpg" alt="Alisher Rattar working on a laptop at a desk" className={`w-full border border-black ${fade}`} />
          <img src="/images/about.jpg" alt="Alisher Rattar outdoors in a white shalwar kameez and a patterned scarf" className={`w-full border border-black ${fade}`} />
        </div>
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
      <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <p className="text-2xl leading-snug md:text-4xl">{site.objective}</p>
        <div className="relative mx-auto h-[26rem] w-full max-w-sm">
          <img src="/images/objective.png" alt="Alisher Rattar in a black t-shirt with arms crossed" className="h-full w-full object-contain grayscale contrast-125 transition duration-500 hover:grayscale-0 hover:contrast-100" />
          {stickers.map(([icon, label, position, rotate]) => (
            <Sticker key={label} icon={icon} label={label} rotate={rotate} className={position} />
          ))}
        </div>
      </div>
    </Section>
  )
}
