
import React, { useEffect, useRef, useState } from 'react';
import { Article } from '../types';
import { GoogleGenAI } from "@google/genai";

const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'The Future of Neural Interfaces',
    excerpt: 'Exploring how the next decade of Brain-Computer Interfaces will redefine human connectivity and the very essence of thought transmission.',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    isPremium: true
  },
  {
    id: '2',
    title: 'Minimalism in the Age of Excess',
    excerpt: 'Why the world is shifting back to essentialism in design, architecture, and life.',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=800',
    isPremium: true
  },
  {
    id: '3',
    title: 'Autonomous Ecosystems',
    excerpt: 'A deep dive into self-sustaining digital economies and the rise of decentralized autonomous organizations.',
    category: 'Economy',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800',
    isPremium: true
  }
];

interface ScrapedArticle {
  title: string;
  uri: string;
  snippet: string;
}

const ErrorBanner: React.FC<{ message: string; onRetry?: () => void; onDismiss: () => void }> = ({ message, onRetry, onDismiss }) => (
  <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-lg bg-red-950 border border-red-500/50 p-6 backdrop-blur-xl shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex items-start justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-400">System Interruption</span>
      </div>
      <button onClick={onDismiss} className="text-red-400/50 hover:text-red-400 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
    <p className="text-xs text-red-100/80 leading-relaxed font-mono tracking-tight">{message}</p>
    {onRetry && (
      <button 
        onClick={onRetry}
        className="text-[10px] font-bold uppercase tracking-widest text-white border border-white/20 py-2 hover:bg-white/10 transition-colors"
      >
        Attempt Reconnection
      </button>
    )}
  </div>
);

const ProtectionSeal: React.FC = () => (
  <div className="absolute bottom-4 right-4 z-20 flex items-center justify-center w-6 h-6 rounded-full border border-white/30 bg-black/40 backdrop-blur-sm group-hover:border-white transition-colors duration-500">
    <span className="text-[10px] font-serif italic text-white/60 group-hover:text-white">i</span>
  </div>
);

const ArticleCard: React.FC<{ article: Article | ScrapedArticle }> = ({ article }) => {
  const isScraped = 'uri' in article;
  const title = isScraped ? (article as ScrapedArticle).title : (article as Article).title;
  const excerpt = isScraped ? (article as ScrapedArticle).snippet : (article as Article).excerpt;
  const image = isScraped ? 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800' : (article as Article).image;
  const category = isScraped ? 'Global Intelligence' : (article as Article).category;
  
  return (
    <div 
      className="break-inside-avoid mb-12 group cursor-pointer outline-none focus-within:ring-2 focus-within:ring-white/20 p-2 relative"
      role="article"
      tabIndex={0}
      onClick={() => isScraped && window.open((article as ScrapedArticle).uri, '_blank')}
    >
      <div className="relative overflow-hidden border border-white/5 mb-6 aspect-auto">
        {!isScraped && <ProtectionSeal />}
        {!isScraped && (article as Article).videoUrl ? (
          <div className="relative aspect-video">
            <video 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
              autoPlay loop muted playsInline aria-hidden="true"
            >
              <source src={(article as Article).videoUrl} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
          </div>
        ) : (
          <img 
            src={image} alt="" 
            className={`w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105 ${isScraped ? 'opacity-40' : ''}`}
            loading="lazy"
          />
        )}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 text-[9px] uppercase font-bold tracking-[0.2em] text-white/80">
            {category}
          </span>
          {isScraped && (
            <span className="px-3 py-1 bg-blue-500/20 backdrop-blur-md border border-blue-500/20 text-[9px] uppercase font-bold tracking-[0.2em] text-blue-400">
              Scraped
            </span>
          )}
        </div>
      </div>
      
      <div className="px-1">
        <h2 className="text-2xl font-bold uppercase tracking-tight mb-3 group-hover:text-white transition-colors leading-tight">{title}</h2>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 group-hover:text-gray-400 transition-colors">{excerpt}</p>
        <div className="mt-6 flex items-center space-x-3 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 group-hover:text-white transition-all">
          <span>{isScraped ? 'Visit Source' : 'Explore'}</span>
          <div className="h-[1px] w-8 bg-white/10 group-hover:w-12 group-hover:bg-white transition-all"></div>
        </div>
      </div>
    </div>
  );
};

const ArticlePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [scrapedData, setScrapedData] = useState<ScrapedArticle[]>([]);
  const [isScraping, setIsScraping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleCopy = (e: ClipboardEvent) => {
      const selection = document.getSelection();
      if (!selection || selection.toString().length < 20) return;
      const tracingId = `ET-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      const traceMark = `\n\n[eye-Trace ID: ${tracingId} | Protected by ThUMBS Collective | Source: eye.publication]`;
      e.clipboardData?.setData('text/plain', selection.toString() + traceMark);
      e.preventDefault();
    };
    document.addEventListener('copy', handleCopy);
    return () => document.removeEventListener('copy', handleCopy);
  }, []);

  const filteredMocks = MOCK_ARTICLES.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fetchWithRetry = async (fn: () => Promise<any>, retries = 3, delay = 1000): Promise<any> => {
    try {
      return await fn();
    } catch (err: any) {
      if (retries === 0) throw err;
      console.warn(`Attempt failed, retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return fetchWithRetry(fn, retries - 1, delay * 2);
    }
  };

  const handleGlobalScrape = async () => {
    setIsScraping(true);
    setError(null);
    
    try {
      await fetchWithRetry(async () => {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-3-pro-preview",
          contents: `Analyze and extract high-signal intelligence regarding: ${searchQuery || 'visionary technology and design'}. Locate 3-5 high-quality external resources.`,
          config: { tools: [{ googleSearch: {} }] },
        });

        if (!response.candidates || response.candidates.length === 0) {
          throw new Error("Intelligence network returned an empty payload.");
        }

        const chunks = response.candidates[0].groundingMetadata?.groundingChunks;
        if (!chunks || chunks.length === 0) {
          throw new Error("No valid grounding sources found in the global grid.");
        }

        const results: ScrapedArticle[] = chunks
          .filter(chunk => chunk.web)
          .map(chunk => ({
            title: chunk.web.title || "Intelligence Entry",
            uri: chunk.web.uri,
            snippet: response.text || "Direct feed from global intelligence network."
          }));
        setScrapedData(prev => [...results, ...prev]);
      });
    } catch (err: any) {
      const msg = err.message || "An unexpected severance occurred in the intelligence feed.";
      
      // Handle the specific "Requested entity was not found" error for API key selection
      if (msg.includes("Requested entity was not found")) {
        setError("Your access credentials appear invalid or expired. Please re-authenticate via your secure key vault.");
        // If we had the window.aistudio.openSelectKey logic here, we'd trigger it.
        if ((window as any).aistudio?.openSelectKey) {
          (window as any).aistudio.openSelectKey();
        }
      } else if (msg.includes("API key")) {
        setError("Network Access Denied: Invalid Authentication Token detected.");
      } else {
        setError(`CRITICAL ERROR: ${msg}`);
      }
    } finally {
      setIsScraping(false);
    }
  };

  useEffect(() => {
    // @ts-ignore
    if (window.gsap) {
       // @ts-ignore
       window.gsap.from('.article-item', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      });
    }
  }, [searchQuery, scrapedData]);

  return (
    <div ref={pageRef} className="pt-32 pb-32 px-6 max-w-7xl mx-auto min-h-screen">
      {error && <ErrorBanner message={error} onRetry={handleGlobalScrape} onDismiss={() => setError(null)} />}
      
      <header className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-green-500">Live Intelligence Feed</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-none">The <br /> Archive</h1>
          
          <div className="mt-10 relative group max-w-md">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH INTELLIGENCE..."
              className="w-full bg-transparent border-b border-white/20 py-4 text-sm font-bold uppercase tracking-widest placeholder:text-gray-700 focus:border-white outline-none transition-colors"
            />
            <div className="absolute right-0 bottom-4 flex items-center space-x-4">
              <button 
                onClick={handleGlobalScrape}
                disabled={isScraping}
                className={`text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 border transition-all ${isScraping ? 'bg-white text-black border-white animate-pulse cursor-not-allowed' : 'border-white/10 text-gray-500 hover:border-white/40 hover:text-white'}`}
              >
                {isScraping ? 'PENETRATING...' : 'GLOBAL SCRAPE'}
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="hidden lg:flex items-center mr-6 px-4 py-2 border border-white/5 bg-white/[0.02] space-x-3">
            <div className="w-2 h-2 rounded-full bg-white/20 flex items-center justify-center"><span className="text-[6px] italic">i</span></div>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 italic">eye-Trace Active</span>
          </div>
          {['All', 'Technology', 'Design', 'Aesthetics', 'Philosophy'].map((filter) => (
            <button 
              key={filter}
              className={`px-5 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all ${filter === 'All' ? 'bg-white text-black border-white' : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-white'}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </header>

      <section className="columns-1 md:columns-2 lg:columns-3 gap-8" aria-label="Article masonry grid">
        {filteredMocks.map((article) => (
          <div key={article.id} className="article-item"><ArticleCard article={article} /></div>
        ))}
        {scrapedData.map((article, idx) => (
          <div key={`scraped-${idx}`} className="article-item border-l border-blue-500/20 pl-4"><ArticleCard article={article} /></div>
        ))}
      </section>

      {filteredMocks.length === 0 && scrapedData.length === 0 && !isScraping && (
        <div className="py-20 text-center border border-white/5 bg-white/[0.02]">
          <p className="text-gray-600 uppercase tracking-[0.5em] text-xs">No intelligence found matching your criteria.</p>
          <button onClick={handleGlobalScrape} className="mt-6 text-xs font-bold uppercase border-b border-white/20 hover:border-white transition-colors pb-1">
            Force Global Scrape
          </button>
        </div>
      )}
    </div>
  );
};

export default ArticlePage;
