import React from 'react';
import { Hammer, CheckCircle } from 'lucide-react';
import { WorkStep } from '../types';
import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';

const steps: WorkStep[] = [
  {
    icon: Hammer,
    title: 'التنفيذ والبناء',
    description: 'بدء العمل الميداني بأعلى معايير الجودة والإتقان تحت إشراف هندسي.',
  },
  {
    icon: CheckCircle,
    title: 'التسليم والضمان',
    description: 'تسليم المشروع جاهزاً مع كافة الضمانات اللازمة لراحتك التامة.',
  },
];

const WorkProcess: React.FC = () => {
  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <SectionHeading subtitle="كيف نعمل" title="رحلة مشروعك معنا" center />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center relative group"
            >
              {/* Connecting Line (Desktop Only) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gray-100 -z-10 group-hover:bg-blue-100 transition-colors duration-500"></div>
              )}
              
              <div className="w-16 h-16 bg-blue-50 border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:scale-110 shadow-sm">
                <step.icon className="w-7 h-7" />
              </div>
              
              <h4 className="font-bold text-xl mb-3 font-heading text-gray-800">{step.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed px-2">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;