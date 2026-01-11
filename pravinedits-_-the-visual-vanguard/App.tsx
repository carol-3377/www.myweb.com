
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

import { 
  INITIAL_SETTINGS, INITIAL_SERVICES, INITIAL_PORTFOLIO, 
  INITIAL_POSTS, INITIAL_TEAM 
} from './constants';
import { 
  SiteSettings, Service, PortfolioItem, BlogPost, 
  ContactMessage, TeamMember, MediaFile
} from './types';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminDashboard from './admin/AdminDashboard';
import AdminLogin from './admin/AdminLogin';
import LiveAssistant from './components/LiveAssistant';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ShowcasePage from './pages/ShowcasePage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import LabPage from './pages/LabPage';

// Helper to handle persistent state with deep merge for schema updates
const usePersistentState = <T extends object | any[]>(key: string, defaultValue: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const [state, setState] = useState<T>(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // If it's a settings object, merge to handle new fields like social links
        if (typeof defaultValue === 'object' && !Array.isArray(defaultValue) && defaultValue !== null) {
          return { ...defaultValue, ...parsed };
        }
        return parsed;
      } catch (e) {
        console.error("Failed to parse stored state for " + key, e);
      }
    }
    return defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
};

const App: React.FC = () => {
  // Persistent state for site data (Mock DB)
  const [settings, setSettings] = usePersistentState<SiteSettings>('pe_settings', INITIAL_SETTINGS);
  const [services, setServices] = usePersistentState<Service[]>('pe_services', INITIAL_SERVICES);
  const [portfolio, setPortfolio] = usePersistentState<PortfolioItem[]>('pe_portfolio', INITIAL_PORTFOLIO);
  const [posts, setPosts] = usePersistentState<BlogPost[]>('pe_posts', INITIAL_POSTS);
  const [team, setTeam] = usePersistentState<TeamMember[]>('pe_team', INITIAL_TEAM);
  const [messages, setMessages] = usePersistentState<ContactMessage[]>('pe_messages', []);
  const [media, setMedia] = usePersistentState<MediaFile[]>('pe_media', [
    { id: '1', name: 'hero-visual.jpg', type: 'image', size: '2.4 MB', url: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400', uploadDate: '2024-01-10', isAIProcessed: true, status: 'Complete', progress: 100, tags: ['hero', 'ai'] },
    { id: '2', name: 'fashion-editorial.jpg', type: 'image', size: '4.2 MB', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae', uploadDate: '2024-01-12', isAIProcessed: false, status: 'Complete', progress: 100, tags: ['fashion'] }
  ]);
  
  // App states
  const [isDarkMode, setIsDarkMode] = useState(settings.darkModeDefault);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem('pe_admin_auth') === 'true';
  });

  // Apply theme mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Apply dynamic colors
  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', settings.primaryColor);
    document.documentElement.style.setProperty('--secondary-color', settings.secondaryColor);
  }, [settings.primaryColor, settings.secondaryColor]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleAdminLoginAttempt = (password: string) => {
    if (password === '@1988') {
      setIsAdminAuthenticated(true);
      sessionStorage.setItem('pe_admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('pe_admin_auth');
  };

  const siteContextValue = {
    settings, setSettings,
    services, setServices,
    portfolio, setPortfolio,
    posts, setPosts,
    team, setTeam,
    messages, setMessages,
    media, setMedia,
    isDarkMode, toggleTheme,
    isAdminAuthenticated,
    logoutAdmin
  };

  return (
    <HashRouter>
      <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-black text-white' : 'bg-white text-slate-900'}`}>
        <ScrollToTop />
        
        <Routes>
          {/* Admin Routes - Protected */}
          <Route path="/admin/*" element={
            isAdminAuthenticated ? (
              <AdminDashboard context={siteContextValue} />
            ) : (
              <AdminLogin onLogin={handleAdminLoginAttempt} />
            )
          } />

          {/* Public Routes */}
          <Route path="/*" element={
            <>
              <Navbar settings={settings} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
              <main>
                <Routes>
                  <Route index element={<HomePage context={siteContextValue} />} />
                  <Route path="about" element={<AboutPage context={siteContextValue} />} />
                  <Route path="services" element={<ServicesPage context={siteContextValue} />} />
                  <Route path="showcase" element={<ShowcasePage context={siteContextValue} />} />
                  <Route path="lab" element={<LabPage />} />
                  <Route path="blog" element={<BlogPage context={siteContextValue} />} />
                  <Route path="contact" element={<ContactPage context={siteContextValue} />} />
                  <Route path="privacy" element={<PrivacyPolicy settings={settings} />} />
                </Routes>
              </main>
              <LiveAssistant />
              <Footer settings={settings} services={services} />
            </>
          } />
        </Routes>
      </div>
    </HashRouter>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default App;
