import React, { useState } from 'react';
import { Send, Terminal, Sparkles } from 'lucide-react';

interface FallbackVoiceInputProps {
  language: 'en-US' | 'hi-IN';
  onExecuteCommand: (commandText: string) => void;
}

export const FallbackVoiceInput: React.FC<FallbackVoiceInputProps> = ({
  language,
  onExecuteCommand,
}) => {
  const [inputText, setInputText] = useState('');

  const englishQuickChips = [
    'add 2 cartons of milk',
    'I need 3 apples',
    'buy some sourdough bread',
    'search organic under 5 dollars',
    'mark milk as bought',
    'remove apples',
    'clear list',
  ];

  const hindiQuickChips = [
    '2 kilo aalu add karo',
    'doodh jodo',
    '3 packet bread chahiye',
    'tamatar daalo',
    'milk dhoondho',
    'milk kharid liya',
    'tamatar hatao',
  ];

  const chips = language === 'hi-IN' ? hindiQuickChips : englishQuickChips;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onExecuteCommand(inputText.trim());
    setInputText('');
  };

  const handleChipClick = (chip: string) => {
    onExecuteCommand(chip);
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span>Quick Simulator & Text Command Bar</span>
        </div>
        <span className="text-[11px] text-slate-400">
          Instant test without speaking
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={
            language === 'hi-IN'
              ? 'उदा. "2 किलो आलू जोड़ो", "दूध हटाओ", "कैटलॉग में खोजें"'
              : 'e.g. "add 2 cartons of milk", "search apples under $5", "delete eggs"'
          }
          className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-medium text-sm flex items-center gap-1.5 transition shadow-sm"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Run</span>
        </button>
      </form>

      {/* Quick Test Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        <span className="text-slate-400 shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-emerald-400" /> Try:
        </span>
        {chips.map((chip, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleChipClick(chip)}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-900/70 hover:bg-emerald-600/20 text-slate-300 hover:text-emerald-200 border border-slate-700 hover:border-emerald-500/40 transition"
          >
            "{chip}"
          </button>
        ))}
      </div>
    </div>
  );
};
