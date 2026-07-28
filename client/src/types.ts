export interface FileRecord {
  id: number;
  filename: string;
  originalName: string;
  class: string;
  size: number;
  device: string;
  uploadedAt: string;
  relativePath: string;
  downloads: number;
}

export interface ServerConfig {
  schoolName: string;
  port: number;
  maxUploadMB: number;
  defaultLanguage: string;
  classes: string[];
  localIp: string;
  hostName: string;
  lanUrl: string;
  qrCodeDataUrl: string;
}
