
import React, { useState, useRef, useCallback } from 'react';
import { 
  Upload, CloudUpload, Sparkles, Search, Plus, Trash2, Eye, Download, Wand2, 
  FileVideo, FileImage, Check, X, Tag, HardDrive, BarChart, ChevronDown, ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MediaFile } from '../types';

const MediaHub: React.FC<{ context: any }> = ({ context }) => {
  const { media: library, setMedia: setLibrary } = context;

  const [queue, setQueue] = useState<MediaFile[]>([]);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Photos' | 'Videos' | 'Processed'>('All');
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [previewFile, setPreviewFile] = useState<MediaFile | null>(null);
  const hiddenInputRef = useRef<HTMLInputElement>(null);
  
  const stats = {
    total: library.length + queue.length,
    storage: (library.length * 4.2).toFixed(1) + ' MB',
    processed: library.filter((f: MediaFile) => f.isAIProcessed).length
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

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

  const simulateUpload = useCallback(async (file: File) => {
    const id = Math.random().toString(36).substring(7);
    
    const newMedia: MediaFile = {
      id,
      name: file.name,
      type: file.type.startsWith('video') ? 'video' : 'image',
      size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
      url: '',
      uploadDate: new Date().toISOString().split('T')[0],
      isAIProcessed: false,
      status: 'Uploading',
      progress: 10,
      tags: []
    };

    setQueue(prev => [newMedia, ...prev]);

    try {
      let url = '';
      if (file.type.startsWith('image')) {
        url = await optimizeImage(file);
      } else {
        url = URL.createObjectURL(file);
      }

      let progress = 20;
      const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setQueue(prev => prev.filter(f => f.id !== id));
          setLibrary((prev: MediaFile[]) => [{ ...newMedia, url, status: 'Complete', progress: 100 }, ...prev]);
        } else {
          setQueue(prev => prev.map(f => f.id === id ? { ...f, progress } : f));
        }
      }, 200);
    } catch (err) {
      console.error("Optimization failed:", err);
      setQueue(prev => prev.filter(f => f.id !== id));
      alert("System could not optimize that file type.");
    }
  }, [setLibrary]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    files.forEach(simulateUpload);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      files.forEach(simulateUpload);
    }
  };

  const toggleSelect = (id: string, e: React.MouseEvent) => {
    const next = new Set(selectedFiles);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedFiles(next);
  };

  const filteredLibrary = library.filter((file: MediaFile) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Photos') return file.type === 'image';
    if (activeFilter === 'Videos') return file.type === 'video';
    if (activeFilter === 'Processed') return file.isAIProcessed;
    return true;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto space-y-10 relative"
    >
      <input 
        type="file" 
        ref={hiddenInputRef} 
        onChange={handleFileSelect} 
        multiple 
        className="hidden" 
        accept="image/*,video/*"
      />

      <button 
        onClick={() => hiddenInputRef.current?.click()}
        className="fixed bottom-10 right-10 z-[110] w-16 h-16 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-2xl shadow-blue-500/30 flex items-center justify-center transition-transform active:scale-90 group md:hidden"
      >
        <Upload size={28} />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Files', value: stats.total, icon: <HardDrive size={20} />, color: 'blue' },
          { label: 'Reflected Storage', value: stats.storage, icon: <BarChart size={20} />, color: 'indigo' },
          { label: 'AI Processed', value: stats.processed, icon: <Sparkles size={20} />, color: 'purple' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-sm flex items-center space-x-6">
            <div className={`w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500`}>
              {stat.icon}
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
              <div className="text-3xl font-black">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => hiddenInputRef.current?.click()}
            className={`relative h-80 rounded-[3rem] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center p-10 cursor-pointer overflow-hidden ${
              isDragging ? 'border-blue-500 bg-blue-500/10 scale-[0.99]' : 'border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 hover:border-blue-400 hover:bg-slate-50'
            }`}
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-transform ${isDragging ? 'scale-110 bg-blue-100 text-blue-600' : 'bg-slate-100 dark:bg-white/5 text-slate-400'}`}>
              <CloudUpload size={40} />
            </div>
            <h3 className="text-xl font-black mb-2">Media Upload Center</h3>
            <p className="text-slate-500 text-sm font-medium mb-6">Drag & drop files here to reflect them across your agency site</p>
            <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-md">JPG, PNG (50MB)</span>
              <span className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-md">MP4, MOV (2GB)</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                {['All', 'Photos', 'Videos', 'Processed'].map(f => (
                  <button 
                    key={f}
                    onClick={() => setActiveFilter(f as any)}
                    className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all shrink-0 ${activeFilter === f ? 'bg-blue-600 text-white shadow-lg' : 'bg-white dark:bg-slate-900 text-slate-500 border border-slate-200 dark:border-white/10 hover:bg-slate-50'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredLibrary.map((file: MediaFile) => (
                  <motion.div
                    key={file.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`group relative bg-white dark:bg-slate-900 rounded-[2rem] border overflow-hidden shadow-sm transition-all ${selectedFiles.has(file.id) ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-slate-100 dark:border-white/5 hover:shadow-xl hover:translate-y-[-4px]'}`}
                    onClick={(e) => toggleSelect(file.id, e)}
                  >
                    <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                      {file.type === 'image' ? (
                        <img src={file.url} alt={file.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-950">
                          {file.url ? (
                            <video 
                              src={file.url} 
                              className="absolute inset-0 w-full h-full object-cover opacity-80" 
                              muted 
                              playsInline 
                              autoPlay 
                              loop
                            />
                          ) : (
                            <FileVideo className="text-white/20" size={48} />
                          )}
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                        <button onClick={(e) => { e.stopPropagation(); setPreviewFile(file); }} className="p-3 bg-white text-slate-900 rounded-2xl hover:scale-110 transition-transform"><Eye size={20} /></button>
                        <button onClick={(e) => { e.stopPropagation(); setLibrary((prev: MediaFile[]) => prev.filter(f => f.id !== file.id)); }} className="p-3 bg-white text-rose-500 rounded-2xl hover:scale-110 transition-transform"><Trash2 size={20} /></button>
                      </div>

                      <div className="absolute top-4 left-4 flex space-x-2">
                        {file.isAIProcessed && (
                          <span className="bg-purple-500 text-white p-1.5 rounded-lg shadow-lg">
                            <Sparkles size={14} />
                          </span>
                        )}
                        <span className="bg-white/90 dark:bg-black/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-sm">
                          {file.type}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-black text-sm truncate pr-4">{file.name}</div>
                        <div className="text-[10px] font-black text-slate-400">{file.size}</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] font-bold text-slate-400">{file.uploadDate}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5 flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-widest flex items-center space-x-2">
                <BarChart size={16} />
                <span>Upload Pulse</span>
              </h3>
              <span className="bg-blue-500 text-white px-2.5 py-1 rounded-full text-[10px] font-black">{queue.length}</span>
            </div>
            <div className="p-6 space-y-6 max-h-[400px] overflow-y-auto custom-scrollbar">
              {queue.length === 0 ? (
                <div className="text-center py-10">
                  <Check className="mx-auto text-slate-200 mb-4" size={32} />
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Everything is synced</p>
                </div>
              ) : (
                queue.map(item => (
                  <div key={item.id} className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-3 truncate flex-1">
                        {item.type === 'image' ? <FileImage size={14} className="text-blue-500" /> : <FileVideo size={14} className="text-indigo-500" />}
                        <span className="font-bold truncate">{item.name}</span>
                      </div>
                      <span className="text-slate-400 font-black ml-4">{Math.round(item.progress)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${item.progress}%` }}></div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {previewFile && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPreviewFile(null)} className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[85vh]"
            >
              <div className="flex-1 bg-black flex items-center justify-center relative">
                {previewFile.type === 'image' ? (
                  <img src={previewFile.url} className="w-full h-full object-contain" alt="" />
                ) : (
                  <video src={previewFile.url} controls autoPlay muted playsInline className="w-full h-full object-contain" />
                )}
                <button onClick={() => setPreviewFile(null)} className="absolute top-8 left-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="w-full md:w-80 p-10 flex flex-col space-y-8 overflow-y-auto">
                <div>
                  <h3 className="text-xl font-black mb-2">{previewFile.name}</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{previewFile.type} • {previewFile.size}</p>
                </div>
                <button onClick={() => setPreviewFile(null)} className="w-full py-4 bg-slate-900 dark:bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-colors">
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MediaHub;
