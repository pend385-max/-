import React from 'react';
import { Building2, PaintBucket, Wrench, Home } from 'lucide-react';
import { Service } from '../types';
import SectionHeading from './SectionHeading';
import { motion } from 'framer-motion';

const services: Service[] = [
  {
    icon: Building2,
    title: 'البناء والتشييد',
    description: 'تنفيذ كافة أعمال البناء العظم للمباني السكنية والتجارية باستخدام أجود مواد البناء وتحت إشراف هندسي دقيق.',
  },
  {
    icon: PaintBucket,
    title: 'التشطيبات والديكور',
    description: 'أعمال السباكة، الكهرباء، اللياسة، والدهانات والديكورات الداخلية والخارجية بلمسات عصرية تناسب ذوقك.',
  },
  {
    icon: Wrench,
    title: 'الترميم والصيانة',
    description: 'إعادة تأهيل المباني القديمة، ومعالجة الشروخ، وأعمال الصيانة الدورية للمرافق والمجمعات السكنية.',
  },
  {
    icon: Home,
    title: 'بناء الفلل والقصور',
    description: 'تخصص دقيق في بناء الفلل الخاصة والقصور بمواصفات عالية وتشطيبات فاخرة.',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading subtitle="خدماتنا" title="ماذا نقدم لعملائنا؟" center />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center mb-6 text-primary mx-auto transition-all duration-500 group-hover:bg-secondary group-hover:text-white group-hover:rotate-6 shadow-inner">
                <service.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-center mb-4 text-gray-800 group-hover:text-primary transition-colors font-heading">
                {service.title}
              </h4>
              <p className="text-gray-500 text-center leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;