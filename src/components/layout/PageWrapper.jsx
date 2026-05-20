import React from 'react';
import { motion } from 'framer-motion';

export const PageWrapper = ({ children }) => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
      className="w-full flex-grow pt-24 pb-16 flex flex-col"
    >
      {children}
    </motion.main>
  );
};

export default PageWrapper;
