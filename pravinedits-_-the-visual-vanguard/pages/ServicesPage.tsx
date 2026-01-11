
import React from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronRight, Zap, Sparkles, BrainCircuit, Wand2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC<{ context: any }> = ({ context }) => {
  const { services } = context;

  const ServiceIcons: Record<string, any> = {
    Wand2: Wand2,
    BrainCircuit: BrainCircuit,
    Sparkles: Sparkles,
    Zap: Zap
  };

  return (
    <div className="pt-32 pb-24 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6"
          >
            <span>Transparency & Excellence</span>
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">Tiered <span className="text-blue-600">Solutions.</span></h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            From single-asset retouching to full-scale AI motion production. Choose the intensity that matches your ambition.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-40 items-stretch">
          {services.map((service: any, idx: number) => {
            const isFeatured = idx === 2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`relative p-8 rounded-[3rem] border flex flex-col h-full group transition-all duration-500 hover:scale-[1.02] ${isFeatured ? 'bg-slate-900 border-slate-800 text-white shadow-2xl scale-105 z-10' : 'bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/5 text-slate-900 dark:text-white'}`}
              >
                {isFeatured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${isFeatured ? 'bg-blue-600' : 'bg-white dark:bg-white/10 shadow-sm'}`}>
                     {React.createElement(ServiceIcons[service.icon] || Zap, { size: 28, className: isFeatured ? 'text-white' : 'text-blue-600' })}
                  </div>
                  
                  {/* Uniform Title Height */}
                  <h3 className="text-2xl font-black tracking-tighter mb-2 min-h-[4rem] flex items-start leading-tight">
                    {service.name}
                  </h3>
                  
                  <div className="text-3xl font-black text-blue-600 tracking-tighter mb-4">
                    {service.price}
                  </div>
                  
                  {/* Uniform Description Height */}
                  <p className={`text-sm leading-relaxed mb-8 min-h-[4.5rem] line-clamp-3 ${isFeatured ? 'text-slate-400' : 'text-slate-500'}`}>
                    {service.description}
                  </p>
                </div>

                {/* Feature list with minimum height to maintain alignment */}
                <div className="space-y-4 mb-10 flex-1 min-h-[160px]">
                  {service.features.map((feature: string, fIdx: number) => (
                    <div key={fIdx} className="flex items-start space-x-3">
                      <Check size={16} className={`shrink-0 mt-0.5 ${isFeatured ? 'text-blue-400' : 'text-blue-600'}`} />
                      <span className={`text-xs font-bold leading-tight ${isFeatured ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-slate-200 dark:border-white/10">
                  <Link 
                    to="/contact" 
                    state={{ selectedService: service.name }}
                    className={`w-full block py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all text-center shadow-lg ${isFeatured ? 'bg-white text-black hover:bg-blue-500 hover:text-white' : 'bg-slate-900 dark:bg-blue-600 text-white hover:bg-blue-700'}`}
                  >
                    Select Package
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Section */}
        <div className="space-y-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">The Full Scope</h2>
            <p className="text-slate-500 mt-4 font-medium italic">Deep dives into our workflow and deliverables.</p>
          </div>
          {services.map((service: any, index: number) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row gap-20 items-center ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-1 space-y-8">
                <div className="flex items-center space-x-4">
                   <div className="h-px w-12 bg-blue-600"></div>
                   <div className="text-blue-600 font-black text-[10px] uppercase tracking-widest">{service.category} Core</div>
                </div>
                <h2 className="text-5xl md:text-7xl font-black leading-none tracking-tighter">{service.name}</h2>
                <p className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {service.longDescription}
                </p>
                <Link to="/contact" state={{ selectedService: service.name }} className="inline-flex items-center space-x-3 px-10 py-5 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl">
                  <span>Start a Consultation</span>
                  <ChevronRight size={18} />
                </Link>
              </div>
              <div className="flex-1 w-full relative">
                <div className="absolute -inset-10 bg-blue-500/5 blur-3xl rounded-full"></div>
                <img 
                  src={service.imageUrl || `https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop&seed=${service.id}`} 
                  alt={service.name} 
                  className="rounded-[4rem] shadow-2xl w-full h-auto grayscale-[0.2] hover:grayscale-0 transition-all duration-700 relative z-10 border border-white/5"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
