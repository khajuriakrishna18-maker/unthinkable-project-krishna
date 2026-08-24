import React from 'react';
import { ShoppingCart, Volume2, VolumeX, HelpCircle, Languages, Trash2, Download } from 'lucide-react';
import type { ShoppingItem } from '../types';

interface HeaderProps {
  language: 'en-US' | 'hi-IN';
  onToggleLanguage: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenHelp: () => void;
  items: ShoppingItem[];
  onClearList: () => void;
  onExportList: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onToggleLanguage,
  soundEnabled,
  onToggleSound,
  onOpenHelp,
  items,
  onClearList,
  onExportList,
}) => {
  const checkedItems = items.filter((i) => i.checked).length;
  const estimatedTotal = items.reduce(
    (acc, item) => acc + (item.estimatedPrice || 2.99) * item.quantity,
    0
  );

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 transition-all">
      <div className="max-w-6xl mx-auto px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white m-0 p-0">
                ShopVoice
              </h1>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                MVP
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Voice-Powered Smart Shopping List & Catalog
            </p>
          </div>
        </div>

        {/* Quick Stats Pill */}
        {items.length > 0 && (
          <div className="hidden md:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs">
            <span className="text-slate-300">
              <strong className="text-white font-semibold">{items.length}</strong> items ({checkedItems} done)
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-medium">
              Est. ${estimatedTotal.toFixed(2)}
            </span>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <button
            onClick={onToggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-xs font-semibold text-slate-200 transition shadow-sm cursor-pointer"
            title={`Current language: ${language === 'en-US' ? 'English (US)' : 'Hindi (हिंदी)'}`}
          >
            <Languages className="w-3.5 h-3.5 text-emerald-400" />
            <span>{language === 'en-US' ? 'EN 🇺🇸' : 'HI 🇮🇳'}</span>
          </button>

          {/* Sound TTS Toggle */}
          <button
            onClick={onToggleSound}
            className={`p-2 rounded-xl border text-xs font-medium transition cursor-pointer ${
              soundEnabled
                ? 'bg-slate-800 border-slate-700 text-emerald-400 hover:bg-slate-700'
                : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title={soundEnabled ? 'Speech Feedback: ON' : 'Speech Feedback: MUTED'}
            aria-label="Toggle voice feedback audio"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Voice Cheat Sheet */}
          <button
            onClick={onOpenHelp}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Commands</span>
          </button>

          {/* Export List */}
          {items.length > 0 && (
            <button
              onClick={onExportList}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
              title="Copy / Export Shopping List"
              aria-label="Export list"
            >
              <Download className="w-4 h-4" />
            </button>
          )}

          {/* Clear List */}
          {items.length > 0 && (
            <button
              onClick={onClearList}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-700 text-slate-400 hover:text-rose-300 transition cursor-pointer"
              title="Clear all items"
              aria-label="Clear shopping list"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
