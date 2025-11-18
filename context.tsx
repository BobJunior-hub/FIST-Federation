import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { NewsItem, OlympiadEvent, ResourceItem, SiteContent, GalleryItem, Language } from './types';
import { MOCK_NEWS, MOCK_EVENTS, MOCK_RESOURCES, DEFAULT_SITE_CONTENT, MOCK_GALLERY } from './constants';
import { TRANSLATIONS } from './translations';

// --- Language Context ---
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    return TRANSLATIONS[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};

// --- Theme Context ---
interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};

// --- Data Context ---
interface DataContextType {
  news: NewsItem[];
  events: OlympiadEvent[];
  resources: ResourceItem[];
  siteContent: SiteContent;
  gallery: GalleryItem[];
  addNews: (item: NewsItem) => void;
  addEvent: (item: OlympiadEvent) => void;
  addResource: (item: ResourceItem) => void;
  addGalleryItem: (item: GalleryItem) => void;
  updateSiteContent: (content: SiteContent) => void;
  deleteItem: (type: 'news' | 'event' | 'resource' | 'gallery', id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [news, setNews] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem('news');
    return saved ? JSON.parse(saved) : MOCK_NEWS;
  });
  
  const [events, setEvents] = useState<OlympiadEvent[]>(() => {
    const saved = localStorage.getItem('events');
    return saved ? JSON.parse(saved) : MOCK_EVENTS;
  });

  const [resources, setResources] = useState<ResourceItem[]>(() => {
    const saved = localStorage.getItem('resources');
    return saved ? JSON.parse(saved) : MOCK_RESOURCES;
  });

  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const saved = localStorage.getItem('gallery');
    return saved ? JSON.parse(saved) : MOCK_GALLERY;
  });

  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('siteContent');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_CONTENT;
  });

  useEffect(() => {
    localStorage.setItem('news', JSON.stringify(news));
    localStorage.setItem('events', JSON.stringify(events));
    localStorage.setItem('resources', JSON.stringify(resources));
    localStorage.setItem('gallery', JSON.stringify(gallery));
    localStorage.setItem('siteContent', JSON.stringify(siteContent));
  }, [news, events, resources, gallery, siteContent]);

  const addNews = (item: NewsItem) => setNews([item, ...news]);
  const addEvent = (item: OlympiadEvent) => setEvents([item, ...events]);
  const addResource = (item: ResourceItem) => setResources([item, ...resources]);
  const addGalleryItem = (item: GalleryItem) => setGallery([item, ...gallery]);
  const updateSiteContent = (content: SiteContent) => setSiteContent(content);
  
  const deleteItem = (type: 'news' | 'event' | 'resource' | 'gallery', id: string) => {
    if (type === 'news') setNews(news.filter(i => i.id !== id));
    if (type === 'event') setEvents(events.filter(i => i.id !== id));
    if (type === 'resource') setResources(resources.filter(i => i.id !== id));
    if (type === 'gallery') setGallery(gallery.filter(i => i.id !== id));
  };

  return (
    <DataContext.Provider value={{ news, events, resources, siteContent, gallery, addNews, addEvent, addResource, addGalleryItem, updateSiteContent, deleteItem }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};