import { site } from '../../data/content'

export default function Footer() {
  return (
    <footer className="py-8 text-sm">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 md:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <ul className="flex gap-5">
          {[['GitHub', site.github], ['LinkedIn', site.linkedin], ['Email', `mailto:${site.email}`]].map(([label, href]) => (
            <li key={label}><a href={href} className="underline underline-offset-4">{label}</a></li>
          ))}
        </ul>
        <p>Built with React, TypeScript and Tailwind CSS.</p>
      </div>
    </footer>
  )
}
