import { 
  FileText, 
  Image, 
  Film, 
  Music, 
  Archive, 
  FileSpreadsheet, 
  File 
} from 'lucide-react';
import React from 'react';

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return dateString;
  }
}

export function isVideoFile(filename: string): boolean {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  return ['mp4', 'webm', 'ogg', 'mkv', 'avi', 'mov', '3gp', 'flv', 'wmv', 'm4v'].includes(ext);
}

export function getFileCategory(filename: string): 'image' | 'pdf' | 'text' | 'video' | 'excel' | 'audio' | 'zip' | 'document' | 'other' {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp'].includes(ext)) return 'image';
  if (ext === 'pdf') return 'pdf';
  if (ext === 'txt') return 'text';
  if (isVideoFile(filename)) return 'video';
  if (['xlsx', 'xls', 'csv', 'ods'].includes(ext)) return 'excel';
  if (['mp3', 'wav', 'aac', 'flac', 'm4a'].includes(ext)) return 'audio';
  if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return 'zip';
  if (['doc', 'docx', 'ppt', 'pptx'].includes(ext)) return 'document';
  return 'other';
}

export function getFileIcon(filename: string): React.ComponentType<{ className?: string }> {
  const category = getFileCategory(filename);
  switch (category) {
    case 'image':
      return Image;
    case 'pdf':
    case 'text':
      return FileText;
    case 'video':
      return Film;
    case 'excel':
      return FileSpreadsheet;
    case 'audio':
      return Music;
    case 'zip':
      return Archive;
    case 'document':
      return FileText;
    default:
      return File;
  }
}

// Strictly allow preview ONLY for PDF, Text, and Images
export function isPreviewable(filename: string): boolean {
  const category = getFileCategory(filename);
  return category === 'image' || category === 'pdf' || category === 'text';
}
