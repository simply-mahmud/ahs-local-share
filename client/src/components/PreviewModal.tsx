import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Download, FileText, Loader2 } from 'lucide-react';
import { FileRecord } from '../types';
import { getFileCategory } from '../utils/fileHelpers';

interface PreviewModalProps {
  file: FileRecord | null;
  onClose: () => void;
  onDownload: (file: FileRecord) => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({ file, onClose, onDownload }) => {
  const { t } = useTranslation();

  // Text File Preview state
  const [textContent, setTextContent] = useState<string>('');
  const [isLoadingText, setIsLoadingText] = useState<boolean>(false);

  useEffect(() => {
    if (!file) return;

    const category = getFileCategory(file.originalName);
    if (category === 'text') {
      setIsLoadingText(true);
      fetch(`/api/preview/${file.id}`)
        .then((res) => res.text())
        .then((txt) => {
          setTextContent(txt);
          setIsLoadingText(false);
        })
        .catch(() => {
          setTextContent('Failed to load text content.');
          setIsLoadingText(false);
        });
    }
  }, [file]);

  if (!file) return null;

  const category = getFileCategory(file.originalName);
  const previewUrl = `/api/preview/${file.id}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-3 truncate pr-4">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
              <FileText className="w-5 h-5 text-blue-400" />
            </div>
            <div className="truncate">
              <h3 className="font-bold text-white truncate">
                {file.originalName}
              </h3>
              <p className="text-xs text-slate-400">
                {file.class} • {file.downloads} {t('fileCard.downloads')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onDownload(file)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md transition"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">{t('fileCard.download')}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Preview Content Container */}
        <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-slate-950/40 min-h-[350px]">
          {category === 'image' && (
            <img
              src={previewUrl}
              alt={file.originalName}
              className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-md"
            />
          )}

          {category === 'pdf' && (
            <iframe
              src={previewUrl}
              title={file.originalName}
              className="w-full h-[70vh] rounded-xl border-0"
            />
          )}

          {category === 'text' && (
            <div className="w-full h-[70vh] overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200 whitespace-pre-wrap">
              {isLoadingText ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-blue-500 mr-2" />
                  <span>Loading text content...</span>
                </div>
              ) : (
                textContent
              )}
            </div>
          )}

          {category !== 'image' && category !== 'pdf' && category !== 'text' && (
            <div className="text-center py-12 space-y-4 max-w-md">
              <FileText className="w-16 h-16 text-slate-500 mx-auto" />
              <p className="text-slate-300 font-medium">
                {t('previewModal.notSupported')}
              </p>
              <button
                onClick={() => onDownload(file)}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md transition"
              >
                {t('previewModal.downloadInstead')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
