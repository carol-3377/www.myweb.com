
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Instagram, Youtube, Linkedin, Facebook, Mail, Phone, 
  MapPin, Send, CheckCircle, Music2 
} from 'lucide-react';
import { SiteSettings, Service } from '../types';

interface FooterProps {
  settings: SiteSettings;
  services: Service[];
}

const Footer: React.FC<FooterProps> = ({ settings, services }) => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  const socialPlatforms = [
    { icon: <Instagram size={18} />, link: settings.socialLinks.instagram, key: 'instagram' },
    { icon: <Youtube size={18} />, link: settings.socialLinks.youtube, key: 'youtube' },
    { icon: <Music2 size={18} />, link: settings.socialLinks.tiktok, key: 'tiktok' },
    { icon: <Linkedin size={18} />, link: settings.socialLinks.linkedin, key: 'linkedin' },
    { icon: <Facebook size={18} />, link: settings.socialLinks.facebook, key: 'facebook' },
  ];

  return (
    <footer className="bg-slate-50 dark:bg-[#0a0a0a] border-t border-slate-200 dark:border-white/5 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Summary */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-black tracking-tighter theme-text-primary italic block">
              {settings.siteName.toUpperCase()}
            </Link>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
              {settings.footerText}
            </p>
            <div className="flex flex-wrap gap-4">
              {socialPlatforms.map((social) => (
                social.link ? (
                  <a 
                    key={social.key} 
                    href={social.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-3 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-2xl shadow-sm hover:scale-110 hover:theme-text-primary text-slate-700 dark:text-white transition-all duration-300 flex items-center justify-center"
                    title={`Follow us on ${social.key.charAt(0).toUpperCase() + social.key.slice(1)}`}
                  >
                    {social.icon}
                  </a>
                ) : null
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-slate-400">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><Link to="/" className="text-slate-500 hover:text-blue-500 transition-colors font-sans">Studio Home</Link></li>
              <li><Link to="/about" className="text-slate-500 hover:text-blue-500 transition-colors font-sans">Agency Story</Link></li>
              <li><Link to="/showcase" className="text-slate-500 hover:text-blue-500 transition-colors font-sans">Portfolio</Link></li>
              <li><Link to="/lab" className="text-blue-400 hover:text-blue-500 transition-colors italic font-sans">AI Lab (Alpha)</Link></li>
              <li><Link to="/blog" className="text-slate-500 hover:text-blue-500 transition-colors font-sans">Insights</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-slate-400">The Visual Vanguard</h4>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 font-medium font-sans">Get monthly updates on the latest generative video tools and creative breakthroughs.</p>
            <form onSubmit={handleSubscribe} className="relative max-w-md">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-5 px-6 outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button 
                type="submit" 
                className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 text-white px-6 rounded-xl transition-all flex items-center justify-center"
              >
                {subscribed ? <CheckCircle size={20} /> : <Send size={20} />}
              </button>
            </form>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-500">
               <div className="flex items-center space-x-2">
                 <Mail size={16} className="text-blue-500" />
                 <span className="font-sans">hello@pravinedits.com</span>
               </div>
               <div className="flex items-center space-x-2">
                 <MapPin size={16} className="text-blue-500" />
                 <span className="font-sans">Nairobi, Kenya</span>
               </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 space-y-4 md:space-y-0">
          <p>© {currentYear} {settings.siteName.toUpperCase()}. Defined by AI.</p>
          <div className="flex space-x-8">
            <Link to="/privacy" className="hover:text-blue-500 transition-colors font-sans">Privacy</Link>
            <Link to="/privacy" className="hover:text-blue-500 transition-colors font-sans">Terms</Link>
            <Link to="/admin" className="text-blue-500 font-sans">Staff Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
