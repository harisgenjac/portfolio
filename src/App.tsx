import { nav } from './content'
import { useScrollSpy } from './hooks/useScrollSpy'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Contact, EducationSkills, Experience, Focus, Projects, Strengths } from './components/Sections'
import { ArrowUp } from './components/icons'
// Vite + React (no Next.js, no router): the generic React entry. Rendered once in the App root, so it loads a single time per visit.
import { Analytics } from '@vercel/analytics/react'

const ids = nav.map((n) => n.id)

export default function App() {
  const { active, setActive, nearEnd } = useScrollSpy(ids)

  return (
    <div className="pb-16">
      <Header active={active} onPick={setActive} />
      <main id="top" className="mx-auto max-w-[1120px] px-6">
        <Hero />
        <Strengths />
        <Projects />
        <Experience />
        <EducationSkills />
        <Focus />
        <Contact />
      </main>
      {nearEnd && (
        <a
          href="#top"
          aria-label="Back to top"
          className="fixed bottom-7 right-7 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white no-underline shadow-[0_0_0_5px_#fff,0_0_0_6.5px_#2453f0]"
        >
          <ArrowUp />
        </a>
      )}
      <Analytics />
    </div>
  )
}
