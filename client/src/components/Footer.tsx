import React from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Sparkles, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="mt-16 py-8 border-t border-slate-800 text-center text-xs text-slate-400 space-y-3">
      {/* Made with [SINGLE ANIMATED HEART] by [HIGHLIGHTED MAHMUD] */}
      <div className="flex items-center justify-center flex-wrap gap-1 font-medium text-slate-300">
        <span>{t('footer.madeWith')}</span>
        <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse mx-0.5 shrink-0" />
        <span>{t('footer.by')}</span>
        <span className="font-extrabold text-sm bg-gradient-to-r from-blue-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent px-2.5 py-0.5 rounded-xl bg-blue-500/10 border border-blue-500/20 shadow-sm shadow-blue-500/10 inline-block">
          {t('footer.author')}
        </span>
      </div>

      {/* Suggestion & Inspiration */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        <span>{t('footer.inspiration')}:</span>
        <span className="font-bold text-slate-200">{t('footer.mentor')}</span>
      </div>

      {/* School Name */}
      <div className="text-slate-200 font-bold pt-1">
        <span>{t('footer.school')}</span>
      </div>

      {/* Location */}
      <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400 font-medium">
        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
        <span>Meherpur Sadar, Meherpur</span>
      </div>
    </footer>
  );
};
