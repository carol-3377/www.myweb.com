
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Minus, Plus, Instagram, Youtube, Linkedin, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const FAQ_ITEMS = [
  { question: "What is your typical turnaround time?", answer: "For photo retouching, we deliver within 24-48 hours. AI video projects typically range from 3-7 business days depending on complexity." },
  { question: "Do you offer bulk discounts for agencies?", answer: "Yes! We partner with several creative agencies and offer tiered pricing for monthly volumes exceeding 500 assets." },
  { question: "Can you match my brand's specific visual style?", answer: "Absolutely. We can train custom LoRA models or use style-reference workflows to ensure 100% brand consistency across all generations." },
  { question: "What file formats do you provide?", answer: "Photos are delivered as high-res TIFF/JPEG/PSD. Videos are provided in 4K MP4 or ProRes formats for professional editing." }
];

const ContactPage: React.FC<{ context: any }> = ({ context }) => {
  const { setMessages, services, settings } = context;
  const location = useLocation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    service: 'Photo Retouching'
  });

  useEffect(() => {
    if (location.state) {
      const { selectedService } = location.state as any;
      setFormData(prev => ({
        ...prev,
        service: selectedService || prev.service
      }));
    }
  }, [location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMessage = {
      ...formData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setMessages((prev: any) => [...prev, newMessage]);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '', service: 'Photo Retouching' });
    }, 5000);
  };

  const agencySocials = [
    { icon: <Instagram size={18} />, path: settings.socialLinks.instagram },
    { icon: <Youtube size={18} />, path: settings.socialLinks.youtube },
    { icon: <Music2 size={18} />, path: settings.socialLinks.tiktok },
    { icon: <Linkedin size={18} />, path: settings.socialLinks.linkedin },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Info Side */}
          <div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tighter">Let's <span className="text-blue-600">Collaborate.</span></h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 mb-12 max-w-lg leading-relaxed font-medium">
              Ready to automate your creative friction? Reach out for a bespoke consultation or a direct project quote.
            </p>

            <div className="space-y-8 mb-12">
              {[
                { label: 'Direct Communication', value: 'hello@pravinedits.com', icon: <Mail className="text-blue-600" /> },
                { label: 'Agency Hotline', value: '+254 725 414 687', icon: <Phone className="text-blue-600" /> },
                { label: 'Creative Studio', value: 'Nairobi, Kenya', icon: <MapPin className="text-blue-600" /> },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-600/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
                    <div className="text-xl font-black tracking-tight">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-12">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Follow the Vanguard</div>
              <div className="flex items-center space-x-4">
                {agencySocials.map((social, idx) => (
                  social.path && (
                    <a 
                      key={idx} 
                      href={social.path} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="w-12 h-12 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center hover:theme-bg-primary hover:text-white transition-all duration-300 shadow-sm"
                    >
                      {social.icon}
                    </a>
                  )
                ))}
              </div>
            </div>

            <div className="relative aspect-[16/9] rounded-[2.5rem] bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 overflow-hidden shadow-2xl">
               <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" alt="Office" className="w-full h-full object-cover opacity-50 grayscale" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
               <div className="absolute bottom-8 left-8">
                  <div className="text-xs font-black text-blue-400 uppercase tracking-widest mb-1">Status</div>
                  <div className="text-white font-black text-lg flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Operating Globally</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-blue-50 dark:bg-blue-600/5 border border-blue-100 dark:border-blue-500/20 p-16 rounded-[4rem] text-center h-full flex flex-col items-center justify-center shadow-2xl"
                >
                  <div className="w-24 h-24 bg-blue-100 dark:bg-blue-600 rounded-full flex items-center justify-center mb-10 shadow-xl">
                    <CheckCircle2 size={48} className="text-blue-600 dark:text-white" />
                  </div>
                  <h3 className="text-4xl font-black mb-4 tracking-tighter">Transmission Successful.</h3>
                  <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto font-medium">
                    A creative lead will contact you within one business day to discuss your vision.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit}
                  className="bg-white dark:bg-white/5 p-12 rounded-[4rem] border border-slate-100 dark:border-white/10 shadow-2xl"
                >
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Name</label>
                        <input required className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-5 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 font-bold" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Email</label>
                        <input required type="email" className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-5 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 font-bold" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Subject</label>
                        <input required className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-5 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 font-bold" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Service Interest</label>
                        <select className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-2xl py-5 px-6 outline-none focus:ring-4 focus:ring-blue-500/10 font-bold appearance-none" value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})}>
                          {services.map((s: any) => (
                            <option key={s.id} value={s.name}>{s.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Project Message</label>
                      <textarea required rows={6} className="w-full bg-slate-50 dark:bg-white/5 border-none rounded-[2rem] py-6 px-8 outline-none focus:ring-4 focus:ring-blue-500/10 font-bold resize-none" placeholder="Briefly describe your creative goals..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                    </div>
                    <button type="submit" className="w-full py-6 bg-blue-600 hover:bg-blue-500 text-white rounded-3xl font-black text-lg transition-all shadow-2xl shadow-blue-500/30 flex items-center justify-center space-x-3">
                      <Send size={24} />
                      <span>INITIALIZE PROJECT</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
           <div className="text-center mb-16">
             <h2 className="text-4xl font-black mb-4 tracking-tighter">Common Inquiries</h2>
             <p className="text-slate-500 font-medium">Everything you need to know about our workflow.</p>
           </div>
           <div className="space-y-4">
              {FAQ_ITEMS.map((item, i) => (
                <div key={i} className="bg-white dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 overflow-hidden">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full p-8 flex items-center justify-between text-left group"
                  >
                    <span className="text-lg font-black tracking-tight group-hover:text-blue-500 transition-colors">{item.question}</span>
                    {openFaq === i ? <Minus size={20} className="text-blue-500" /> : <Plus size={20} className="text-slate-400" />}
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <div className="px-8 pb-8 text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
