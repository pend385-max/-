import React from 'react';
import { ShieldCheck, Clock, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 md:order-1"
          >
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary rounded-lg -z-10 hidden md:block opacity-60"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary rounded-lg -z-10 hidden md:block opacity-60"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Construction Site" 
                  className="w-full h-[350px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/10"></div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-secondary font-bold text-lg mb-2">من نحن</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading leading-tight">
              نلتزم بالجودة والدقة <br/> في كل تفصيل
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              تعتبر مؤسسة علي فايز رجب للمقاولات العامة واحدة من المؤسسات الرائدة في مجال البناء والتشييد. نتميز بفريق عمل متكامل من المهندسين والفنيين ذوي الخبرة العالية، نسعى دائماً لتحقيق رؤية عملائنا وتحويلها إلى واقع ملموس بأعلى معايير الإتقان.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-primary shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">ضمان الجودة</h4>
                  <p className="text-sm text-gray-500 mt-1">نستخدم أفضل المواد ونطبق معايير عالمية في التنفيذ</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-lg text-secondary shadow-sm">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">التزام بالمواعيد</h4>
                  <p className="text-sm text-gray-500 mt-1">نحترم وقت العميل ونسلم المشاريع ضمن الجدول الزمني</p>
                </div>
              </div>
            </div>

            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 text-primary font-bold border-b-2 border-secondary pb-1 hover:text-secondary hover:border-primary transition-all group"
            >
              <span>تواصل معنا للمزيد</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;