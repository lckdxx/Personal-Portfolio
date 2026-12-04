import AboutSection from '../sections/AboutSection.jsx'
import ContactSection from '../sections/ContactSection.jsx'
import ExperienceSection from '../sections/ExperienceSection.jsx'
import HeroSection from '../sections/HeroSection.jsx'
import ProjectsSection from '../sections/ProjectsSection.jsx'
import SkillsSection from '../sections/SkillsSection.jsx'

function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  )
}

export default HomePage
