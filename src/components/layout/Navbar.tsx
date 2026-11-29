import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { site } from '../../data/content'
import Button from '../ui/Button'

const links = ['about', 'education', 'skills', 'projects', 'experience', 'credentials', 'events', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/20 bg-black text-white">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-xl font-extrabold tracking-tighter">AR</a>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-4 border-b border-white/20 bg-black p-6 md:static md:flex md:flex-row md:border-0 md:bg-transparent md:p-0`}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link}`} onClick={() => setOpen(false)} className="capitalize underline-offset-4 hover:underline">
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Button href={site.cv} download variant="peach" className="hidden sm:inline-flex">CV</Button>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  )
}
