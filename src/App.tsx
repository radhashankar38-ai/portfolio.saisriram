import React, { useState, useEffect } from 'react';
import MagicRings from './MagicRings';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EducationSection } from './components/EducationSection';
import { ProjectHub } from './components/ProjectHub';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CredentialsGallery } from './components/CredentialsGallery';
import { PdfModal } from './components/PdfModal';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ContactSection } from './components/ContactSection';
import ScrollExpand from './components/ScrollExpand';
import { SocialGrid } from './components/SocialGrid';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { Project, Certificate } from './types';
import { projectsData } from './data/projects';
import { certificatesData } from './data/certificates';

const WHO_AM_I_FRAMES = [
  ...Array.from({ length: 121 }, (_, i) => `/frames/${String(i + 2).padStart(3, '0')}.png`),
  ...Array.from({ length: 449 }, (_, i) => `/frames2/${String(i + 2).padStart(3, '0')}.png`),
];

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hideNavWheel, setHideNavWheel] = useState(false);

  // URL Hash Deep-Linking & History API Synchronization
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project=')) {
        const projectId = hash.replace('#project=', '');
        const found = projectsData.find((p) => p.id === projectId);
        if (found) setSelectedProject(found);
      } else if (hash.startsWith('#cert=')) {
        const certId = hash.replace('#cert=', '');
        const found = certificatesData.find((c) => c.id === certId);
        if (found) setSelectedCert(found);
      } else if (!hash.includes('=')) {
        // Closed modals or regular anchor jumps
        setSelectedProject(null);
        setSelectedCert(null);
      }
    };

    handleHashChange();
    window.addEventListener('popstate', handleHashChange);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('popstate', handleHashChange);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Global Keyboard Shortcuts (Ctrl+K / Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Active Section Scroll Spy
  useEffect(() => {
    const sections = ['home', 'education', 'projects', 'credentials', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Modal open handlers with history push
  const handleOpenProjectModal = (project: Project) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#project=${project.id}`);
  };

  const handleCloseProjectModal = () => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project=')) {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  const handleOpenCertModal = (cert: Certificate) => {
    setSelectedCert(cert);
    window.history.pushState(null, '', `#cert=${cert.id}`);
  };

  const handleCloseCertModal = () => {
    setSelectedCert(null);
    if (window.location.hash.startsWith('#cert=')) {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  const handleSelectProjectFromTerminal = (id: string) => {
    const found = projectsData.find((p) => p.id === id);
    if (found) {
      handleOpenProjectModal(found);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080C14] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Magic Rings WebGL Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', backgroundColor: '#080C14' }}>
        <MagicRings
          color="#ffffff"
          colorTwo="#94a3b8"
          motion="pulse"
          ringCount={6}
          speed={0.45}
          lineThickness={1}
          glow={0.55}
          hoverScale={1.2}
          clickBurst={true}
          baseRadius={0.12}
          radiusStep={0.02}
          expansion={0.15}
          taper={1.6}
          rotation={90}
          hoverIntensity={0.95}
        />
      </div>

      {/* Navigation Header */}
      <Navbar
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        activeSection={activeSection}
        hideWheel={hideNavWheel}
      />

      {/* Main Page Sections */}
      <main className="relative z-10 overflow-x-clip">
        <Hero
          onExploreProjects={() => {
            const el = document.getElementById('projects');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenContact={() => {
            const el = document.getElementById('contact');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenTerminal={() => setIsCommandPaletteOpen(true)}
        />

        <EducationSection />

        <ProjectHub onSelectProject={handleOpenProjectModal} />

        <CredentialsGallery onSelectCertificate={handleOpenCertModal} />

        <SkillsMatrix />

        <ContactSection />

        {/* Who Am I — ScrollExpand + Continuous Frame Scrub Section */}
        <ScrollExpand
          id="who-am-i"
          src="/who-am-i.jpg"
          alt="Saisriram S"
          title="WHO AM I ?"
          scrollHint="Scroll to reveal"
          useWindowScroll
          startWidth={28}
          startHeight={36}
          startRadius={28}
          endRadius={0}
          mediaZoom={1.3}
          scrollDistance={1.2}
          frames={WHO_AM_I_FRAMES}
          scrubDistance={10}
          scrubText="I'M"
          endText="SAISRIRAM"
          bottomRight={<SocialGrid />}
          onFullscreenChange={setHideNavWheel}
          smoothing={0.1}
          overlayScrim={0.35}
          enabled
        />
      </main>

      <Footer />

      {/* Modals & Dialogs */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseProjectModal}
      />

      <PdfModal
        certificate={selectedCert}
        onClose={handleCloseCertModal}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectProject={handleSelectProjectFromTerminal}
      />

    </div>
  );
};

export default App;
