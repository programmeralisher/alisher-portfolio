import { useState } from 'react'
import Landing from './sections/Landing'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './sections/Hero'
import { About, Objective } from './sections/About'
import { Education, Skills } from './sections/Academics'
import { Projects, CaseStudy, Experience } from './sections/Work'
import { Certifications, Achievements } from './sections/Credentials'
import { Services, Events } from './sections/Beyond'
import { Resume, Contact } from './sections/Contact'

export default function App() {
  const [entered, setEntered] = useState(() => location.hash !== '')
  if (!entered) return <Landing onEnter={() => { setEntered(true); window.scrollTo(0, 0) }} />
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-black focus:p-3 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Objective />
        <Education />
        <Skills />
        <Projects />
        <CaseStudy />
        <Experience />
        <Certifications />
        <Achievements />
        <Services />
        <Events />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
