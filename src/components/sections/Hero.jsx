import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Terminal, Code2, Award, Briefcase, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import TypingEffect from '../ui/TypingEffect';
import Card from '../ui/Card';
import { profileData } from '../../data/profile';

export const Hero = () => {
  const { t } = useTranslation();

  // Floating shape animation properties
  const floatingShapes = [
    { id: 1, size: 'w-48 h-48 md:w-72 md:h-72', color: 'bg-brand-accent/10 dark:bg-brand-accent/5', top: '10%', left: '10%', delay: 0 },
    { id: 2, size: 'w-64 h-64 md:w-96 md:h-96', color: 'bg-emerald-400/8 dark:bg-emerald-400/4', bottom: '15%', right: '5%', delay: 2 },
    { id: 3, size: 'w-36 h-36 md:w-56 md:h-56', color: 'bg-cyan-400/6 dark:bg-cyan-400/3', top: '40%', right: '25%', delay: 4 },
  ];

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-12 md:py-20">
      {/* Ambient background glow spheres */}
      {floatingShapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={`absolute rounded-full filter blur-3xl pointer-events-none -z-10 ${shape.size} ${shape.color}`}
          style={{
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
          }}
          animate={{
            x: [0, 25, -20, 0],
            y: [0, -40, 25, 0],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{
            duration: 12 + shape.id * 3,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
            delay: shape.delay,
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Text details */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-brand-border/80 bg-brand-card/50 text-xs font-semibold text-brand-accent backdrop-blur-sm shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-ping" />
            {t('hero.greeting')} {profileData.name} 👋
          </motion.div>

          <div className="space-y-3 w-full">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.1] tracking-tight text-brand-text"
            >
              {profileData.name}
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-lg sm:text-2xl font-bold font-display text-brand-accent/90"
            >
              <TypingEffect words={t('hero.role_typing', { returnObjects: true })} />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm sm:text-base text-brand-muted max-w-xl leading-relaxed"
          >
            {t('hero.intro')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 w-full sm:w-auto"
          >
            <Link to="/projects" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto group shadow-md shadow-brand-accent/10">
                {t('hero.cta_projects')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            
            <a href="/CV_Airelle Jovan Taruna Sembiring.pdf" download className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto bg-brand-card hover:bg-brand-card/85 gap-1.5">
                {t('hero.download_cv')}
                <Download className="h-4 w-4 text-brand-accent/80" />
              </Button>
            </a>
            
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto bg-brand-card hover:bg-brand-card/85">
                {t('hero.cta_contact')}
              </Button>
            </Link>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 w-full pt-6 border-t border-brand-border/60"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-brand-accent">
                <Code2 className="h-4 w-4" />
                <span className="text-base sm:text-lg font-bold font-display text-brand-text">{profileData.yearsCoding} Year</span>
              </div>
              <p className="text-[10px] sm:text-xs text-brand-muted font-medium">Coding Experience</p>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-brand-accent">
                <Briefcase className="h-4 w-4" />
                <span className="text-base sm:text-lg font-bold font-display text-brand-text">{profileData.projectsCount} Apps</span>
              </div>
              <p className="text-[10px] sm:text-xs text-brand-muted font-medium">Projects Built</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1 text-brand-accent">
                <Award className="h-4 w-4" />
                <span className="text-[10px] sm:text-[11px] font-bold font-mono text-brand-text leading-tight uppercase truncate max-w-full">
                  {profileData.mainStack.slice(0, 2).join(', ')}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-brand-muted font-medium">Primary Stacks</p>
            </div>
          </motion.div>
        </div>

        {/* Right mock IDE card */}
        <motion.div
          initial={{ opacity: 0, x: 20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-5 w-full flex justify-center"
        >
          <Card className="w-full max-w-md p-0 overflow-hidden shadow-xl border border-brand-border bg-brand-card/30 backdrop-blur-md">
            {/* Header bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-brand-border/20 border-b border-brand-border/40 select-none">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
              </div>
              <div className="flex items-center gap-1 text-[11px] font-mono text-brand-muted">
                <Terminal className="h-3.5 w-3.5 text-brand-accent" />
                <span>student.json</span>
              </div>
              <div className="w-12" /> {/* Spacer */}
            </div>

            {/* Code editor body */}
            <div className="p-5 font-mono text-[11px] sm:text-xs text-left overflow-x-auto space-y-1.5 leading-relaxed">
              <div>
                <span className="text-pink-500">const</span>{' '}
                <span className="text-blue-400">developer</span>{' '}
                <span className="text-brand-text">=</span>{' '}
                <span className="text-brand-text">{'{'}</span>
              </div>
              
              <div className="pl-4">
                <span className="text-orange-500">"name"</span>: <span className="text-emerald-400">"{profileData.name}"</span>,
              </div>
              
              <div className="pl-4">
                <span className="text-orange-500">"age"</span>: <span className="text-blue-400">{profileData.age}</span>,
              </div>

              <div className="pl-4">
                <span className="text-orange-500">"school"</span>: <span className="text-emerald-400">"{profileData.school}"</span>,
              </div>

              <div className="pl-4">
                <span className="text-orange-500">"major"</span>: <span className="text-emerald-400">"{profileData.major}"</span>,
              </div>

              <div className="pl-4">
                <span className="text-orange-500">"focus"</span>: <span className="text-emerald-400">"Fullstack Engineering"</span>,
              </div>

              <div className="pl-4">
                <span className="text-orange-500">"mainStack"</span>: <span className="text-brand-text">[</span>
              </div>
              <div className="pl-8">
                {profileData.mainStack.map((stackName, index) => (
                  <span key={stackName}>
                    <span className="text-emerald-400">"{stackName}"</span>
                    {index < profileData.mainStack.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </div>
              <div className="pl-4">
                <span className="text-brand-text">]</span>,
              </div>

              <div className="pl-4">
                <span className="text-orange-500">"stats"</span>: <span className="text-brand-text">{'{'}</span>
              </div>
              <div className="pl-8">
                <span className="text-orange-500">"yearsCoding"</span>: <span className="text-blue-400">1</span>,
              </div>
              <div className="pl-8">
                <span className="text-orange-500">"projectsMade"</span>: <span className="text-blue-400">6</span>
              </div>
              <div className="pl-4">
                <span className="text-brand-text">{'}'}</span>
              </div>

              <div>
                <span className="text-brand-text">{'}'};</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
