import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      schoolName: 'Ashrafpur High School',
      systemSubtitle: 'Local Network File Sharing System',
      nav: {
        home: 'Home',
        history: 'History',
        uploadBtn: 'Upload Files'
      },
      hero: {
        badge: 'Offline LAN Server Active',
        title: 'Fast Local File Sharing',
        subtitle: 'Easily share & download school resources across the local network.',
        lanIp: 'LAN IP Address',
        hostname: 'Hostname',
        scanQr: 'Scan QR Code for Mobile Access',
        copySuccess: 'URL copied to clipboard!'
      },
      search: {
        placeholder: 'Search files by name or class...',
        allClasses: 'All Classes',
        filterByClass: 'Filter by Class'
      },
      uploadModal: {
        title: 'Upload School Files',
        selectClass: 'Select Class / Category',
        passwordLabel: 'Upload Password',
        passwordPlaceholder: 'Enter upload password',
        dropZoneText: 'Drag & drop files here, or click to browse',
        maxSizeNotice: 'Maximum 500 MB per file. Multiple files supported.',
        uploading: 'Uploading files...',
        submit: 'Upload Now',
        cancel: 'Cancel',
        successMsg: 'Files uploaded successfully!',
        errorMsg: 'Upload failed. Please check password and try again.'
      },
      fileCard: {
        class: 'Class',
        uploaded: 'Uploaded',
        size: 'Size',
        downloads: 'Downloads',
        preview: 'Preview',
        download: 'Download',
        copyLink: 'Copy Link',
        copied: 'Copied!'
      },
      previewModal: {
        title: 'File Preview',
        close: 'Close',
        notSupported: 'Inline preview is not supported for this file format.',
        downloadInstead: 'Click below to download the file directly.'
      },
      history: {
        title: 'Uploaded Files Registry',
        subtitle: 'Complete read-only record of all files uploaded over the local network.',
        colFilename: 'File Name',
        colClass: 'Class',
        colDevice: 'Device / IP',
        colDate: 'Upload Date',
        colSize: 'Size',
        colDownloads: 'Downloads'
      },
      emptyState: {
        title: 'No files uploaded yet.',
        subtitle: 'Upload the first file to get started.'
      },
      footer: {
        madeWith: 'Developed with',
        by: 'by',
        author: 'Mahmud',
        inspiration: 'Inspiration',
        mentor: 'Md Jahid Hasan',
        school: 'Ashrafpur High School'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
