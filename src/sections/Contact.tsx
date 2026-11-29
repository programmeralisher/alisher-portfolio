import { Download, Eye, Github, Linkedin, Mail } from 'lucide-react'
import Section from '../components/layout/Section'
import Button from '../components/ui/Button'
import { site } from '../data/content'

export function Resume() {
  return (
    <Section id="resume" title="Resume">
      <p className="mb-8 max-w-2xl text-lg text-neutral-700">My current CV in PDF, with experience, projects and certifications.</p>
      <div className="flex flex-wrap gap-3">
        <Button href={site.cv} target="_blank" rel="noreferrer"><Eye size={18} /> View CV</Button>
        <Button href={site.cv} download variant="outline"><Download size={18} /> Download CV</Button>
      </div>
    </Section>
  )
}

export function Contact() {
  return (
    <Section id="contact" title="Let's build something together" tone="dark">
      <p className="mb-8 max-w-2xl text-lg text-neutral-300">{site.availability}</p>
      <div className="flex flex-wrap gap-3">
        <Button href={`mailto:${site.email}`} variant="peach"><Mail size={18} /> Contact me</Button>
        <Button href={site.github} variant="line"><Github size={18} /> GitHub</Button>
        <Button href={site.linkedin} variant="line"><Linkedin size={18} /> LinkedIn</Button>
      </div>
      <p className="mt-6 text-neutral-400">{site.email}</p>
    </Section>
  )
}
