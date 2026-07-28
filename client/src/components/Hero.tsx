import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Wifi, 
  Copy, 
  Check, 
  QrCode, 
  Monitor, 
  Globe, 
  X,
  ExternalLink,
  BookOpen,
  Wrench
} from 'lucide-react';
import { ServerConfig } from '../types';

interface HeroProps {
  config: ServerConfig | null;
}

export const Hero: React.FC<HeroProps> = ({ config }) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  const lanUrl = config?.lanUrl || `http://${config?.localIp || '192.168.1.1'}:${config?.port || 3000}`;
  const hostName = config?.hostName || 'HOST-PC';

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl glass-card p-6 sm:p-8 mb-8 border border-slate-800 shadow-xl shadow-blue-900/10">
      {/* Decorative gradient blur background */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Left Column: Title & Information */}
        <div className="lg:col-span-2 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Wifi className="w-3.5 h-3.5 animate-pulse" />
            <span>{t('hero.badge')}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {t('hero.title')}
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
            {t('hero.subtitle')}
          </p>

          {/* Network Details Badges */}
          <div className="flex flex-wrap gap-3 pt-1">
            {/* Primary Access Link: LAN IP */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-blue-500/30 shadow-md shadow-blue-500/5">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  {t('hero.lanIp')} (Access Link)
                </p>
                <p className="text-xs sm:text-sm font-bold font-mono text-blue-400">
                  {lanUrl}
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(lanUrl)}
                className="ml-1 p-1.5 rounded-lg text-slate-400 hover:text-blue-400 transition"
                title="Copy Access Link"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Plain Hostname Info */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-sm">
              <div className="p-2 rounded-xl bg-slate-800 text-slate-400">
                <Monitor className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  {t('hero.hostname')}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-200">
                  {hostName}
                </p>
              </div>
            </div>
          </div>

          {/* Separate Featured Links Part (Independent from names) */}
          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Featured Resources & Links
            </p>
            <div className="flex flex-wrap gap-2.5">
              {/* Mahmud Sirer Roughkhata */}
              <a
                href="https://tinyurl.com/mahmudbd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-bold transition transform hover:scale-105 shadow-2xs"
              >
                <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                <span>মাহমুদ স্যারের রাফখাতা</span>
                <ExternalLink className="w-3 h-3 text-blue-400 opacity-80" />
              </a>

              {/* OneKit */}
              <a
                href="https://hm.imfoundationbd.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition transform hover:scale-105 shadow-2xs"
              >
                <Wrench className="w-3.5 h-3.5 text-emerald-400" />
                <span>OneKit (25+ Paid Tools for Free)</span>
                <ExternalLink className="w-3 h-3 text-emerald-400 opacity-80" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: QR Code Display Card */}
        <div className="flex justify-center lg:justify-end">
          <div 
            onClick={() => setShowQrModal(true)}
            className="group cursor-pointer p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl hover:shadow-2xl hover:border-slate-700 transition-all transform hover:-translate-y-1 text-center max-w-[200px]"
          >
            <div className="p-2 bg-white rounded-xl shadow-inner inline-block mb-2">
              <QRCodeSVG value={lanUrl} size={130} level="M" />
            </div>
            <div className="flex items-center justify-center gap-1 text-xs font-semibold text-slate-300 group-hover:text-blue-400 transition">
              <QrCode className="w-3.5 h-3.5 text-blue-400" />
              <span>{t('hero.scanQr')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enlarged QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800 shadow-2xl text-center">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">
              {config?.schoolName} LAN Share
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Scan with smartphone camera to open access link on WiFi
            </p>
            <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-inner inline-block mb-4">
              <QRCodeSVG value={lanUrl} size={220} level="H" />
            </div>
            <p className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400">
              {lanUrl}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
