import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SearchFilter } from './components/SearchFilter';
import { FileCard } from './components/FileCard';
import { PreviewModal } from './components/PreviewModal';
import { UploadModal } from './components/UploadModal';
import { UploadHistoryTable } from './components/UploadHistoryTable';
import { Footer } from './components/Footer';
import { FileRecord, ServerConfig } from './types';
import { FolderOpen, Upload, Loader2, ChevronUp } from 'lucide-react';
import './i18n';

export const App: React.FC = () => {
  const { t } = useTranslation();

  // Enforce Dark Mode permanently
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // Server config & file list states
  const [config, setConfig] = useState<ServerConfig | null>(null);
  const [files, setFiles] = useState<FileRecord[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState<boolean>(true);

  // App Navigation & Modals
  const [activeTab, setActiveTab] = useState<'home' | 'history'>('home');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedClass, setSelectedClass] = useState<string>('All');
  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);
  const [fileToPreview, setFileToPreview] = useState<FileRecord | null>(null);

  // Go to Top state
  const [showGoToTop, setShowGoToTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowGoToTop(true);
      } else {
        setShowGoToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Fetch Server Configuration
  const fetchConfig = async () => {
    try {
      const res = await fetch('/api/config');
      if (res.ok) {
        const data = await res.json();
        setConfig(data);
      }
    } catch (err) {
      console.error('Failed to fetch config:', err);
    }
  };

  // Fetch Files
  const fetchFiles = async () => {
    setIsLoadingFiles(true);
    try {
      const queryParams = new URLSearchParams();
      if (searchTerm.trim()) queryParams.append('search', searchTerm.trim());
      if (selectedClass !== 'All') queryParams.append('class', selectedClass);

      const res = await fetch(`/api/files?${queryParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setFiles(data);
      }
    } catch (err) {
      console.error('Failed to fetch files:', err);
    } finally {
      setIsLoadingFiles(false);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  useEffect(() => {
    fetchFiles();
  }, [searchTerm, selectedClass]);

  const handleDownload = (file: FileRecord) => {
    // Open hidden download link
    const link = document.createElement('a');
    link.href = `/api/download/${file.id}`;
    link.download = file.originalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Update download count locally in UI
    setFiles((prev) =>
      prev.map((f) => (f.id === file.id ? { ...f, downloads: f.downloads + 1 } : f))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Top Glass Navbar (Sticky & Fixed on Scroll) */}
      <Navbar
        config={config}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenUpload={() => setIsUploadOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {/* Hero Banner Section */}
        <Hero config={config} />

        {/* Tab View: Home vs History */}
        {activeTab === 'home' ? (
          <div>
            {/* Search & Filter Controls */}
            <SearchFilter
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedClass={selectedClass}
              setSelectedClass={setSelectedClass}
              classList={config?.classes || []}
            />

            {/* Files Grid or Empty State */}
            {isLoadingFiles ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500 mb-3" />
                <p className="text-sm font-medium text-slate-400">Loading files...</p>
              </div>
            ) : files.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {files.map((file) => (
                  <FileCard
                    key={file.id}
                    file={file}
                    onPreview={setFileToPreview}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center glass-card rounded-3xl border border-slate-800">
                <div className="p-4 rounded-full bg-blue-500/10 text-blue-400 mb-4">
                  <FolderOpen className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {t('emptyState.title')}
                </h3>
                <p className="text-sm text-slate-400 mb-6 max-w-sm">
                  {t('emptyState.subtitle')}
                </p>
                <button
                  onClick={() => setIsUploadOpen(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-semibold text-sm shadow-md transition"
                >
                  <Upload className="w-4 h-4" />
                  <span>{t('nav.uploadBtn')}</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* History Read-Only Table View */
          <UploadHistoryTable files={files} onDownload={handleDownload} />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Go to Top Button (Mobile & PC) */}
      {showGoToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-2xl shadow-blue-500/30 transition-all transform hover:scale-110 active:scale-95 border border-white/20 animate-fade-in"
          title="Go to Top"
          aria-label="Go to Top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Upload Modal */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        classes={config?.classes || ['General']}
        maxUploadMB={config?.maxUploadMB || 500}
        onUploadSuccess={fetchFiles}
      />

      {/* Inline Preview Modal */}
      <PreviewModal
        file={fileToPreview}
        onClose={() => setFileToPreview(null)}
        onDownload={handleDownload}
      />
    </div>
  );
};
