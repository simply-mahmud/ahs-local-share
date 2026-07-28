import express, { Request, Response } from 'express';
import cors from 'cors';
import multer from 'multer';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import QRCode from 'qrcode';
import path from 'path';
import fs from 'fs';
import os from 'os';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load Configuration
const configPath = path.join(__dirname, 'config.json');
let config = {
  schoolName: 'Ashrafpur High School',
  port: 3000,
  uploadPassword: 'Ashrafpur2026',
  maxUploadMB: 500,
  defaultLanguage: 'en',
  classes: ['General', 'Teachers', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10']
};

if (fs.existsSync(configPath)) {
  try {
    const rawConfig = fs.readFileSync(configPath, 'utf-8');
    config = { ...config, ...JSON.parse(rawConfig) };
  } catch (err) {
    console.error('Error reading config.json:', err);
  }
}

// Pre-hash configured upload password with bcrypt for secure comparison
let hashedPassword = bcrypt.hashSync(config.uploadPassword, 10);

// Initialize SQLite Database
const dbPath = path.join(__dirname, 'database.db');
const db = new Database(dbPath);

// Create files table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    originalName TEXT NOT NULL,
    class TEXT NOT NULL,
    size INTEGER NOT NULL,
    device TEXT NOT NULL,
    uploadedAt TEXT NOT NULL,
    relativePath TEXT NOT NULL,
    downloads INTEGER DEFAULT 0
  )
`);

// Helper to detect LAN IP
function getLocalIp(): string {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (!iface.internal && iface.family === 'IPv4') {
        return iface.address;
      }
    }
  }
  return '127.0.0.1';
}

// Helper to check video file extensions
function isVideoFile(filename: string): boolean {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  return ['mp4', 'webm', 'ogg', 'mkv', 'avi', 'mov', '3gp', 'flv', 'wmv', 'm4v'].includes(ext);
}

// Helper to format device identifier
function getDeviceName(req: Request): string {
  const rawIp = req.ip || req.socket.remoteAddress || '127.0.0.1';
  const cleanIp = rawIp.replace(/^.*:/, '') || '127.0.0.1';
  
  const userAgent = req.headers['user-agent'] || '';
  let deviceType = 'PC';
  if (/mobile/i.test(userAgent)) deviceType = 'Mobile';
  else if (/android/i.test(userAgent)) deviceType = 'Android';
  else if (/iphone|ipad/i.test(userAgent)) deviceType = 'iOS';
  else if (/macintosh/i.test(userAgent)) deviceType = 'Mac';
  else if (/windows/i.test(userAgent)) deviceType = 'Windows';

  const hostName = req.headers['x-device-name'] || os.hostname() || 'DEVICE';
  return `${hostName}_${deviceType}_${cleanIp}`.replace(/[^a-zA-Z0-9_\-\.]/g, '_');
}

// Multer Storage Configuration
const uploadsBaseDir = path.join(__dirname, 'Uploads');
const defaultUploadDir = path.join(uploadsBaseDir, 'Default');

// Auto-create Uploads base directory and Uploads/Default folder
if (!fs.existsSync(uploadsBaseDir)) {
  fs.mkdirSync(uploadsBaseDir, { recursive: true });
}
if (!fs.existsSync(defaultUploadDir)) {
  fs.mkdirSync(defaultUploadDir, { recursive: true });
}

// Auto-sync files manually placed in Uploads/Default into SQLite DB (ignoring videos)
function syncDefaultFolder() {
  try {
    if (!fs.existsSync(defaultUploadDir)) return;
    const entries = fs.readdirSync(defaultUploadDir, { withFileTypes: true });

    const checkStmt = db.prepare('SELECT id FROM files WHERE relativePath = ?');
    const insertStmt = db.prepare(`
      INSERT INTO files (filename, originalName, class, size, device, uploadedAt, relativePath, downloads)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0)
    `);

    for (const entry of entries) {
      if (entry.isFile() && !isVideoFile(entry.name)) {
        const fileRelativePath = `Default/${entry.name}`;
        const existing = checkStmt.get(fileRelativePath);

        if (!existing) {
          const filePath = path.join(defaultUploadDir, entry.name);
          const stats = fs.statSync(filePath);
          insertStmt.run(
            entry.name,
            entry.name,
            'General',
            stats.size,
            'Default Folder',
            stats.mtime.toISOString(),
            fileRelativePath
          );
        }
      }
    }
  } catch (err) {
    console.error('Error syncing Default Uploads folder:', err);
  }
}

// Run initial sync
syncDefaultFolder();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const deviceFolder = getDeviceName(req);
    const dateFolder = new Date().toISOString().split('T')[0];
    const targetDir = path.join(uploadsBaseDir, deviceFolder, dateFolder);
    
    fs.mkdirSync(targetDir, { recursive: true });
    cb(null, targetDir);
  },
  filename: (req, file, cb) => {
    // Sanitize filename and prefix with timestamp to prevent collisions
    const timestamp = Date.now();
    const sanitizedOriginal = file.originalname.replace(/[^a-zA-Z0-9._\-]/g, '_');
    cb(null, `${timestamp}_${sanitizedOriginal}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: config.maxUploadMB * 1024 * 1024 // 500 MB max per file
  }
});

// Express App Initialization
const app = express();
app.use(cors());
app.use(express.json());

// API Endpoints

