import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Toolkit from './components/Toolkit.jsx';
import Journey from './components/Journey.jsx';
import Works from './components/Works.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import { projects } from './data.js';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  const handleInspectProjectByTitle = (title) => {
    const match = projects.find(
      (p) =>
        p.title.toLowerCase().includes(title.toLowerCase()) ||
        (title === 'AssetFlow Platform' && p.id === 'assetflow') ||
        (title === 'Cloud DMS' && p.id === 'cloud-dms') ||
        (title === 'Samadhan Setu' && p.id === 'samadhan-setu')
    );
    if (match) {
      setActiveProject(match);
    } else {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Toolkit
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
          onInspectProjectByTitle={handleInspectProjectByTitle}
        />
        <Journey />
        <Works
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
          onSelectProject={setActiveProject}
        />
      </main>
      <Footer />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
