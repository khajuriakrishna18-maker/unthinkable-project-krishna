import React from 'react';
import { Mic, AlertTriangle, Activity } from 'lucide-react';
import type { ParsedCommand } from '../types';

interface VoiceControllerProps {
  isListening: boolean;
  isSupported: boolean;
  interimTranscript: string;
  finalTranscript: string;
  lastParsedCommand: ParsedCommand | null;
  error: string | null;
  language: 'en-US' | 'hi-IN';
  onStartListening: () => void;
  onStopListening: () => void;
}

export const VoiceController: React.FC<VoiceControllerProps> = ({
  isListening,
  isSupported,
  interimTranscript,
  finalTranscript,
  lastParsedCommand,
  error,
  language,
  onStartListening,
  onStopListening,
}) => {
  const handleToggleMic = () => {
    if (isListening) {
      onStopListening();
    } else {
      onStartListening();
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700/80 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-col items-center text-center max-w-xl mx-auto space-y-5">
        {/* Main Microphone Button */}
        <div className="relative group">
          {/* Animated pulse rings when listening */}
          {isListening && (
            <>
              <div className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" />
              <div className="absolute -inset-3 rounded-full bg-emerald-500/20 animate-pulse" />
            </>
          )}

          <button
            onClick={handleToggleMic}
            disabled={!isSupported}
            className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 shadow-xl ${
              isListening
                ? 'bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 mic-active-glow ring-4 ring-emerald-400/50'
                : 'bg-gradient-to-br from-slate-700 to-slate-800 text-white hover:from-slate-600 hover:to-slate-700 border-2 border-slate-600 hover:border-emerald-500/50 hover:shadow-emerald-500/10'
            } ${!isSupported ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            aria-label={isListening ? 'Stop listening' : 'Start voice recognition'}
          >
            {isListening ? (
              <>
                <Mic className="w-9 h-9 sm:w-11 sm:h-11 animate-bounce" />
                <span className="text-[11px] font-extrabold uppercase tracking-wider mt-1">
                  Listening
                </span>
              </>
            ) : (
              <>
                <Mic className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white mt-1">
                  Tap to Speak
                </span>
              </>
            )}
          </button>
        </div>

        {/* Dynamic Soundwave Visualizer Bars */}
        {isListening ? (
          <div className="flex items-center justify-center gap-1.5 h-10 px-4 py-2 rounded-full bg-slate-900/60 border border-emerald-500/30 animate-in fade-in">
            <span className="w-1.5 bg-emerald-400 rounded-full animate-soundwave-1" />
            <span className="w-1.5 bg-emerald-400 rounded-full animate-soundwave-2" />
            <span className="w-1.5 bg-emerald-400 rounded-full animate-soundwave-3" />
            <span className="w-1.5 bg-teal-400 rounded-full animate-soundwave-4" />
            <span className="w-1.5 bg-emerald-400 rounded-full animate-soundwave-5" />
            <span className="text-xs font-semibold text-emerald-300 ml-2 tracking-wide">
              {language === 'hi-IN' ? 'सुन रहा हूँ... बोलिए' : 'Listening... Speak naturally'}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span>
              {language === 'hi-IN'
                ? 'माइक दबाएं और कहें: "2 किलो आलू जोड़ो" या "दूध हटाओ"'
                : 'Press mic and say: "Add 2 cartons of milk" or "Find apples under $5"'}
            </span>
          </div>
        )}

        {/* Live Transcript & Interpretation Card */}
        <div className="w-full bg-slate-900/80 rounded-2xl border border-slate-700/80 p-4 min-h-[84px] flex flex-col justify-center transition-all">
          {interimTranscript ? (
            <div className="flex items-center justify-center gap-2 text-slate-300 text-base italic animate-pulse">
              <Activity className="w-4 h-4 text-emerald-400 animate-spin" />
              <span>"{interimTranscript}..."</span>
            </div>
          ) : finalTranscript ? (
            <div className="space-y-1.5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Recognized Speech:
              </p>
              <p className="text-sm sm:text-base font-bold text-white break-words">
                "{finalTranscript}"
              </p>
              {lastParsedCommand && (
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                    {lastParsedCommand.intent}
                  </span>
                  <span className="text-slate-300">{lastParsedCommand.feedbackMessage}</span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-slate-400 italic">
              Live transcription and intent matching will appear here in real-time...
            </p>
          )}
        </div>

        {/* Error / Unsupported Browser Warning Banner */}
        {!isSupported && (
          <div className="w-full flex items-start gap-3 p-3.5 rounded-xl bg-amber-950/70 border border-amber-500/40 text-amber-200 text-xs text-left">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Web Speech API Not Supported In This Browser</p>
              <p className="mt-0.5 opacity-90">
                Please switch to Google Chrome, Microsoft Edge, or Android Chrome for voice input. You can also use the text command bar below to simulate voice commands!
              </p>
            </div>
          </div>
        )}

        {error && isSupported && (
          <div className="w-full flex items-start gap-3 p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs text-left">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Voice Input Notice</p>
              <p className="mt-0.5 opacity-90">{error}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
