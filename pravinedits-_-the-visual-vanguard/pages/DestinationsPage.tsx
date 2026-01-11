
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DestinationsPage: React.FC<{ context: any }> = ({ context }) => {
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
          <h1 className="text-5xl md:text-7xl font-black mb-6">Our Destinations</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            A deep dive into our diverse portfolio of high-impact visual projects.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat: any) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 rounded-full font-bold transition-all ${
                filter === cat 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
                : 'bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPortfolio.map((item: any) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white dark:bg-slate-950 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="text-sm font-bold text-slate-400 mb-2">{item.date}</div>
                  <h3 className="text-2xl font-black mb-4 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm leading-relaxed line-clamp-3">
                    {item.longDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tools.map((tool: string) => (
                      <span key={tool} className="text-[10px] font-bold uppercase tracking-widest bg-slate-50 dark:bg-slate-900 px-3 py-1 rounded-md text-slate-400">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default DestinationsPage;