// GET /api/config
app.get('/api/config', async (req: Request, res: Response) => {
  const localIp = getLocalIp();
  const hostName = os.hostname();
  const lanUrl = `http://${localIp}:${config.port}`;
  
  let qrCodeDataUrl = '';
  try {
    qrCodeDataUrl = await QRCode.toDataURL(lanUrl);
  } catch (e) {
    console.error('Failed to generate QR Code:', e);
  }

  res.json({
    schoolName: config.schoolName,
    port: config.port,
    maxUploadMB: config.maxUploadMB,
    defaultLanguage: config.defaultLanguage,
    classes: config.classes,
    localIp,
    hostName,
    lanUrl,
    qrCodeDataUrl
  });
});

// GET /api/files
app.get('/api/files', (req: Request, res: Response) => {
  // Sync any newly dropped files in Uploads/Default
  syncDefaultFolder();

  const { search, class: classFilter } = req.query;

  let query = 'SELECT * FROM files';
  const params: any[] = [];
  const conditions: string[] = [];

  if (search && typeof search === 'string' && search.trim() !== '') {
    conditions.push('(originalName LIKE ? OR class LIKE ?)');
    const term = `%${search.trim()}%`;
    params.push(term, term);
  }

  if (classFilter && typeof classFilter === 'string' && classFilter.trim() !== '' && classFilter !== 'All') {
    conditions.push('class = ?');
    params.push(classFilter.trim());
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' ORDER BY id DESC';

  try {
    const stmt = db.prepare(query);
    const files = stmt.all(...params);
    res.json(files);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/upload
app.post('/api/upload', upload.array('files', 20), (req: Request, res: Response) => {
  const { password, class: selectedClass } = req.body;

  // Validate Password using bcrypt
  if (!password || !bcrypt.compareSync(password, hashedPassword)) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  // Validate Class selection
  if (!selectedClass || !config.classes.includes(selectedClass)) {
    return res.status(400).json({ error: 'Please select a valid class' });
  }

  const reqFiles = req.files as Express.Multer.File[];
  if (!reqFiles || reqFiles.length === 0) {
    return res.status(400).json({ error: 'No files uploaded' });
  }

  // Reject Video files
  for (const file of reqFiles) {
    if (isVideoFile(file.originalname)) {
      reqFiles.forEach(f => { if (fs.existsSync(f.path)) fs.unlinkSync(f.path); });
      return res.status(400).json({ error: `Video uploads ("${file.originalname}") are not supported.` });
    }
  }

  const device = getDeviceName(req);
  const uploadedAt = new Date().toISOString();
  const insertedFiles: any[] = [];

  const insertStmt = db.prepare(`
    INSERT INTO files (filename, originalName, class, size, device, uploadedAt, relativePath, downloads)
    VALUES (?, ?, ?, ?, ?, ?, ?, 0)
  `);

  try {
    const transaction = db.transaction(() => {
      for (const file of reqFiles) {
        const relativePath = path.relative(uploadsBaseDir, file.path).replace(/\\/g, '/');
        const result = insertStmt.run(
          file.filename,
          file.originalname,
          selectedClass,
          file.size,
          device,
          uploadedAt,
          relativePath
        );

        insertedFiles.push({
          id: result.lastInsertRowid,
          filename: file.filename,
          originalName: file.originalname,
          class: selectedClass,
          size: file.size,
          device,
          uploadedAt,
          relativePath,
          downloads: 0
        });
      }
    });

    transaction();
    res.json({ success: true, files: insertedFiles });
  } catch (err: any) {
    console.error('Upload Error:', err);
    res.status(500).json({ error: 'Failed to save file metadata' });
  }
});

// GET /api/download/:id
app.get('/api/download/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const fileRow = db.prepare('SELECT * FROM files WHERE id = ?').get(id) as any;
    if (!fileRow) {
      return res.status(404).json({ error: 'File not found' });
    }

    const fullPath = path.join(uploadsBaseDir, fileRow.relativePath);

    // Prevent path traversal outside Uploads directory
    if (!fullPath.startsWith(uploadsBaseDir)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: 'Physical file missing' });
    }

    // Increment download count
    db.prepare('UPDATE files SET downloads = downloads + 1 WHERE id = ?').run(id);

    res.download(fullPath, fileRow.originalName);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/preview/:id
app.get('/api/preview/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const fileRow = db.prepare('SELECT * FROM files WHERE id = ?').get(id) as any;
    if (!fileRow) {
      return res.status(404).json({ error: 'File not found' });
    }

    const fullPath = path.join(uploadsBaseDir, fileRow.relativePath);

    if (!fullPath.startsWith(uploadsBaseDir)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: 'Physical file missing' });
    }

    res.sendFile(fullPath);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Serve Frontend Static Assets in Production
const clientDistDir = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDistDir)) {
  app.use(express.static(clientDistDir));
  app.get('*', (req: Request, res: Response) => {
    if (!req.path.startsWith('/api')) {
      res.sendFile(path.join(clientDistDir, 'index.html'));
    }
  });
}

// Start Server
app.listen(config.port, '0.0.0.0', () => {
  const localIp = getLocalIp();
  console.log('==========================================');
  console.log(` ${config.schoolName} Local Share`);
  console.log('==========================================');
  console.log('');
  console.log('Running Successfully');
  console.log('');
  console.log(`Local Access Link:  http://localhost:${config.port}`);
  console.log(`LAN Access Link:    http://${localIp}:${config.port}`);
  console.log(`Host Machine:       ${os.hostname()}`);
  console.log('');
  console.log('Default Upload Folder:');
  console.log(` ${defaultUploadDir}`);
  console.log('==========================================');
});
