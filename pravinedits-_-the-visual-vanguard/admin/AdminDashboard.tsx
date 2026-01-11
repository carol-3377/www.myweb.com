
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, FileText, Settings, Search, Plus, Trash2, Pencil, 
  Menu, X, Sun, Moon, Home, LogOut, Save, MessageSquare, 
  Briefcase, Wand2, Layers, Upload, Loader2, HardDrive, UploadCloud,
  ChevronDown, Star, CreditCard, Sparkles, Check, Image as ImageIcon,
  Globe, Mail, Share2, Instagram, Youtube, Linkedin, Facebook, Activity,
  Music2, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BlogPost, SiteSettings, ContactMessage, PortfolioItem, Service, MediaFile } from '../types';
import MediaHub from './MediaHub';

const AdminDashboard: React.FC<{ context: any }> = ({ context }) => {
  const { 
    posts: initialPosts, 
    setPosts: setGlobalPosts, 
    portfolio: initialPortfolio,
    setPortfolio: setGlobalPortfolio,
    services: initialServices,
    setServices: setGlobalServices,
    settings,
    setSettings,
    messages,
    setMessages,
    media,
    setMedia,
    isDarkMode, 
    toggleTheme,
    logoutAdmin 
  } = context;

  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const serviceImageInputRef = useRef<HTMLInputElement>(null);
  const postImageInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(initialPortfolio);
  const [services, setServices] = useState<Service[]>(initialServices);
  
  useEffect(() => setPosts(initialPosts), [initialPosts]);
  useEffect(() => setPortfolio(initialPortfolio), [initialPortfolio]);
  useEffect(() => setServices(initialServices), [initialServices]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isPortfolioEditorOpen, setIsPortfolioEditorOpen] = useState(false);
  const [isServiceEditorOpen, setIsServiceEditorOpen] = useState(false);
  
  const [currentPost, setCurrentPost] = useState<Partial<BlogPost> | null>(null);
  const [currentPortfolioItem, setCurrentPortfolioItem] = useState<Partial<PortfolioItem> | null>(null);
  const [currentService, setCurrentService] = useState<Partial<Service> | null>(null);

  const [localSettings, setLocalSettings] = useState<SiteSettings>(settings);
  useEffect(() => setLocalSettings(settings), [settings]);
  const [isSavingSettings, setIsSavingSettings] = useState(false);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            post.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || post.category === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [posts, searchTerm, statusFilter]);

  const filteredPortfolio = useMemo(() => {
    return portfolio.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = statusFilter === 'All' || item.category === statusFilter;
      return matchesSearch && matchesCategory;
    });
  }, [portfolio, searchTerm, statusFilter]);

  const optimizeImage = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleQuickUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: string) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        let url = '';
        if (file.type.startsWith('image')) {
          url = await optimizeImage(file);
        } else {
          url = URL.createObjectURL(file);
        }
        
        const newMedia: MediaFile = {
          id: Date.now().toString(),
          name: file.name,
          type: file.type.startsWith('video') ? 'video' : 'image',
          size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
          url,
          uploadDate: new Date().toISOString().split('T')[0],
          isAIProcessed: false,
          status: 'Complete',
          progress: 100,
          tags: [target]
        };
        setMedia((prev: MediaFile[]) => [newMedia, ...prev]);

        if (target === 'portfolio') setCurrentPortfolioItem(prev => ({ ...prev, imageUrl: url }));
        if (target === 'service') setCurrentService(prev => ({ ...prev, imageUrl: url }));
        if (target === 'post') setCurrentPost(prev => ({ ...prev, imageUrl: url }));
      } catch (err) {
        console.error("Upload failed:", err);
        alert("Optimization failed. Try a smaller file.");
      }
    }
  };

  const openEditor = (post?: BlogPost) => {
    setCurrentPost(post || {
      id: Date.now().toString(),
      title: '',
      author: 'Pravine K.',
      date: new Date().toISOString().split('T')[0],
      category: 'Industry',
      excerpt: '',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop',
      tags: []
    });
    setIsEditorOpen(true);
  };

  const savePost = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = posts.some(p => p.id === currentPost?.id) 
      ? posts.map(p => p.id === currentPost?.id ? (currentPost as BlogPost) : p)
      : [currentPost as BlogPost, ...posts];
    setGlobalPosts(updated);
    setIsEditorOpen(false);
  };

  const deletePost = (id: string) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      const updated = posts.filter(p => p.id !== id);
      setGlobalPosts(updated);
    }
  };

  const openPortfolioEditor = (item?: PortfolioItem) => {
    setCurrentPortfolioItem(item || {
      id: Date.now().toString(),
      title: '',
      description: '',
      longDescription: '',
      imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2076&auto=format&fit=crop',
      category: 'Creative',
      tools: ['AI Forge', 'Neural Filters'],
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    });
    setIsPortfolioEditorOpen(true);
  };

  const savePortfolioItem = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = portfolio.some(p => p.id === currentPortfolioItem?.id)
      ? portfolio.map(p => p.id === currentPortfolioItem?.id ? (currentPortfolioItem as PortfolioItem) : p)
      : [currentPortfolioItem as PortfolioItem, ...portfolio];
    setGlobalPortfolio(updated);
    setIsPortfolioEditorOpen(false);
  };

  const openServiceEditor = (service?: Service) => {
    setCurrentService(service || {
      id: Date.now().toString(),
      name: '',
      description: '',
      longDescription: '',
      icon: 'Zap',
      price: '$99',
      features: ['Feature 1', 'Feature 2'],
      category: 'Photo',
      order: services.length + 1,
      imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop'
    });
    setIsServiceEditorOpen(true);
  };

  const saveService = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = services.some(s => s.id === currentService?.id)
      ? services.map(s => s.id === currentService?.id ? (currentService as Service) : s)
      : [...services, currentService as Service];
    setGlobalServices(updated);
    setIsServiceEditorOpen(false);
  };

  const saveSettings = () => {
    setIsSavingSettings(true);
    setTimeout(() => {
      setSettings(localSettings);
      setIsSavingSettings(false);
    }, 800);
  };

  const archiveMessage = (id: string) => {
    const updated = messages.filter((m: any) => m.id !== id);
    setMessages(updated);
  };

  return (
    <div className={`flex h-screen ${isDarkMode ? 'dark bg-[#0a0a0a]' : 'bg-[#F9FAFB]'} text-slate-900 dark:text-slate-100 font-sans`}>
      <aside className={`${isSidebarOpen ? 'w-72' : 'w-24'} bg-[#1F2937] dark:bg-slate-900 transition-all duration-300 flex flex-col z-[100] border-r border-white/5`}>
        <div className="p-8 flex items-center justify-between overflow-hidden">
          {isSidebarOpen && <span className="text-2xl font-black tracking-tighter text-white uppercase italic">PRAVINEDITS</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400 hover:text-white transition-colors">
            {isSidebarOpen ? <X size={20} /> : <Menu size={24} />}
          </button>
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-2 overflow-y-auto scrollbar-hide">
          {[
            { id: 'Dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
            { id: 'Media', icon: <UploadCloud size={20} />, label: 'Media Hub' },
            { id: 'Portfolio', icon: <Briefcase size={20} />, label: 'Portfolio Hub' },
            { id: 'Services', icon: <CreditCard size={20} />, label: 'Pricing Hub' },
            { id: 'Posts', icon: <FileText size={20} />, label: 'Article Hub' },
            { id: 'Messages', icon: <MessageSquare size={20} />, label: 'Inquiries' },
            { id: 'Settings', icon: <Settings size={20} />, label: 'Site Config' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSelectedIds(new Set()); setSearchTerm(''); }}
              className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all ${
                activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="shrink-0">{item.icon}</div>
              {isSidebarOpen && <span className="font-bold">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button onClick={() => navigate('/')} className="w-full flex items-center space-x-4 px-5 py-4 text-slate-400 hover:text-blue-400 transition-colors">
            <Home size={20} />
            {isSidebarOpen && <span className="font-bold">Public Site</span>}
          </button>
          <button onClick={() => { logoutAdmin(); navigate('/'); }} className="w-full flex items-center space-x-4 px-5 py-4 text-rose-500 hover:bg-rose-500/10 rounded-2xl transition-all">
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-bold">Logout</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-white/5 px-10 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-6">
            <h2 className="text-2xl font-black tracking-tight">{activeTab}</h2>
          </div>
          <div className="flex items-center space-x-6">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5">
              {isDarkMode ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="text-slate-400" />}
            </button>
            <div className="flex items-center space-x-3">
              <img src="https://picsum.photos/seed/pravine/100" className="w-12 h-12 rounded-2xl border-2 border-blue-500" alt="Admin" />
            </div>
          </div>
        </header>

        <main className={`flex-1 overflow-y-auto p-10 bg-slate-50/50 dark:bg-black/50 custom-scrollbar`}>
          <AnimatePresence mode="wait">
            {activeTab === 'Dashboard' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {[
                    { label: 'Showcase Assets', value: portfolio.length, icon: <Briefcase />, color: 'blue' },
                    { label: 'Active Inquiries', value: messages.length, icon: <MessageSquare />, color: 'green' },
                    { label: 'Pricing Tiers', value: services.length, icon: <CreditCard />, color: 'indigo' },
                    { label: 'Media Library', value: media.length, icon: <HardDrive />, color: 'orange' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-sm">
                      <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-blue-500/10 text-blue-500`}>
                        {stat.icon}
                      </div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{stat.label}</div>
                      <div className="text-3xl font-black tracking-tight">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl flex flex-col justify-center">
                    <div className="relative z-10 max-w-2xl">
                      <h3 className="text-4xl font-black mb-4 tracking-tighter">System Pulse.</h3>
                      <p className="text-blue-100 text-lg mb-8 font-medium">Your creative environment is healthy and synchronized.</p>
                      <button onClick={() => setActiveTab('Media')} className="bg-white text-blue-600 px-8 py-3 rounded-xl font-black hover:scale-105 transition-transform shadow-xl">
                        Explore Media
                      </button>
                    </div>
                    <Star className="absolute bottom-[-20px] right-[-20px] text-white opacity-10" size={180} />
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-white/5 p-10">
                    <div className="flex items-center space-x-4 mb-8">
                      <Activity className="text-blue-500" />
                      <h3 className="text-xl font-black">Recent Activity</h3>
                    </div>
                    <div className="space-y-6">
                      {media.slice(0, 3).map((item: MediaFile) => (
                        <div key={item.id} className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-white/5 overflow-hidden flex items-center justify-center">
                              {item.type === 'image' ? <img src={item.url} className="w-full h-full object-cover" /> : <ImageIcon className="text-slate-400" size={20} />}
                            </div>
                            <div>
                              <div className="text-sm font-black truncate max-w-[150px]">{item.name}</div>
                              <div className="text-[10px] text-slate-400 font-bold uppercase">{item.uploadDate}</div>
                            </div>
                          </div>
                          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-lg">Reflected</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Media' && <MediaHub context={context} />}

            {activeTab === 'Services' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <div className="flex justify-between items-center">
                   <div>
                     <h3 className="text-2xl font-black tracking-tight mb-2">Service Portfolio</h3>
                     <p className="text-slate-500 text-sm">Manage what you offer and how much you charge.</p>
                   </div>
                   <button onClick={() => openServiceEditor()} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black shadow-lg transition-transform active:scale-95">
                      <Plus size={20} />
                      <span>Add Package</span>
                   </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services.map(service => (
                    <div key={service.id} className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-sm group overflow-hidden flex flex-col h-full hover:shadow-xl transition-all">
                      {/* Admin Header Visualization */}
                      <div className="aspect-[16/10] relative overflow-hidden bg-slate-100 dark:bg-white/5">
                        <img src={service.imageUrl || 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0'} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" alt={service.name} />
                        <div className="absolute top-6 left-6 w-12 h-12 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-xl flex items-center justify-center text-blue-600 shadow-xl border border-white/10">
                          <Wand2 size={22} />
                        </div>
                        <div className="absolute bottom-6 right-6 bg-blue-600 text-white px-5 py-2 rounded-xl text-lg font-black tracking-tighter shadow-2xl">
                          {service.price}
                        </div>
                      </div>
                      
                      <div className="p-8 flex flex-col flex-1">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{service.category}</div>
                        
                        {/* Title - Fixed height in admin for uniformity */}
                        <h4 className="text-xl font-black mb-4 truncate h-7">{service.name}</h4>
                        
                        {/* Description - Fixed height for uniform card layout */}
                        <p className="text-sm text-slate-500 line-clamp-3 mb-8 h-12 leading-relaxed flex-1">
                          {service.description}
                        </p>
                        
                        <div className="flex space-x-3 mt-auto pt-6 border-t border-slate-50 dark:border-white/5">
                          <button 
                            onClick={() => openServiceEditor(service)} 
                            className="flex-1 py-4 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border border-slate-100 dark:border-white/5"
                          >
                            Edit Specs
                          </button>
                          <button 
                            onClick={() => { if(window.confirm('Delete package?')) setGlobalServices(services.filter(s => s.id !== service.id)); }} 
                            className="p-4 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all border border-rose-100 dark:border-white/5"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Portfolio' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="relative max-w-md w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      placeholder="Search showcase..." 
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-2xl py-4 pl-12 pr-6 outline-none focus:ring-2 focus:ring-blue-500 font-medium shadow-sm"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <button onClick={() => openPortfolioEditor()} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black shadow-lg transition-all active:scale-95">
                    <Plus size={20} />
                    <span>Add Project</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPortfolio.map(item => (
                    <motion.div key={item.id} layout className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-white/5 group relative">
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <img src={item.imageUrl} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000" alt="" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                          <button onClick={() => openPortfolioEditor(item)} className="p-3 bg-white text-slate-900 rounded-xl hover:scale-110 transition-transform"><Pencil size={18} /></button>
                          <button onClick={() => { if(window.confirm('Delete project?')) setGlobalPortfolio(portfolio.filter(p => p.id !== item.id)); }} className="p-3 bg-white text-rose-500 rounded-xl hover:scale-110 transition-transform"><Trash2 size={18} /></button>
                        </div>
                      </div>
                      <div className="p-8">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-lg">{item.category}</span>
                        </div>
                        <h4 className="text-xl font-black mb-2 truncate">{item.title}</h4>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Posts' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex justify-between items-center">
                   <div>
                     <h3 className="text-2xl font-black tracking-tight mb-2">Article Hub</h3>
                     <p className="text-slate-500 text-sm">Publish insights and industry trends.</p>
                   </div>
                   <button onClick={() => openEditor()} className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-black shadow-lg active:scale-95 transition-transform">
                      <Plus size={20} />
                      <span>New Post</span>
                   </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {posts.map(post => (
                    <div key={post.id} className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-white/5 flex flex-col group">
                      <div className="h-48 overflow-hidden relative">
                         <img src={post.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" alt="" />
                         <div className="absolute top-4 left-4 bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">{post.category}</div>
                      </div>
                      <div className="p-8 flex-1 flex flex-col">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
                          <span>{post.date}</span>
                          <span>{post.author}</span>
                        </div>
                        <h4 className="text-xl font-black mb-4 leading-tight">{post.title}</h4>
                        <p className="text-sm text-slate-500 line-clamp-3 mb-8 flex-1 leading-relaxed">{post.excerpt}</p>
                        <div className="flex space-x-3">
                          <button onClick={() => openEditor(post)} className="flex-1 py-3 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">Edit Article</button>
                          <button onClick={() => deletePost(post.id)} className="p-3 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Messages' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                <div className="flex justify-between items-center mb-10">
                   <div>
                     <h3 className="text-2xl font-black tracking-tight mb-2">Inbound Inquiries</h3>
                     <p className="text-slate-500 text-sm">Direct project leads and messages.</p>
                   </div>
                </div>
                {messages.length === 0 ? (
                  <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-20 text-center border border-slate-200 dark:border-white/5">
                    <MessageSquare className="mx-auto text-slate-300 mb-6" size={64} />
                    <h3 className="text-2xl font-black mb-2 text-slate-400">No active inquiries</h3>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg: ContactMessage) => (
                      <div key={msg.id} className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between gap-10">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-6">
                            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 font-black">
                              {msg.name.charAt(0)}
                            </div>
                            <div>
                              <div className="text-lg font-black tracking-tight">{msg.name}</div>
                              <div className="text-xs font-bold text-slate-400">{msg.email}</div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                               <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-500/10 px-3 py-1 rounded-lg">{msg.subject}</span>
                               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(msg.timestamp).toLocaleString()}</span>
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed italic border-l-4 border-slate-100 dark:border-white/5 pl-6 py-2">{msg.message}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-4 justify-center">
                          <button onClick={() => archiveMessage(msg.id)} className="flex items-center space-x-2 bg-rose-50 text-rose-500 px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">
                             <Trash2 size={14} />
                             <span>Archive</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'Settings' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 max-w-5xl">
                <div className="flex justify-between items-center">
                   <div>
                     <h3 className="text-2xl font-black tracking-tight mb-2">Site Configuration</h3>
                     <p className="text-slate-500 text-sm">Define branding and global properties.</p>
                   </div>
                   <button onClick={saveSettings} disabled={isSavingSettings} className="flex items-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-black shadow-lg disabled:opacity-50 min-w-[200px] justify-center transition-transform active:scale-95">
                      {isSavingSettings ? <Loader2 size={24} className="animate-spin" /> : <Save size={24} />}
                      <span>{isSavingSettings ? 'Commiting...' : 'Save Changes'}</span>
                   </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 space-y-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-600"><Globe size={24} /></div>
                      <h4 className="text-xl font-black tracking-tight">Core Brand</h4>
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Agency Name</label>
                      <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 outline-none font-black text-lg" value={localSettings.siteName} onChange={e => setLocalSettings({...localSettings, siteName: e.target.value})} />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Tagline</label>
                      <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 outline-none font-medium text-sm" value={localSettings.tagline} onChange={e => setLocalSettings({...localSettings, tagline: e.target.value})} />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Footer Description</label>
                      <textarea rows={4} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-6 outline-none font-medium text-sm resize-none" value={localSettings.footerText} onChange={e => setLocalSettings({...localSettings, footerText: e.target.value})} />
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 space-y-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-600"><Share2 size={24} /></div>
                      <h4 className="text-xl font-black tracking-tight">Social Nexus</h4>
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                       {[
                         { icon: <Instagram size={18} />, label: 'Instagram', key: 'instagram' },
                         { icon: <Youtube size={18} />, label: 'YouTube', key: 'youtube' },
                         { icon: <Music2 size={18} />, label: 'TikTok', key: 'tiktok' },
                         { icon: <Linkedin size={18} />, label: 'LinkedIn', key: 'linkedin' },
                         { icon: <Facebook size={18} />, label: 'Facebook', key: 'facebook' },
                       ].map(social => (
                         <div key={social.key} className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">{social.label}</label>
                            <div className="relative group">
                               <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">{social.icon}</div>
                               <input 
                                  className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 pl-12 pr-12 outline-none font-medium text-xs focus:ring-2 focus:ring-blue-500/20 relative" 
                                  value={(localSettings.socialLinks as any)[social.key] || ''} 
                                  placeholder={`https://${social.key}.com/pravinedits`}
                                  onChange={e => setLocalSettings({...localSettings, socialLinks: {...localSettings.socialLinks, [social.key]: e.target.value}})} 
                               />
                               <button 
                                 type="button"
                                 onClick={() => window.open((localSettings.socialLinks as any)[social.key], '_blank')}
                                 className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors z-10"
                                 title="Verify Link"
                               >
                                 <ExternalLink size={14} />
                               </button>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 grid grid-cols-1 md:grid-cols-3 gap-10">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Primary Color</label>
                      <div className="flex items-center space-x-4">
                         <input type="color" className="w-12 h-12 rounded-xl border-none cursor-pointer" value={localSettings.primaryColor} onChange={e => setLocalSettings({...localSettings, primaryColor: e.target.value})} />
                         <span className="font-black text-sm uppercase">{localSettings.primaryColor}</span>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Secondary Color</label>
                      <div className="flex items-center space-x-4">
                         <input type="color" className="w-12 h-12 rounded-xl border-none cursor-pointer" value={localSettings.secondaryColor} onChange={e => setLocalSettings({...localSettings, secondaryColor: e.target.value})} />
                         <span className="font-black text-sm uppercase">{localSettings.secondaryColor}</span>
                      </div>
                   </div>
                   <div className="flex items-center space-x-4 mt-8">
                      <button onClick={() => setLocalSettings({...localSettings, darkModeDefault: !localSettings.darkModeDefault})} className={`w-14 h-8 rounded-full transition-colors relative ${localSettings.darkModeDefault ? 'bg-blue-600' : 'bg-slate-400'}`}>
                         <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${localSettings.darkModeDefault ? 'left-7' : 'left-1'}`} />
                      </button>
                      <span className="text-xs font-black uppercase tracking-widest">Dark Mode Default</span>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Editor Modals */}
      <AnimatePresence>
        {isServiceEditorOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsServiceEditorOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="p-10 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                <h3 className="text-3xl font-black tracking-tighter uppercase italic">Package Configuration</h3>
                <button onClick={() => setIsServiceEditorOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors"><X size={28} /></button>
              </div>
              <form onSubmit={saveService} className="flex-1 overflow-y-auto p-12 space-y-10 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Package Name</label>
                    <input required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-5 px-8 outline-none font-black text-xl" value={currentService?.name || ''} onChange={e => setCurrentService(prev => ({ ...prev, name: e.target.value }))} />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Price Point</label>
                    <input required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-5 px-8 outline-none font-black text-xl text-blue-600" value={currentService?.price || ''} onChange={e => setCurrentService(prev => ({ ...prev, price: e.target.value }))} />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Cover Image</label>
                  <div className="flex items-center space-x-8">
                    <div className="w-40 h-40 rounded-[2rem] overflow-hidden bg-slate-100 dark:bg-white/5 relative group border border-slate-200 dark:border-white/10">
                      <img src={currentService?.imageUrl} className="w-full h-full object-cover" alt="" />
                      <button 
                        type="button"
                        onClick={() => serviceImageInputRef.current?.click()}
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                      >
                        <ImageIcon size={24} />
                      </button>
                    </div>
                    <div className="flex-1 space-y-4">
                       <p className="text-xs text-slate-500 font-medium">Update the visual for this service card.</p>
                       <button 
                         type="button" 
                         onClick={() => serviceImageInputRef.current?.click()}
                         className="flex items-center space-x-2 px-6 py-3 bg-blue-600/10 text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                       >
                         <Upload size={14} />
                         <span>Upload New Media</span>
                       </button>
                       <input 
                         type="file" 
                         ref={serviceImageInputRef} 
                         onChange={(e) => handleQuickUpload(e, 'service')}
                         className="hidden" 
                         accept="image/*" 
                       />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Short Elevator Pitch</label>
                  <input required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-8 outline-none font-medium" value={currentService?.description || ''} onChange={e => setCurrentService(prev => ({ ...prev, description: e.target.value }))} />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Full Service Scope</label>
                  <textarea required rows={5} className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-[2rem] py-8 px-10 outline-none font-medium leading-relaxed" value={currentService?.longDescription || ''} onChange={e => setCurrentService(prev => ({ ...prev, longDescription: e.target.value }))} />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Features (Comma Separated)</label>
                  <input required className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl py-4 px-8 outline-none font-medium" value={currentService?.features?.join(', ') || ''} onChange={e => setCurrentService(prev => ({ ...prev, features: e.target.value.split(',').map(s => s.trim()) }))} />
                </div>
                <div className="flex justify-end space-x-6">
                  <button type="button" onClick={() => setIsServiceEditorOpen(false)} className="px-10 py-5 font-black text-slate-400 uppercase text-sm">Discard</button>
                  <button type="submit" className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-500/30">Commit Package</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
