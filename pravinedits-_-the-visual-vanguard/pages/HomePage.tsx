
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Wand2, 
  BrainCircuit, 
  Play, 
  ChevronRight,
  Zap,
  Globe,
  Star,
  Sparkles,
  MessageCircle,
  ArrowDown,
  Layers,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  Music2,
  ExternalLink
} from 'lucide-react';
import ComparisonSlider from '../components/ComparisonSlider';

const HomePage: React.FC<{ context: any }> = ({ context }) => {
  const { services, settings } = context;

  const ServiceIcons: Record<string, any> = {
    Wand2: Wand2,
    BrainCircuit: BrainCircuit,
    Sparkles: Sparkles,
    Zap: Zap
  };

  const techStack = [
    "Gemini 3 Pro", "Veo 3.1", "Imagen 4.0", "Neural Fusion", "TensorFlow", "Generative Motion", "High-Fi Retouching"
  ];

  const socialPlatforms = [
    { name: 'Instagram', icon: <Instagram size={32} />, link: settings.socialLinks.instagram, color: 'from-purple-600 to-pink-500', handle: '@pravinedits' },
    { name: 'YouTube', icon: <Youtube size={32} />, link: settings.socialLinks.youtube, color: 'from-red-600 to-red-500', handle: 'Pravine Edits' },
    { name: 'TikTok', icon: <Music2 size={32} />, link: settings.socialLinks.tiktok, color: 'from-slate-900 to-slate-800', handle: '@pravinedits' },
    { name: 'LinkedIn', icon: <Linkedin size={32} />, link: settings.socialLinks.linkedin, color: 'from-blue-700 to-blue-600', handle: 'Pravine Edits Agency' },
  ];

  const WHATSAPP_URL = "https://wa.me/254725414687?text=Hello%20Pravine%20Edits%2C%20I'm%20interested%20in%20your%20professional%20visual%20services!";

  return (
    <div className="bg-black text-white selection:bg-blue-600 selection:text-white">
      {/* Floating WhatsApp Action */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-10 left-10 z-[100] group flex items-center bg-[#25D366] text-white p-4 rounded-3xl shadow-2xl transition-all hover:bg-[#20ba5a]"
      >
        <MessageCircle size={28} fill="currentColor" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[200px] group-hover:ml-3 transition-all duration-500 font-black text-xs uppercase tracking-widest whitespace-nowrap">
          Instant Inquiry
        </span>
      </motion.a>

      {/* Hero: The Immersive Vanguard */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] neural-grid opacity-20"></div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-blue-600/10 rounded-full blur-[200px]"
          />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-10 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">Available Globally for Q1 2024</span>
              </div>
              
              <h1 className="text-7xl md:text-[11rem] font-black mb-10 leading-[0.85] tracking-tighter">
                Visual <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-600 animate-gradient-x font-heading">Vanguard.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-16 font-medium leading-relaxed font-sans">
                Defining the intersection of <span className="text-white">human artistry</span> and <span className="text-blue-500">machine intelligence</span>. Professional AI Photo & Video Production for the elite creative class.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <Link to="/contact" className="group relative px-14 py-7 bg-blue-600 text-white rounded-[2.5rem] font-black text-xl transition-all shadow-2xl hover:bg-blue-500 shadow-blue-600/30 overflow-hidden font-heading">
                  <span className="relative z-10 uppercase tracking-tighter">Start Project</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </Link>
                <Link to="/lab" className="flex items-center space-x-4 px-14 py-7 bg-white/5 border border-white/10 hover:bg-white/10 rounded-[2.5rem] font-black text-xl backdrop-blur-xl transition-all group font-heading">
                  <Sparkles size={24} className="text-blue-400 group-hover:rotate-12 transition-transform" />
                  <span className="uppercase tracking-tighter">Enter the Lab</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-3 opacity-30"
        >
          <span className="text-[8px] font-black uppercase tracking-[0.5em]">Scroll to Explore</span>
          <ArrowDown size={20} />
        </motion.div>
      </section>

      {/* Marquee: The Intelligence Stack */}
      <div className="border-y border-white/5 py-10 overflow-hidden bg-black relative">
        <div className="flex whitespace-nowrap animate-marquee">
          {techStack.concat(techStack).map((tech, i) => (
            <div key={i} className="flex items-center mx-16">
              <Star size={12} className="text-blue-600 mr-4" />
              <span className="text-sm font-black uppercase tracking-[0.4em] text-slate-500">{tech}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feature: Algorithmic Perfection */}
      <section className="py-40 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-blue-500 font-black text-xs uppercase tracking-[0.3em] mb-6 flex items-center space-x-3">
                <div className="w-10 h-px bg-blue-500"></div>
                <span>The Precision Engine</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-black mb-10 leading-none tracking-tighter font-heading">Pixel <br />Pure <span className="italic">Synthesis.</span></h2>
              <p className="text-xl text-slate-400 mb-14 leading-relaxed font-medium font-sans">
                We've decoded high-end retouching. Our proprietary neural workflows deliver magazine-grade results at 10x the standard speed.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { label: "Neural Skin Fusion", value: "99.2%" },
                  { label: "Rendering Speed", value: "0.2s" },
                ].map((stat, i) => (
                  <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors">
                    <div className="text-4xl font-black text-white mb-2 tracking-tighter font-heading">{stat.value}</div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-10 bg-blue-600/10 blur-[120px] rounded-full group-hover:bg-blue-600/20 transition-all duration-1000"></div>
              <ComparisonSlider 
                before="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2000&auto=format&fit=crop"
                after="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2000&auto=format&fit=crop&sat=-100&contrast=110"
                labelBefore="RAW INPUT"
                labelAfter="NEURAL GRADE"
              />
              <div className="absolute -bottom-12 -right-12 bg-[#0a0a0a] border border-white/10 p-10 rounded-[3rem] shadow-2xl z-40 hidden xl:block backdrop-blur-xl">
                 <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                      <Zap size={32} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Efficiency Delta</div>
                      <div className="text-3xl font-black text-white tracking-tighter font-heading">+850%</div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services: The Collection */}
      <section className="py-40 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-none font-heading">Modular <br /><span className="text-blue-600 italic font-heading">Gen-AI</span> Services.</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-xl font-medium font-sans">
              We provide the tools. You provide the vision. The results are undeniable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.slice(0, 4).map((service: any, idx: number) => {
              const Icon = ServiceIcons[service.icon] || Zap;
              return (
                <motion.div
                  key={service.id}
                  whileHover={{ y: -10 }}
                  className="relative group p-1.5 rounded-[3.5rem] bg-white/5 border border-white/10 hover:border-blue-600/50 transition-all duration-500"
                >
                  <div className="bg-black p-16 rounded-[3.2rem] h-full flex flex-col">
                    <div className="w-20 h-20 bg-blue-600/10 border border-blue-600/20 rounded-3xl flex items-center justify-center mb-12 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                      <Icon size={36} />
                    </div>
                    <h3 className="text-4xl font-black mb-8 tracking-tighter font-heading">{service.name}</h3>
                    <ul className="space-y-6 mb-16 flex-1">
                      {service.features.map((feature: string, fIdx: number) => (
                        <li key={fIdx} className="flex items-center space-x-4 text-slate-400 group-hover:text-slate-200 transition-colors">
                          <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                          <span className="text-base font-bold font-sans">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/services" className="inline-flex items-center space-x-4 text-blue-500 font-black uppercase tracking-widest text-sm group-hover:translate-x-4 transition-transform font-heading">
                      <span>Service Specs</span>
                      <ChevronRight size={20} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Social Nexus: Brand Hub */}
      <section className="py-40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-24 gap-12">
             <div className="max-w-2xl">
                <div className="text-blue-500 font-black text-xs uppercase tracking-[0.4em] mb-6">Omnichannel Reach</div>
                <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none font-heading">The <span className="italic">Social</span> <br />Nexus.</h2>
             </div>
             <p className="text-xl text-slate-500 font-medium max-w-sm font-sans">Connect with our creative pulse across all major digital frontiers. Updates daily.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {socialPlatforms.map((platform, i) => (
              <motion.a
                key={platform.name}
                href={platform.link || '#'}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -15, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group block"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500`}></div>
                <div className="relative bg-white/5 border border-white/10 rounded-[3rem] p-10 backdrop-blur-xl h-full flex flex-col items-center text-center group-hover:border-white/20 transition-all">
                  <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-8 text-white group-hover:bg-white group-hover:text-black transition-all duration-500 shadow-lg">
                    {platform.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-2 tracking-tighter font-heading">{platform.name}</h3>
                  <p className="text-slate-500 font-bold text-sm mb-10 font-sans">{platform.handle}</p>
                  <div className="mt-auto flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-blue-500">
                    <span>Follow Protocol</span>
                    <ExternalLink size={12} />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Closing: The Call to the Future */}
      <section className="py-60 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600 opacity-[0.03]"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-[10rem] font-black mb-16 leading-[0.85] tracking-tighter font-heading">
              The Future <br />is <span className="italic text-blue-600 font-heading">Synthesized.</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link to="/contact" className="px-16 py-8 bg-blue-600 hover:bg-blue-500 text-white rounded-[2.5rem] font-black text-2xl transition-all shadow-3xl shadow-blue-600/40 font-heading">
                HIRE THE AGENCY
              </Link>
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-4 px-16 py-8 bg-white/5 border border-white/10 hover:bg-white/10 rounded-[2.5rem] font-black text-2xl backdrop-blur-xl transition-all font-heading"
              >
                <MessageCircle size={32} fill="currentColor" className="text-[#25D366]" />
                <span className="uppercase tracking-tighter">WHATSAPP CHAT</span>
              </a>
            </div>
            <p className="mt-20 text-[10px] font-black uppercase tracking-[1em] text-slate-700">PRAVINEDITS © 2024 • THE VISUAL VANGUARD</p>
          </motion.div>
        </div>
      </section>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 15s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
