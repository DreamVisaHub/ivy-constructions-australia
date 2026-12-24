import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { AboutPage } from './components/pages/AboutPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { ApproachPage } from './components/pages/ApproachPage';
import { TeamPage } from './components/pages/TeamPage';
import { ContactPage } from './components/pages/ContactPage';
import { CareersPage } from './components/pages/CareersPage';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS_DATA } from './data/siteData';
import { Project } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Sync with window.location.hash for deep linking and back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) {
        setCurrentPage('home');
        setSelectedProject(null);
        return;
      }

      if (hash.startsWith('project/')) {
        const slug = hash.replace('project/', '');
        const found = PROJECTS_DATA.find((p) => p.slug === slug);
        if (found) {
          setSelectedProject(found);
        }
        return;
      }

      if (hash.startsWith('careers')) {
        setCurrentPage('careers');
        setSelectedProject(null);
        return;
      }

      const validPages = ['home', 'about', 'services', 'projects', 'approach', 'team', 'contact', 'careers'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
        setSelectedProject(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: string, projectSlug?: string) => {
    setCurrentPage(page);
    if (projectSlug) {
      const found = PROJECTS_DATA.find((p) => p.slug === projectSlug);
      if (found) {
        setSelectedProject(found);
        window.location.hash = `project/${projectSlug}`;
        return;
      }
    } else {
      setSelectedProject(null);
      window.location.hash = page === 'home' ? '' : page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    window.location.hash = `project/${project.slug}`;
  };

  const handleCloseProjectModal = () => {
    setSelectedProject(null);
    if (currentPage === 'home') {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } else {
      window.location.hash = currentPage;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1F1E1B] selection:bg-[#2C2A26] selection:text-[#F7F5F0]">
      {/* Fixed/Sticky Editorial Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Page Content */}
      <main className="grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
          />
        )}
        {currentPage === 'projects' && (
          <ProjectsPage
            onSelectProject={handleSelectProject}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'approach' && (
          <ApproachPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'team' && (
          <TeamPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && (
          <ContactPage />
        )}
        {currentPage === 'careers' && (
          <CareersPage onNavigate={handleNavigate} />
        )}
      </main>

      {/* Dedicated Project Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          allProjects={PROJECTS_DATA}
          onClose={handleCloseProjectModal}
          onSelectProject={handleSelectProject}
          onStartConsultation={() => {
            handleCloseProjectModal();
            handleNavigate('contact');
          }}
        />
      )}

      {/* Comprehensive Editorial Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
