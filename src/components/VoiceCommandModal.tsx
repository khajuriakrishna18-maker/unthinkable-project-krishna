import React from 'react';
import { X, Mic, Volume2, Sparkles, Check, Trash2, Search, HelpCircle } from 'lucide-react';

interface VoiceCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSample: (command: string) => void;
}

export const VoiceCommandModal: React.FC<VoiceCommandModalProps> = ({
  isOpen,
  onClose,
  onSelectSample,
}) => {
  if (!isOpen) return null;

  const englishCommands = [
    {
      action: 'Add Items (with quantity & unit)',
      examples: [
        'Add 2 cartons of milk',
        'I need 3 apples',
        'Buy some sourdough bread',
        'Put 500g paneer on the list',
        'Add 2 bottles of water',
      ],
      icon: <Sparkles className="w-4 h-4 text-emerald-400" />,
    },
    {
      action: 'Remove Items',
      examples: ['Remove milk', 'Delete eggs', 'Cancel water'],
      icon: <Trash2 className="w-4 h-4 text-rose-400" />,
    },
    {
      action: 'Mark as Bought / Purchased',
      examples: ['Mark milk as bought', 'Check off eggs', 'Bought bread'],
      icon: <Check className="w-4 h-4 text-amber-400" />,
    },
    {
      action: 'Search Catalog with Filters',
      examples: [
        'Search organic milk',
        'Find items under 5 dollars',
        'Search gluten-free bread',
      ],
      icon: <Search className="w-4 h-4 text-cyan-400" />,
    },
    {
      action: 'Clear Shopping List',
      examples: ['Clear list', 'Empty cart', 'Delete everything'],
      icon: <Trash2 className="w-4 h-4 text-slate-400" />,
    },
  ];

  const hindiCommands = [
    {
      action: 'सामान जोड़ें (मात्रा और इकाई के साथ)',
      examples: [
        'Doodh jodo (दूध जोड़ो)',
        '2 kilo aalu add karo (२ किलो आलू)',
        '3 packet bread chahiye (३ पैकेट ब्रेड)',
        'Tamatar daalo (टमाटर डालो)',
        '1 dozen ande le aao (१ दर्जन अंडे)',
      ],
      icon: <Sparkles className="w-4 h-4 text-emerald-400" />,
    },
    {
      action: 'सामान हटाएं',
      examples: ['Milk hatao', 'Eggs delete karo', 'Tamatar nikal do'],
      icon: <Trash2 className="w-4 h-4 text-rose-400" />,
    },
    {
      action: 'खरीदा हुआ मार्क करें',
      examples: ['Milk kharid liya', 'Bread mark karo', 'Eggs check karo'],
      icon: <Check className="w-4 h-4 text-amber-400" />,
    },
    {
      action: 'कैटलॉग में खोजें व फ़िल्टर करें',
      examples: [
        'Milk dhoondho',
        '5 dollar se kam wala saman dikhao',
        'Bread search karo',
      ],
      icon: <Search className="w-4 h-4 text-cyan-400" />,
    },
    {
      action: 'पूरी सूची साफ़ करें',
      examples: ['Sab saaf karo', 'List clear karo', 'Sab hatao'],
      icon: <Trash2 className="w-4 h-4 text-slate-400" />,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                Voice Commands Cheat Sheet
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-normal">
                  English & Hindi
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Click any phrase to test it immediately or speak it into your microphone.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* English Commands Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                <span className="text-xl">🇺🇸</span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  English Commands
                </h3>
              </div>

              {englishCommands.map((group, idx) => (
                <div key={idx} className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/50 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    {group.icon}
                    <span>{group.action}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.examples.map((phrase, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => {
                          onSelectSample(phrase);
                          onClose();
                        }}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-emerald-600/30 text-slate-300 hover:text-emerald-200 border border-slate-700/80 hover:border-emerald-500/50 transition flex items-center gap-1.5"
                      >
                        <Volume2 className="w-3 h-3 text-slate-500" />
                        "{phrase}"
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Hindi Commands Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                <span className="text-xl">🇮🇳</span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  Hindi / Hinglish (हिंदी)
                </h3>
              </div>

              {hindiCommands.map((group, idx) => (
                <div key={idx} className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/50 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    {group.icon}
                    <span>{group.action}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.examples.map((phrase, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => {
                          onSelectSample(phrase.split(' (')[0]);
                          onClose();
                        }}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-emerald-600/30 text-slate-300 hover:text-emerald-200 border border-slate-700/80 hover:border-emerald-500/50 transition flex items-center gap-1.5 text-left"
                      >
                        <Volume2 className="w-3 h-3 text-slate-500" />
                        "{phrase}"
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/90 flex justify-between items-center text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            Works with Web Speech API in Chrome, Edge, and Android browsers.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
