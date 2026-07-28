import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { FileRecord } from '../types';
import { formatFileSize, formatDate, getFileIcon } from '../utils/fileHelpers';
import { 
  Download, 
  Monitor, 
  Tag, 
  Calendar, 
  Search, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown,
  X,
  FileQuestion
} from 'lucide-react';

interface UploadHistoryTableProps {
  files: FileRecord[];
  onDownload: (file: FileRecord) => void;
}

type SortField = 'uploadedAt' | 'device' | 'originalName' | 'class' | 'size' | 'downloads';
type SortOrder = 'asc' | 'desc';

export const UploadHistoryTable: React.FC<UploadHistoryTableProps> = ({ files, onDownload }) => {
  const { t } = useTranslation();

  const [historySearch, setHistorySearch] = useState('');
  const [sortField, setSortField] = useState<SortField>('uploadedAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Handle header column click for sorting
  const handleSortHeader = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder(field === 'uploadedAt' || field === 'size' || field === 'downloads' ? 'desc' : 'asc');
    }
  };

  // Filtered & Sorted File Records
  const processedFiles = useMemo(() => {
    let result = [...files];

    // Filter by search term (File name, Class, or Device)
    if (historySearch.trim()) {
      const query = historySearch.trim().toLowerCase();
      result = result.filter(
        (f) =>
          f.originalName.toLowerCase().includes(query) ||
          f.class.toLowerCase().includes(query) ||
          f.device.toLowerCase().includes(query)
      );
    }

    // Sort by selected field & order
    result.sort((a, b) => {
      let valA: any = a[sortField];
      let valB: any = b[sortField];

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [files, historySearch, sortField, sortOrder]);

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3 h-3 text-slate-500 opacity-50 group-hover:opacity-100" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-blue-400 font-bold" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-blue-400 font-bold" />
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Title & Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            {t('history.title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {t('history.subtitle')}
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* History Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder="Search history by name, class, device..."
              className="w-full sm:w-64 pl-9 pr-8 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm"
            />
            {historySearch && (
              <button
                onClick={() => setHistorySearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Selector Dropdown */}
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400 font-medium whitespace-nowrap">Sort by:</span>
            <select
              value={`${sortField}-${sortOrder}`}
              onChange={(e) => {
                const [f, o] = e.target.value.split('-') as [SortField, SortOrder];
                setSortField(f);
                setSortOrder(o);
              }}
              className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
            >
              <option value="uploadedAt-desc" className="bg-slate-900">Upload Date (Newest)</option>
              <option value="uploadedAt-asc" className="bg-slate-900">Upload Date (Oldest)</option>
              <option value="device-asc" className="bg-slate-900">Uploaded Device (A-Z)</option>
              <option value="device-desc" className="bg-slate-900">Uploaded Device (Z-A)</option>
              <option value="originalName-asc" className="bg-slate-900">File Name (A-Z)</option>
              <option value="size-desc" className="bg-slate-900">File Size (Largest)</option>
              <option value="size-asc" className="bg-slate-900">File Size (Smallest)</option>
              <option value="downloads-desc" className="bg-slate-900">Downloads (Most)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-3xl glass-card border border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/90 text-slate-300 font-bold text-xs uppercase tracking-wider border-b border-slate-800 select-none">
              <tr>
                {/* File Name Header */}
                <th 
                  onClick={() => handleSortHeader('originalName')}
                  className="px-6 py-4 cursor-pointer hover:text-white transition group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{t('history.colFilename')}</span>
                    {renderSortIcon('originalName')}
                  </div>
                </th>

                {/* Class Header */}
                <th 
                  onClick={() => handleSortHeader('class')}
                  className="px-4 py-4 cursor-pointer hover:text-white transition group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{t('history.colClass')}</span>
                    {renderSortIcon('class')}
                  </div>
                </th>

                {/* Uploaded Device Header */}
                <th 
                  onClick={() => handleSortHeader('device')}
                  className="px-4 py-4 cursor-pointer hover:text-white transition group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{t('history.colDevice')}</span>
                    {renderSortIcon('device')}
                  </div>
                </th>

                {/* Upload Date Header */}
                <th 
                  onClick={() => handleSortHeader('uploadedAt')}
                  className="px-4 py-4 cursor-pointer hover:text-white transition group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{t('history.colDate')}</span>
                    {renderSortIcon('uploadedAt')}
                  </div>
                </th>

                {/* Size Header */}
                <th 
                  onClick={() => handleSortHeader('size')}
                  className="px-4 py-4 cursor-pointer hover:text-white transition group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{t('history.colSize')}</span>
                    {renderSortIcon('size')}
                  </div>
                </th>

                {/* Downloads Header */}
                <th 
                  onClick={() => handleSortHeader('downloads')}
                  className="px-4 py-4 text-center cursor-pointer hover:text-white transition group"
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <span>{t('history.colDownloads')}</span>
                    {renderSortIcon('downloads')}
                  </div>
                </th>

                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/60">
              {processedFiles.length > 0 ? (
                processedFiles.map((file) => {
                  const IconComp = getFileIcon(file.originalName);
                  return (
                    <tr 
                      key={file.id} 
                      className="hover:bg-slate-800/50 transition-colors"
                    >
                      {/* Filename */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3 max-w-xs sm:max-w-md">
                          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 shrink-0">
                            <IconComp className="w-4 h-4" />
                          </div>
                          <span className="font-semibold text-slate-200 truncate" title={file.originalName}>
                            {file.originalName}
                          </span>
                        </div>
                      </td>

                      {/* Class */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-950/60 text-blue-300 text-xs font-semibold border border-blue-900/50">
                          <Tag className="w-3 h-3" />
                          <span>{file.class}</span>
                        </span>
                      </td>

                      {/* Device */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                          <Monitor className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="truncate max-w-[150px] font-semibold" title={file.device}>
                            {file.device}
                          </span>
                        </span>
                      </td>

                      {/* Upload Date */}
                      <td className="px-4 py-4 whitespace-nowrap text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          {formatDate(file.uploadedAt)}
                        </span>
                      </td>

                      {/* File Size */}
                      <td className="px-4 py-4 whitespace-nowrap font-medium text-xs text-slate-300">
                        {formatFileSize(file.size)}
                      </td>

                      {/* Download Count */}
                      <td className="px-4 py-4 text-center whitespace-nowrap font-semibold text-xs text-emerald-400">
                        {file.downloads}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => onDownload(file)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition active:scale-95"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                /* Empty Search Result */
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    <FileQuestion className="w-10 h-10 mx-auto text-slate-600 mb-2" />
                    <p className="font-semibold text-sm">No matching history records found</p>
                    <p className="text-xs text-slate-500 mt-1">Try refining your search terms or sort order.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
