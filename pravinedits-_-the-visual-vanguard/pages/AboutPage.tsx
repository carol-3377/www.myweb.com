
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Users, TrendingUp, Sparkles, Cpu, Layers, Instagram, Linkedin, Youtube } from 'lucide-react';

const AboutPage: React.FC<{ context: any }> = ({ context }) => {
  const { team } = context;

  return (
    <div className="pt-32 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-8">
              <Sparkles size={12} />
              <span>Defining the Next Vanguard</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tighter">
              Where <span className="text-blue-600 italic">Soul</span> <br />Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400">Silicon.</span>
            </h1>
            <p className="text-xl text-slate-500 dark:text-slate-400 mb-10 leading-relaxed font-medium">
              pravinedits isn't just an agency; it's a creative laboratory. We started with a simple obsession: how to preserve the nuance of professional photography while harnessing the exponential power of generative AI.
            </p>
            <div className="grid grid-cols-2 gap-12">
              {[
                { label: 'Founded', value: '2018' },
                { label: 'Assets Created', value: '1.2M+' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">{stat.value}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-500/10 blur-2xl rounded-full"></div>
            <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" alt="Creative Lab" className="relative rounded-[3rem] shadow-2xl border border-white/10 grayscale-[0.5] hover:grayscale-0 transition-all duration-700" />
            <div className="absolute -bottom-10 -right-10 bg-black p-8 rounded-[2rem] border border-white/5 shadow-2xl hidden xl:block">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Cpu className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-500 uppercase">Processing Node</div>
                  <div className="text-lg font-black text-white tracking-tight">V8 Neural Core</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Brand DNA */}
        <div className="mb-32">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black mb-4 tracking-tight">Our Brand DNA</h2>
            <p className="text-slate-500 font-medium">The three pillars that hold up every frame we produce.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Extreme Speed', desc: 'Why wait weeks? We deliver cinematic quality in days using custom-trained neural workflows.', icon: <Zap /> },
              { title: 'Human Nuance', desc: 'AI is our tool, not our master. Every pixel is verified by world-class creative directors.', icon: <Layers /> },
              { title: 'Future Proof', desc: 'We integrate with the latest LLMs and diffusion models before they hit the mainstream.', icon: <Target /> },
            ].map((pillar, i) => (
              <div key={i} className="bg-slate-50 dark:bg-white/5 p-12 rounded-[2.5rem] border border-slate-100 dark:border-white/5 group hover:bg-blue-600 transition-colors duration-500">
                <div className="w-16 h-16 bg-white dark:bg-white/10 rounded-2xl flex items-center justify-center mb-8 text-blue-600 group-hover:text-white group-hover:bg-white/20 transition-all">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 group-hover:text-white transition-colors">{pillar.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 group-hover:text-blue-50 leading-relaxed font-medium transition-colors">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">The Visionaries</h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium italic">"Great AI requires even greater humans."</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
          {team.map((member: any) => (
            <motion.div key={member.id} whileHover={{ y: -10 }} className="text-center">
              <div className="relative mb-8 group">
                <div className="absolute inset-0 bg-blue-600 rounded-[3rem] rotate-3 transition-transform group-hover:rotate-6 opacity-20"></div>
                <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                  <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  
                  {/* Team Social Overlay */}
                  {member.socials && (
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      {member.socials.instagram && (
                        <a href={member.socials.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                          <Instagram size={18} />
                        </a>
                      )}
                      {member.socials.linkedin && (
                        <a href={member.socials.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                          <Linkedin size={18} />
                        </a>
                      )}
                      {member.socials.youtube && (
                        <a href={member.socials.youtube} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                          <Youtube size={18} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <h4 className="text-3xl font-black mb-2 tracking-tight">{member.name}</h4>
              <p className="text-blue-500 font-black text-xs uppercase tracking-[0.3em] mb-6">{member.role}</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm italic font-medium max-w-xs mx-auto">"{member.bio}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
