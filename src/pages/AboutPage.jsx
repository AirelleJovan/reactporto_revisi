import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';

export const AboutPage = () => {
  return (
    <PageWrapper>
      <About />
      <div className="my-6" />
      <Skills />
    </PageWrapper>
  );
};

export default AboutPage;
