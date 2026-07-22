import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

export const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden px-6 text-center select-none">
      {/* Background ambient glow effect */}
      <div className="glow-bg top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150 opacity-15" />

      {/* Floating background shapes */}
      <motion.div
        className="absolute rounded-full filter blur-3xl pointer-events-none -z-10 w-72 h-72 bg-brand-accent/5 dark:bg-brand-accent/3"
        animate={{
          x: [-30, 30, -30],
          y: [-50, 50, -50],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
      />

      <div className="max-w-md w-full space-y-8 flex flex-col items-center relative z-10">
        {/* Animated 404 visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1 className="text-8xl sm:text-9xl font-extrabold font-display leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-brand-accent via-emerald-400 to-cyan-400">
            404
          </h1>
          <motion.span
            className="absolute -top-3 -right-3 text-3xl sm:text-4xl animate-bounce"
            style={{ display: 'inline-block' }}
          >
            🔍
          </motion.span>
        </motion.div>

        {/* Text descriptions */}
        <div className="space-y-3">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl sm:text-2xl font-bold font-display text-brand-text"
          >
            {t('notfound.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm text-brand-muted max-w-sm mx-auto leading-relaxed"
          >
            {t('notfound.desc')}
          </motion.p>
        </div>

        {/* Go back Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full sm:w-auto"
        >
          <Link to="/" className="w-full sm:w-auto inline-block">
            <Button className="w-full sm:w-auto gap-2 shadow-md shadow-brand-accent/10">
              <Home className="h-4 w-4" />
              {t('notfound.btn')}
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
