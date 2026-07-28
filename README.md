# Ashrafpur High School - Local Share 🏫

A lightweight, reliable, high-performance, and beautiful **Local Area Network (LAN) File Sharing System** designed specifically for **Ashrafpur High School**.

This application allows teachers, staff, and students connected to the school's local WiFi/LAN network to view, upload, search, preview, and download files without requiring an active Internet connection.

---

## 🌟 Key Features

- **No Internet Required**: Operates completely offline over local WiFi / Ethernet.
- **Glassmorphism UI**: Modern, clean, and responsive design with soft gradients, rounded cards, and subtle animations.
- **Instant Search & Filter**: Search files dynamically by filename or filter by Class (Class 6 - Class 10, Teachers, General).
- **Password Protected Uploads**: Uploading requires an administrative password (hashed using `bcrypt`).
- **Device & Date Auto-Organization**: Uploads are automatically organized into folders:
  `Uploads/{DeviceName_IP}/{YYYY-MM-DD}/{timestamp_filename}`.
- **Inline Preview**: High-speed inline browser preview for **Images**, **PDFs**, and **HTML5 Videos**.
- **QR Code Scanning**: QR Code automatically generated on the homepage for instant mobile access.
- **Multi-language Support**: Easily toggle between **English** and **বাংলা** (Bangla).
- **Dark Mode**: Supports Light, Dark, and System preferred themes with persistent memory.
- **Read-Only Upload Registry**: Audit view tracking upload dates, device hostnames, and download counters.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (Glassmorphism design system)
- **Animations**: Framer Motion
- **Icons**: Lucide React Icons
- **Localization**: `react-i18next` (English & Bangla)
- **QR Code**: `qrcode.react`

### Backend
- **Runtime**: Node.js + Express
- **File Processing**: Multer (500 MB per file limit)
- **Database**: SQLite (`better-sqlite3`) - single `files` table, auto-created
- **Security**: `bcryptjs` password hashing & filename sanitization

---

## 📁 Project Structure

```
ashrafpur-local-share/
├── client/                 # React 19 Frontend App
│   ├── src/
│   │   ├── components/     # UI Components (Navbar, Hero, FileCard, PreviewModal, etc.)
│   │   ├── utils/          # Helpers (formatters, icons, preview checks)
│   │   ├── i18n.ts         # English & Bangla Translations
│   │   ├── App.tsx         # Main application container
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── server/                 # Express Backend Server
│   ├── Uploads/            # Auto-generated device & date upload storage
│   ├── database.db         # Auto-generated SQLite database
│   ├── config.json         # School configuration file
│   ├── index.ts            # Express API server & routes
│   └── package.json
├── Start Server.bat        # Batch launcher script
├── Stop Server.bat         # Batch stop script
├── package.json            # Root workspace configuration
└── README.md               # System documentation
```

---

## 🚀 Quick Start Guide

### Option 1: Double-Click Launcher (Recommended for Windows)

Simply double-click **`Start Server.bat`**.

It will automatically:
1. Detect your PC's LAN IP address.
2. Launch the Express server.
3. Open your default web browser to `http://localhost:3000`.

To stop the server at any time, double-click **`Stop Server.bat`**.

---

### Option 2: Command Line Setup

#### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

#### 2. Installation
Open a terminal in the root project folder and run:
```bash
npm install
```
*This will automatically install dependencies for both `server` and `client`.*

#### 3. Run Development Server
```bash
npm run dev
```
Access the application at `http://localhost:3000`.

---

## ⚙️ Configuration (`server/config.json`)

You can customize school parameters by editing `server/config.json`:

```json
{
  "schoolName": "Ashrafpur High School",
  "port": 3000,
  "uploadPassword": "Ashrafpur2026",
  "maxUploadMB": 500,
  "defaultLanguage": "en",
  "classes": [
    "General",
    "Teachers",
    "Class 6",
    "Class 7",
    "Class 8",
    "Class 9",
    "Class 10"
  ]
}
```

- `schoolName`: Displayed in the navbar, hero title, and footer.
- `uploadPassword`: Secret password required to upload files (default: `Ashrafpur2026`).
- `maxUploadMB`: Maximum allowed file size per upload (default: `500`).
- `classes`: Array of class categories available for file tagging.

---

## 🌐 LAN Network Usage

When the host PC is running the server, any device (phone, laptop, tablet) connected to the **same WiFi or local network** can open the app:

- **Browser URL**: `http://<HOST-IP>:3000` (e.g. `http://192.168.1.15:3000`)
- **Hostname URL**: `http://<COMPUTERNAME>:3000`
- **Mobile Access**: Scan the **QR Code** on the homepage with your smartphone camera.

---

## ❓ Troubleshooting

1. **Other devices cannot connect over WiFi:**
   - Ensure the host Windows Firewall allows inbound connections on Port `3000`.
   - Verify that all devices are on the same WiFi network or subnet.
2. **Upload fails with "Invalid password":**
   - Check the `uploadPassword` set in `server/config.json`.
3. **File limit error:**
   - Ensure uploaded files do not exceed the `maxUploadMB` limit (default 500 MB).

---

## 👨‍💻 Credits

- **Developer**: Mahmud
- **Inspiration & Guidance**: Md Jahid Hasan
- **Institution**: Ashrafpur High School
