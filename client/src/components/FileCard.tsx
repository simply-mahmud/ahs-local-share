import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Download, 
  Eye, 
  Copy, 
  Check, 
  DownloadCloud, 
  Clock, 
  Tag 
} from 'lucide-react';
import { FileRecord } from '../types';
import { 
  formatFileSize, 
  formatDate, 
  getFileIcon, 
  isPreviewable 
} from '../utils/fileHelpers';

interface FileCardProps {
  file: FileRecord;
  onPreview: (file: FileRecord) => void;
  onDownload: (file: FileRecord) => void;
}

export const FileCard: React.FC<FileCardProps> = ({ file, onPreview, onDownload }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const IconComponent = getFileIcon(file.originalName);
  const canPreview = isPreviewable(file.originalName);

  const downloadUrl = `/api/download/${file.id}`;
  const fullDownloadUrl = `${window.location.origin}${downloadUrl}`;

  const copyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(fullDownloadUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl glass-card p-5 border border-slate-800 hover:border-blue-500/50 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-200 transform hover:-translate-y-1">
      <div>
        {/* Top Header: Icon & Class Tag */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-105 transition">
            <IconComponent className="w-6 h-6" />
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-semibold">
            <Tag className="w-3 h-3" />
            <span>{file.class}</span>
          </span>
        </div>

        {/* File Name */}
        <h3 
          className="font-bold text-base text-slate-100 group-hover:text-blue-400 line-clamp-2 leading-snug mb-2 transition"
          title={file.originalName}
        >
          {file.originalName}
        </h3>

        {/* File Meta info */}
        <div className="space-y-1 text-xs text-slate-400 mb-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {formatDate(file.uploadedAt)}
            </span>
            <span className="font-semibold text-slate-300">
              {formatFileSize(file.size)}
            </span>
          </div>

          <div className="flex items-center gap-1 pt-1 text-[11px] font-medium text-emerald-400">
            <DownloadCloud className="w-3.5 h-3.5" />
            <span>{file.downloads} {t('fileCard.downloads')}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800">
        {canPreview ? (
          <button
            onClick={() => onPreview(file)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/50 text-xs font-semibold transition"
          >
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span>{t('fileCard.preview')}</span>
          </button>
        ) : (
          <button
            onClick={copyLink}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/50 text-xs font-semibold transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? t('fileCard.copied') : t('fileCard.copyLink')}</span>
          </button>
        )}

        <button
          onClick={() => onDownload(file)}
          className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/20 transition transform active:scale-95"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{t('fileCard.download')}</span>
        </button>
      </div>
    </div>
  );
};
