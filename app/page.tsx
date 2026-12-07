import { Header } from "@/components/site/header"
import {
  Contact,
  Credentials,
  ExperienceSection,
  Focus,
  Footer,
  Hero,
  Leadership,
  ResearchSection,
  SkillsSection,
  Work,
} from "@/components/site/sections"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Focus />
        <Work />
        <Leadership />
        <ExperienceSection />
        <ResearchSection />
        <SkillsSection />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
