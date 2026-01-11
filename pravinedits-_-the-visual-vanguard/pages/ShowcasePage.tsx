
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Zap } from 'lucide-react';

const ShowcasePage: React.FC<{ context: any }> = ({ context }) => {
  const { portfolio } = context;
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(portfolio.map((p: any) => p.category)))];

  const filteredPortfolio = filter === 'All' 
    ? portfolio 
    : portfolio.filter((p: any) => p.category === filter);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <span>Our Proudest Moments</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">The <span className="text-indigo-600">Showcase.</span></h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            Bridging the gap between pixels and emotions. Explore our curated selection of high-impact visual projects.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${
                filter === cat 
                ? 'bg-white text-black shadow-2xl' 
                : 'bg-slate-900/50 hover:bg-slate-800 text-slate-500 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence>
            {filteredPortfolio.map((item: any) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-900 border border-white/5 shadow-2xl">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-10 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-2">
                      <Zap size={12} fill="currentColor" />
                      <span>{item.category}</span>
                    </div>
                    <h3 className="text-3xl font-black mb-4 tracking-tighter text-white">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      {item.description}
                    </p>
                    <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                      <button className="flex items-center space-x-2 bg-white text-black px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest">
                        <span>View Project</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <div className="mt-32 text-center p-20 bg-indigo-600 rounded-[4rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8">
             <Zap className="text-white opacity-10" size={160} />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Your project could <br />be the next masterpiece.</h2>
            <button className="px-12 py-5 bg-black text-white rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-2xl">
              START YOUR PROJECT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowcasePage;
