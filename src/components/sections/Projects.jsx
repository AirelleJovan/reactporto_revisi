import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon as Github } from '../ui/SocialIcons';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import Tilt from '../ui/Tilt';
import { projectsData } from '../../data/projects';

export const Projects = () => {
  const { t } = useTranslation();
  
  // Show 5 projects initially, then "Load More" to show all
  const INITIAL_VISIBLE_COUNT = 5;
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = selectedCategory === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === selectedCategory);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleToggleCount = () => {
    if (hasMore) {
      setVisibleCount(filteredProjects.length);
    } else {
      setVisibleCount(INITIAL_VISIBLE_COUNT);
    }
  };

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-brand-text"
          >
            {t('projects.title')}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="h-1 w-12 bg-brand-accent mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-muted text-sm sm:text-base"
          >
            {t('projects.subtitle')}
          </motion.p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {['all', 'web', 'mobile'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(INITIAL_VISIBLE_COUNT);
              }}
              className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 border select-none cursor-pointer uppercase tracking-wider ${
                selectedCategory === cat
                  ? 'bg-brand-accent text-white border-brand-accent shadow-md shadow-brand-accent/15'
                  : 'bg-brand-card hover:bg-brand-border/40 text-brand-muted hover:text-brand-text border-brand-border'
              }`}
            >
              {t(`projects.filter_${cat}`)}
            </button>
          ))}
        </div>

        {/* Project List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const ProjectIcon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="w-full flex"
                >
                  <Tilt className="w-full flex">
                    <Card
                      onClick={() => setSelectedProject(project)}
                      className="w-full flex flex-col justify-between border-brand-border bg-brand-card/30 backdrop-blur-md p-6 relative group overflow-hidden cursor-pointer select-none hover:border-brand-hover-border/50 transition-all duration-300"
                    >
                    {/* Background accent hover glow */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-full filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="space-y-4 text-left">
                      {/* Top Header Card Info */}
                      <div className="flex items-center justify-between">
                        <div className={`p-2.5 rounded-xl bg-brand-border/30 border border-brand-border/15 ${project.accent}`}>
                          <ProjectIcon className="h-5 w-5" />
                        </div>
                        
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-lg border border-brand-border/60 text-brand-muted hover:text-brand-accent hover:border-brand-accent/40 bg-brand-card transition-all cursor-pointer"
                          aria-label={`View ${t(project.titleKey)} Github`}
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-2">
                        <h3 className="text-base font-bold font-display text-brand-text flex items-center gap-1 group-hover:text-brand-accent transition-colors">
                          {t(project.titleKey)}
                        </h3>
                        <p className="text-xs text-brand-muted leading-relaxed line-clamp-3">
                          {t(project.descKey)}
                        </p>
                      </div>
                    </div>

                    {/* Tags List Footer */}
                    <div className="flex flex-wrap gap-1.5 pt-6 border-t border-brand-border/40 mt-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 rounded-lg bg-brand-border/20 border border-brand-border/10 text-[10px] font-semibold text-brand-muted/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Card>
                </Tilt>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Load More Button */}
        {filteredProjects.length > INITIAL_VISIBLE_COUNT && (
          <motion.div
            layout
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Button
              onClick={handleToggleCount}
              variant="secondary"
              className="text-xs font-bold py-2.5 px-6 border-brand-border bg-brand-card/40 hover:bg-brand-border/40"
            >
              {hasMore ? t('projects.load_more') : t('projects.show_less')}
            </Button>
          </motion.div>
        )}
        {/* Project Detail Modal */}
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          className="max-w-xl"
        >
          {selectedProject && (
            <div className="space-y-6 text-left p-2 sm:p-4">
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl bg-brand-border/30 border border-brand-border/15 ${selectedProject.accent}`}>
                  {React.createElement(selectedProject.icon, { className: "h-6 w-6" })}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-accent bg-brand-accent/10 border border-brand-accent/15 px-2.5 py-0.5 rounded-md">
                    {selectedProject.category === 'web' ? 'Web Application' : 'Mobile Application'}
                  </span>
                  <h3 className="text-xl font-bold font-display text-brand-text mt-1 leading-snug">
                    {t(selectedProject.titleKey)}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  About Project
                </h4>
                <p className="text-sm text-brand-text leading-relaxed">
                  {t(selectedProject.descKey)}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Key Features
                </h4>
                <p className="text-sm text-brand-muted leading-relaxed whitespace-pre-line">
                  {t(selectedProject.featuresKey)}
                </p>
              </div>

              {/* Challenges */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Development Challenges
                </h4>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t(selectedProject.challengesKey)}
                </p>
              </div>

              {/* Technologies */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-xl bg-brand-border/20 border border-brand-border/10 text-xs font-semibold text-brand-muted/95"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-brand-border/30 mt-6">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow sm:flex-grow-0"
                >
                  <Button className="w-full sm:w-auto gap-2 text-xs py-2.5 px-6 shadow-md shadow-brand-accent/10">
                    <Github className="h-4.5 w-4.5" />
                    {t('projects.github')}
                  </Button>
                </a>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
};

export default Projects;
