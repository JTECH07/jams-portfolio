import React from 'react';
import ScrollExpand from './components/ScrollExpand';
import HeroSection from './components/sections/HeroSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ServicesSection from './components/sections/ServicesSection';
import FactsSection from './components/sections/FactsSection';
import ValueSection from './components/sections/ValueSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ContactCtaSection from './components/sections/ContactCtaSection';
import useLanguage from './useLanguage';

export default function App() {
  const isEnglish = useLanguage() === 'en';

  return (
    <>
      <HeroSection />
      <ScrollExpand
        src="/images/code.jpg"
        alt={isEnglish ? 'Code and programming' : 'Code et programmation'}
        title={isEnglish ? 'From code to innovation' : "Du code à l'innovation"}
        scrollHint={isEnglish ? 'Scroll to explore' : 'Scroll pour découvrir'}
        useWindowScroll
        transitionDepth
        className="projects-depth-target"
        startWidth={48}
        startHeight={55}
        startRadius={20}
        mediaZoom={1.3}
      >
        <h2 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 700, marginBottom: 12, textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
          {isEnglish ? 'Every line of code matters' : 'Chaque ligne de code compte'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', maxWidth: 500, textShadow: '0 1px 10px rgba(0,0,0,0.5)' }}>
          {isEnglish
            ? 'From web development to AI solutions, I turn ideas into high-performing digital products.'
            : 'Du développement web aux solutions IA, je transforme les idées en produits digitaux performants.'}
        </p>
      </ScrollExpand>
      <ProjectsSection />
      <ServicesSection />
      <FactsSection />
      <ValueSection />
      <AboutSection />
      <SkillsSection />
      <ContactCtaSection />
    </>
  );
}
