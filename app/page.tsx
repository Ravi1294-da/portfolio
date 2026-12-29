import { ScrollyCanvas } from '@/components/ScrollyCanvas'
import { Overlay } from '@/components/Overlay'
import { About } from '@/components/About'
import { Projects } from '@/components/Projects'
import { Skills } from '@/components/Skills'
import { Experience } from '@/components/Experience'
import { WorkAtASU } from '@/components/WorkAtASU'
import { Certifications } from '@/components/Certifications'
import { Education } from '@/components/Education'
import { Contact } from '@/components/Contact'

export default function Home() {
  return (
    <main className="bg-[#121212]">
      <div id="hero-container" className="relative h-[250vh]">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <About />
      <Experience />
      <WorkAtASU />
      <Projects />
      <Skills />
      <Certifications />
      <Education />
      <Contact />
    </main>
  )
}