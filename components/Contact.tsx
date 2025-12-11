import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, AlertCircle, CheckCircle, MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { motion, AnimatePresence } from 'framer-motion';

interface FormValues {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormValues>({
    name: '',
    phone: '',
    subject: 'طلب عرض سعر',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
      isValid = false;
    }

    // Validation for Saudi mobile numbers (starts with 05 and followed by 8 digits)
    const phoneRegex = /^05\d{8}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الجوال مطلوب';
      isValid = false;
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'يرجى إدخال رقم صحيح (05xxxxxxxx)';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'الرسالة مطلوبة';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    
    // Prevent non-numeric input for phone
    if (id === 'phone' && !/^\d*$/.test(value)) {
      return;
    }

    setFormData(prev => ({ ...prev, [id]: value }));
    
    // Clear error when user types
    if (errors[id as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [id]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      // رقم الواتساب بصيغة دولية (بدون أصفار في البداية وإضافة مفتاح الدولة 966)
      const targetNumber = "966506614040";
      
      // تجهيز نص الرسالة
      const text = `*السلام عليكم، لدي استفسار بخصوص:* ${formData.subject}
      
*الاسم:* ${formData.name}
*رقم الجوال:* ${formData.phone}

*الرسالة:*
${formData.message}`;

      // إنشاء رابط الواتساب
      const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(text)}`;
      
      // فتح الرابط في نافذة جديدة
      window.open(whatsappUrl, '_blank');
      
      // إظهار رسالة نجاح وتفريغ النموذج
      setIsSuccess(true);
      setFormData({
        name: '',
        phone: '',
        subject: 'طلب عرض سعر',
        message: ''
      });
      
      // إخفاء رسالة النجاح بعد فترة قصيرة
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading subtitle="اتصل بنا" title="نحن هنا لخدمتك" center />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* Contact Info */}
          <div className="bg-primary text-white rounded-2xl p-8 md:p-12 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-bl-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-tr-full -ml-16 -mb-16"></div>
            
            <h3 className="text-2xl font-bold mb-6 font-heading relative z-10">معلومات التواصل</h3>
            <p className="text-gray-200 mb-10 leading-relaxed relative z-10">
              يسعدنا تلقي استفساراتكم ومقترحاتكم. لا تترددوا في التواصل معنا لطلب عرض سعر أو استشارة هندسية مجانية.
            </p>

            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <span className="block text-gray-300 text-sm mb-1">اتصل بنا</span>
                  <a href="tel:0506614040" className="text-xl font-bold hover:text-secondary transition-colors dir-ltr block text-right">0506614040</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <span className="block text-gray-300 text-sm mb-1">البريد الإلكتروني</span>
                  <a href="mailto:info@alifayez.com" className="text-lg font-medium hover:text-secondary transition-colors">info@alifayez.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <span className="block text-gray-300 text-sm mb-1">الموقع</span>
                  <p className="text-lg font-medium">جدة، المملكة العربية السعودية</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100 relative min-h-[500px]">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 font-heading">أرسل رسالة عبر واتساب</h3>
            
            <AnimatePresence mode='wait'>
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-12 text-center h-full absolute inset-0 bg-white rounded-2xl z-20"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-2">جاري التحويل...</h4>
                  <p className="text-gray-500 max-w-xs mx-auto">سيتم فتح تطبيق واتساب الآن لإرسال رسالتك.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-primary font-bold hover:text-secondary transition-colors"
                  >
                    إرسال رسالة أخرى
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6" 
                  onSubmit={handleSubmit}
                >
                  {/* Name Input */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500 pl-10 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:ring-2'} focus:border-transparent outline-none transition-all`}
                        placeholder="محمد عبدالله"
                      />
                      {errors.name && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500 pointer-events-none">
                          <AlertCircle className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">رقم الجوال</label>
                    <div className="relative">
                      <input 
                        type="tel" 
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.phone ? 'border-red-500 pl-10 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:ring-2'} focus:border-transparent outline-none transition-all`}
                        placeholder="05xxxxxxxx"
                        maxLength={10}
                      />
                      {errors.phone && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500 pointer-events-none">
                          <AlertCircle className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>

                  {/* Subject Select */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">الموضوع</label>
                    <select 
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-gray-600 bg-white"
                    >
                      <option>طلب عرض سعر</option>
                      <option>أخرى</option>
                    </select>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
                    <div className="relative">
                      <textarea 
                        id="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500 pl-10 focus:ring-red-200' : 'border-gray-300 focus:ring-primary focus:ring-2'} focus:border-transparent outline-none transition-all resize-none`}
                        placeholder="اكتب تفاصيل طلبك هنا..."
                      ></textarea>
                      {errors.message && (
                        <div className="absolute left-3 top-6 text-red-500 pointer-events-none">
                          <AlertCircle className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
                  >
                    <span>إرسال عبر واتساب</span>
                    <MessageCircle className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;