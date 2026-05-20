import React from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import Projects from '../components/sections/Projects';
import Certificates from '../components/sections/Certificates';

export const ProjectsPage = () => {
  return (
    <PageWrapper>
      <Projects />
      <div className="my-6" />
      <Certificates />
    </PageWrapper>
  );
};

export default ProjectsPage;
