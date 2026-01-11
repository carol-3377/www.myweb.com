
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Instagram, Linkedin, Share2 } from 'lucide-react';

const BlogPage: React.FC<{ context: any }> = ({ context }) => {
  const { posts } = context;

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-black mb-6">Insights & Ideas</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Stay ahead of the curve with our thoughts on AI, creativity, and the digital future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {posts.map((post: any) => (
            <article key={post.id} className="group cursor-pointer">
              <div className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden mb-8 shadow-xl">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-indigo-600 text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                    {post.category}
                  </span>
                </div>
                
                {/* Share Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                  <div className="bg-white p-3 rounded-xl hover:scale-110 transition-transform">
                    <Instagram size={20} className="text-black" />
                  </div>
                  <div className="bg-white p-3 rounded-xl hover:scale-110 transition-transform">
                    <Linkedin size={20} className="text-black" />
                  </div>
                  <div className="bg-white p-3 rounded-xl hover:scale-110 transition-transform">
                    <Share2 size={20} className="text-black" />
                  </div>
                </div>
              </div>
              <div className="px-4">
                <div className="flex items-center space-x-6 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User size={14} />
                    <span>{post.author}</span>
                  </div>
                </div>
                <h2 className="text-3xl font-black mb-4 group-hover:text-indigo-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <button className="flex items-center space-x-3 text-indigo-600 font-black uppercase tracking-widest text-sm group-hover:translate-x-3 transition-transform">
                  <span>Read Article</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
