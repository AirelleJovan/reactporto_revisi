import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { skillGroups } from '../../data/skills';

export const Skills = () => {
  const { t } = useTranslation();

  return (
    <section className="py-12 bg-brand-border/5 border-y border-brand-border/40 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-brand-text"
          >
            {t('skills.title')}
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
            {t('skills.subtitle')}
          </motion.p>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="w-full"
            >
              <Card hoverable={false} className="h-full bg-brand-card/30 backdrop-blur-md border border-brand-border p-6 space-y-6">
                <h3 className="text-base font-bold font-display text-brand-accent tracking-wider uppercase border-b border-brand-border pb-3 text-left">
                  {t(group.titleKey)}
                </h3>
                <div className="flex flex-wrap gap-2 justify-start">
                  {group.skills.map((skill, skillIdx) => {
                    const SkillIcon = skill.icon;
                    return (
                      <span
                        key={skillIdx}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-border/20 border border-brand-border/10 hover:border-brand-accent/30 hover:text-brand-text text-xs font-semibold text-brand-muted transition-all duration-300"
                      >
                        <SkillIcon className="h-4.5 w-4.5 text-brand-accent" />
                        <span>{skill.label}</span>
                      </span>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
