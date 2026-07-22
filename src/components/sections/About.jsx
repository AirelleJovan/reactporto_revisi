import React from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Award, BookOpen, MapPin, GraduationCap, Globe, Code2, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import Button from '../ui/Button';
import AnimatedCounter from '../ui/AnimatedCounter';
import { profileData } from '../../data/profile';

export const About = () => {
  const { t } = useTranslation();

  const getTimelineIcon = (index) => {
    if (index === 2) return Award; // Current vocational school
    return GraduationCap; // Elementary and Junior high school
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
            {t('about.title')}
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
            {t('about.subtitle')}
          </motion.p>
        </div>

        {/* Grid: Bio + Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Bio text & Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6 text-left"
            >
              <h3 className="text-xl font-bold font-display text-brand-text">
                {t('about.greeting')}
              </h3>
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                {t('about.bio_1')}
              </p>
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                {t('about.bio_2')}
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="space-y-8 text-left">
              <h4 className="text-lg font-bold font-display text-brand-text border-b border-brand-border pb-3 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-brand-accent" />
                {t('about.timeline_title')}
              </h4>

              <div className="relative border-l-2 border-brand-border/60 ml-4 space-y-10 pl-6">
                {profileData.timeline.map((item, index) => {
                  const Icon = getTimelineIcon(index);
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.15 }}
                      className="relative"
                    >
                      {/* Timeline Dot Icon */}
                      <span className="absolute -left-10 top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-brand-card border border-brand-border text-brand-accent shadow-sm">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-bold text-brand-accent font-display">{item.year}</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-muted/30" />
                          <span className="text-xs sm:text-sm font-semibold text-brand-text">{t(item.titleKey)}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-brand-muted max-w-lg leading-relaxed">
                          {t(item.descKey)}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Languages Section */}
            <div className="space-y-6 text-left pt-2">
              <h4 className="text-lg font-bold font-display text-brand-text border-b border-brand-border pb-3 flex items-center gap-2">
                <Globe className="h-5 w-5 text-brand-accent" />
                {t('about.languages_title')}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {profileData.languages.map((lang, index) => (
                  <div
                    key={index}
                    className="px-4 py-3 rounded-xl border border-brand-border bg-brand-card/30 flex flex-col justify-center text-left shadow-sm hover:border-brand-accent/30 transition-colors"
                  >
                    <span className="text-sm font-semibold text-brand-text">
                      {t(lang.nameKey)}
                    </span>
                    <span className="text-[10px] text-brand-accent font-bold uppercase tracking-wider mt-0.5">
                      {t(lang.levelKey)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Card (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center w-full"
          >
            <Card className="w-full max-w-sm flex flex-col items-center text-center p-8 bg-brand-card/30 border-brand-border backdrop-blur-md">
              {/* Profile Avatar Container */}
              <div className="relative mb-6">
                {/* Decorative glowing gradient ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-accent via-emerald-400 to-cyan-400 blur-md opacity-30 scale-105 animate-pulse" />
                <div className="relative w-28 h-28 rounded-full border-2 border-brand-accent bg-brand-bg flex items-center justify-center overflow-hidden">
                  <img 
                    src={profileData.avatarUrl} 
                    alt={profileData.name} 
                    className="w-full h-full object-cover" 
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold font-display text-brand-text">{profileData.name}</h3>
                <p className="text-[10px] font-bold text-brand-accent uppercase tracking-widest bg-brand-accent/10 px-3 py-1 rounded-lg border border-brand-accent/10 inline-block">
                  RPL Wikrama Student
                </p>
              </div>

              <div className="w-full border-t border-brand-border/60 my-6" />

              {/* Bio Highlights / Quick Stats */}
              <div className="w-full grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-brand-border/20 border border-brand-border/10 text-center">
                  <span className="block text-2xl font-bold font-display text-brand-accent">
                    <AnimatedCounter value={profileData.yearsCoding} />
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-brand-muted tracking-wider">Years Coding</span>
                </div>
                <div className="p-3.5 rounded-xl bg-brand-border/20 border border-brand-border/10 text-center">
                  <span className="block text-2xl font-bold font-display text-brand-accent">
                    <AnimatedCounter value={profileData.projectsCount} />
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-brand-muted tracking-wider">Projects Made</span>
                </div>
              </div>

              {/* Personal Details list */}
              <ul className="w-full text-left mt-6 space-y-4 text-xs text-brand-muted font-medium">
                <li className="flex items-center gap-3">
                  <GraduationCap className="h-4 w-4 text-brand-accent" />
                  <div>
                    <p className="text-[10px] text-brand-muted/65 leading-tight">{t('about.school_info')}</p>
                    <p className="text-brand-text font-semibold">{t('about.school_name')}</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Code2 className="h-4 w-4 text-brand-accent" />
                  <div>
                    <p className="text-[10px] text-brand-muted/65 leading-tight">{t('about.major_info')}</p>
                    <p className="text-brand-text font-semibold">{t('about.major_name')}</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-brand-accent" />
                  <div>
                    <p className="text-[10px] text-brand-muted/65 leading-tight">{t('about.location_info')}</p>
                    <p className="text-brand-text font-semibold">{t('about.location_name')}</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-brand-accent" />
                  <div>
                    <p className="text-[10px] text-brand-muted/65 leading-tight">{t('about.age_info')}</p>
                    <p className="text-brand-text font-semibold">{t('about.age_value')}</p>
                  </div>
                </li>
              </ul>
              
              <a href="/CV_Airelle Jovan Taruna Sembiring.pdf" download className="w-full mt-6">
                <Button variant="secondary" className="w-full bg-brand-border/30 hover:bg-brand-border/50 text-brand-text border-brand-border gap-1.5 py-2.5">
                  {t('about.download_cv')}
                  <Download className="h-4 w-4 text-brand-accent/80" />
                </Button>
              </a>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
