import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, HardHat } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'من نحن', href: '#about' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'مشاريعنا', href: '#projects' },
  { label: 'اتصل بنا', href: '#contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar - Desktop */}
      <div className="bg-primary text-white py-2 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:0506614040" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone className="w-4 h-4 text-secondary" />
              <span className="dir-ltr">0506614040</span>
            </a>
            <a href="mailto:info@alifayez.com" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Mail className="w-4 h-4 text-secondary" />
              <span>info@alifayez.com</span>
            </a>
          </div>
          <div className="text-gray-300 text-xs">
            ساعات العمل: السبت - الخميس 8:00 ص - 6:00 م
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white shadow-sm py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary rounded-lg flex items-center justify-center text-primary font-bold text-xl md:text-2xl border-2 border-primary">
                ع
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg md:text-xl text-primary leading-tight font-heading">مؤسسة علي فايز رجب</span>
                <span className="text-[10px] md:text-xs text-gray-500 font-medium tracking-wide">للمقاولات العامة والإنشاءات</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-reverse space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-600 hover:text-primary font-medium transition-colors relative group py-2"
                >
                  {item.label}
                  <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden md:block">
              <a
                href="#contact"
                className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-2.5 rounded shadow-md hover:shadow-lg flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <HardHat className="w-4 h-4" />
                <span>اطلب عرض سعر</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-primary focus:outline-none p-2 rounded-md hover:bg-gray-100"
              >
                {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0 z-40">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-primary rounded-lg font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="border-t border-gray-100 pt-4 mt-2 space-y-3">
                <a href="tel:0506614040" className="flex items-center gap-3 px-4 py-2 text-gray-600">
                  <Phone className="w-5 h-5 text-secondary" />
                  <span className="dir-ltr">0506614040</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-secondary text-primary font-bold py-3 rounded-lg shadow-sm"
                >
                  اطلب عرض سعر
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Header;