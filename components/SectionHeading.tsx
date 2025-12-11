import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  center?: boolean;
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ subtitle, title, center = true, light = false }) => {
  return (
    <div className={`mb-12 ${center ? 'text-center' : 'text-right'}`}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-secondary font-bold text-lg mb-2"
      >
        {subtitle}
      </motion.h2>
      <motion.h3 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`text-3xl md:text-4xl font-bold font-heading ${light ? 'text-white' : 'text-primary'}`}
      >
        {title}
      </motion.h3>
      {center && (
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: '80px' }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-1 bg-secondary mx-auto mt-4 rounded-full"
        />
      )}
    </div>
  );
};

export default SectionHeading;