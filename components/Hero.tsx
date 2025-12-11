import React from 'react';
import { ArrowLeft, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[550px] md:h-[calc(100vh-80px)] flex items-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 w-full relative z-10 text-white pt-10 md:pt-0">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-block bg-secondary text-primary font-bold px-4 py-1.5 mb-6 rounded text-sm shadow-md"
          >
            خبرة تمتد لأكثر من 15 عاماً
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight font-heading">
            نبني المستقبل <br />
            <span className="text-secondary">بأسس راسخة</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-xl">
            مؤسسة علي فايز رجب للمقاولات العامة تقدم حلولاً هندسية وإنشائية متكاملة وفق أعلى معايير الجودة والسلامة.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#services" 
              className="bg-gradient-to-br from-secondary to-yellow-400 text-primary font-bold px-8 py-4 rounded-lg text-center flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              استكشف خدماتنا
              <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            </a>
            <a 
              href="#contact" 
              className="border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-lg text-center hover:bg-white hover:text-primary transition-all hover:-translate-y-1"
            >
              تواصل معنا
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white hidden md:flex flex-col items-center gap-2 animate-bounce"
      >
        <span className="text-sm opacity-80">اكتشف المزيد</span>
        <ArrowDown className="w-5 h-5" />
      </motion.div>

      {/* Bottom Curve */}
      <div className="absolute bottom-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-[30px] md:h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-gray-50"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;