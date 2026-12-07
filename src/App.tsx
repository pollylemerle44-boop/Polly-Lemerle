import { useState } from 'react';
import { type ProjectCaseStudy } from './data/portfolioData';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(
    null
  );

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface">
      <CustomCursor />
      <Header />
      <main>
        <HeroSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
