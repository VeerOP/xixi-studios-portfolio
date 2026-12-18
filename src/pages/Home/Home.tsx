import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../../components/Hero/Hero';
import { ProjectGallery } from '../../components/ProjectGallery/ProjectGallery';
import { ReelGallery } from '../../components/ReelGallery/ReelGallery';
import { Capabilities } from '../../components/Capabilities/Capabilities';
import { Studio } from '../../components/Studio/Studio';
import { Contact } from '../../components/Contact/Contact';

export const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = 'XIXI Studios — Independent Creative Studio, Mumbai';
    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [location.hash]);

  return (
    <main>
      <Hero />
      <ProjectGallery />
      <ReelGallery />
      <Capabilities />
      <Studio />
      <Contact />
    </main>
  );
};
