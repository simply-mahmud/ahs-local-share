import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Upload, 
  History, 
  Home,
  Heart
} from 'lucide-react';
import { ServerConfig } from '../types';

interface NavbarProps {
  config: ServerConfig | null;
  activeTab: 'home' | 'history';
  setActiveTab: (tab: 'home' | 'history') => void;
  onOpenUpload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  activeTab,
  setActiveTab,
  onOpenUpload
}) => {
  const { t } = useTranslation();

  return (
    <nav className="sticky top-0 z-40 glass-nav transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo & School Name (AHS on mobile, full name on desktop) */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => setActiveTab('home')}>
            <img 
              src="/logo.png" 
              alt="Ashrafpur High School Logo" 
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-contain bg-white p-0.5 border border-blue-500/30 shadow-md hover:scale-105 transition-transform shrink-0" 
            />
            <div className="flex flex-col justify-center">
              <h1 className="font-bold leading-none text-white">
                <span className="sm:hidden font-extrabold text-base tracking-wider text-white">AHS</span>
                <span className="hidden sm:inline text-base md:text-lg font-bold text-white">
                  {config?.schoolName || t('schoolName')}
                </span>
              </h1>
              <p className="hidden sm:block text-[11px] text-blue-400 font-medium truncate mt-0.5">
                {t('systemSubtitle')}
              </p>
            </div>
          </div>

          {/* Center / Right: Developer Badge & Navigation Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Developer Credit Mahmud (Shows 'Developed with ❤️ by Mahmud' on PC view) */}
            <div className="flex items-center gap-1 px-2 py-1 sm:px-3.5 sm:py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-[11px] sm:text-xs text-slate-300 font-medium shadow-xs">
              <span className="hidden md:inline">Developed with</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse shrink-0 mx-0.5" />
              <span>by</span>
              <span className="font-extrabold bg-gradient-to-r from-blue-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent ml-0.5">
                Mahmud
              </span>
            </div>

            {/* View Tabs */}
            <div className="flex items-center bg-slate-800/80 p-1 rounded-xl text-xs font-medium border border-slate-700/50">
              <button
                onClick={() => setActiveTab('home')}
                className={`flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg transition-all ${
                  activeTab === 'home'
                    ? 'bg-slate-700 text-blue-400 shadow-sm font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>{t('nav.home')}</span>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg transition-all ${
                  activeTab === 'history'
                    ? 'bg-slate-700 text-blue-400 shadow-sm font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span>{t('nav.history')}</span>
              </button>
            </div>

            {/* Upload Button */}
            <button
              onClick={onOpenUpload}
              className="flex items-center gap-1 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-medium text-xs sm:text-sm shadow-md shadow-blue-500/20 hover:shadow-lg transition transform active:scale-95 shrink-0"
              title="Upload Files"
            >
              <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">{t('nav.uploadBtn')}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
