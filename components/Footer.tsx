import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12 border-b border-gray-700 pb-12">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-primary font-bold text-xl">ع</div>
              <h3 className="text-xl font-bold font-heading">مؤسسة علي فايز رجب</h3>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              شريكك الموثوق في البناء والتشييد. نقدم خدمات المقاولات العامة بأعلى معايير الجودة والاحترافية منذ أكثر من 15 عاماً.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-heading border-r-4 border-secondary pr-3">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-secondary transition-colors block">الرئيسية</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-secondary transition-colors block">من نحن</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-secondary transition-colors block">خدماتنا</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-secondary transition-colors block">المشاريع</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-secondary transition-colors block">اتصل بنا</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-heading border-r-4 border-secondary pr-3">خدماتنا</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors block">البناء والتشييد</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors block">التشطيبات والديكور</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors block">الترميم والصيانة</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors block">أعمال الكهرباء والسباكة</a></li>
              <li><a href="#" className="text-gray-400 hover:text-secondary transition-colors block">بناء الفلل والقصور</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} مؤسسة علي فايز رجب للمقاولات العامة. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-1 mt-2 md:mt-0">
            <span>صمم بكل</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>بواسطة فريق التطوير</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;