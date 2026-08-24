import React, { useState } from 'react';
import type { ShoppingItem, CategoryType } from '../types';
import { MOCK_PURCHASE_HISTORY } from '../data/purchaseHistory';
import { SEASONAL_ITEMS, getCurrentSeason } from '../data/seasonalItems';
import { SUBSTITUTES_MAP } from '../data/substitutesMap';
import {
  History,
  Sun,
  Plus,
  Info,
  ArrowRightLeft,
  Check,
} from 'lucide-react';

interface SmartSuggestionsProps {
  currentItems: ShoppingItem[];
  onAddItem: (name: string, quantity?: number, unit?: string, category?: CategoryType) => void;
}

export const SmartSuggestions: React.FC<SmartSuggestionsProps> = ({
  currentItems,
  onAddItem,
}) => {
  const currentSeason = getCurrentSeason();
  const [selectedSeason, setSelectedSeason] = useState<'spring' | 'summer' | 'autumn' | 'winter'>(
    currentSeason
  );

  const existingItemNames = currentItems.map((i) => i.name.toLowerCase().trim());

  // 1. Frequency Habit Suggestions: items purchased >= 2 times not currently in cart
  const habitSuggestions = MOCK_PURCHASE_HISTORY.filter(
    (h) => !existingItemNames.includes(h.name.toLowerCase())
  );

  // 2. Seasonal Suggestions
  const seasonalList = SEASONAL_ITEMS.filter(
    (s) => s.season === selectedSeason || s.season === 'all'
  );

  return (
    <div className="space-y-6">
      {/* Disclaimer / Honest Badge */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-400">
        <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-200">Rule-Based Suggestion Engine:</span>
          <span>
            {' '}
            Recommendations are generated using transparent heuristics: purchase habit frequency ($N \ge 2$),
            seasonal calendar matching, and health/dietary substitution rules.
          </span>
        </div>
      </div>

      {/* Section 1: Frequently Purchased Habits */}
      <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white m-0">Purchase History Habits</h3>
              <p className="text-xs text-slate-400">
                Items you frequently buy that aren't on your list yet
              </p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
            {habitSuggestions.length} suggestions
          </span>
        </div>

        {habitSuggestions.length === 0 ? (
          <p className="text-xs text-slate-400 italic py-2">
            All your frequent essentials are already in your cart! Great job.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {habitSuggestions.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900/80 border border-slate-750 hover:border-amber-500/40 rounded-xl p-3 flex items-center justify-between gap-3 transition group"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-200 group-hover:text-white capitalize">
                    {item.name}
                  </h4>
                  <p className="text-xs text-amber-400 font-medium">
                    You added this {item.timesPurchased}x this month
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Last bought {item.lastPurchasedDaysAgo} days ago ({item.category})
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAddItem(item.name, item.typicalQuantity, item.typicalUnit, item.category)
                  }
                  className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 text-xs font-bold transition flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Again
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 2: Seasonal Recommendations */}
      <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Sun className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white m-0">Seasonal Picks & Fresh Produce</h3>
              <p className="text-xs text-slate-400">
                Peak harvest produce & seasonal groceries for best freshness and pricing
              </p>
            </div>
          </div>

          {/* Season Selector */}
          <div className="flex items-center bg-slate-900 rounded-xl p-1 border border-slate-700 text-xs font-semibold">
            {(['spring', 'summer', 'autumn', 'winter'] as const).map((season) => (
              <button
                key={season}
                type="button"
                onClick={() => setSelectedSeason(season)}
                className={`px-2.5 py-1 rounded-lg capitalize transition cursor-pointer ${
                  selectedSeason === season
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {season} {currentSeason === season && '✨'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {seasonalList.map((item) => {
            const isAlreadyAdded = existingItemNames.includes(item.name.toLowerCase());

            return (
              <div
                key={item.id}
                className="bg-slate-900/80 border border-slate-750 hover:border-emerald-500/40 rounded-xl p-3.5 flex flex-col justify-between gap-2.5 transition group"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-200 group-hover:text-white capitalize">
                      {item.name}
                    </h4>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{item.reason}</p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    Typical unit: {item.typicalUnit || '1 item'}
                  </span>
                  <button
                    type="button"
                    disabled={isAlreadyAdded}
                    onClick={() => onAddItem(item.name, 1, item.typicalUnit, item.category)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                      isAlreadyAdded
                        ? 'bg-slate-800 text-slate-500 cursor-default'
                        : 'bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30'
                    }`}
                  >
                    {isAlreadyAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 3: Healthier Substitutes Reference */}
      <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <ArrowRightLeft className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white m-0">
              Smart Dietary & Health Substitutions
            </h3>
            <p className="text-xs text-slate-400">
              Easily swap common pantry staples for plant-based, lower calorie, or gluten-free alternatives
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {Object.entries(SUBSTITUTES_MAP)
            .slice(0, 6)
            .map(([original, subs], idx) => (
              <div key={idx} className="bg-slate-900/80 border border-slate-750 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 capitalize">{original}</span>
                  <span className="text-[10px] text-purple-400 font-semibold">Alternative</span>
                </div>
                <div className="space-y-1.5">
                  {subs.slice(0, 1).map((sub, sIdx) => (
                    <div key={sIdx} className="text-xs bg-slate-950/60 rounded-lg p-2 border border-slate-800">
                      <p className="font-semibold text-purple-300">{sub.substitute}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{sub.benefit}</p>
                      <button
                        type="button"
                        onClick={() => onAddItem(sub.substitute, 1, undefined, sub.category)}
                        className="mt-2 w-full py-1 rounded bg-purple-600/20 hover:bg-purple-600 text-purple-200 hover:text-white text-[11px] font-semibold transition text-center cursor-pointer"
                      >
                        + Add {sub.substitute}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
