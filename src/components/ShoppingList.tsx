import React, { useState } from 'react';
import type { ShoppingItem, CategoryType } from '../types';
import { CATEGORIES } from '../data/categoryTaxonomy';
import { findSubstitutes } from '../data/substitutesMap';
import {
  Check,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  ShoppingBag,
  ArrowRightLeft,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ShoppingListProps {
  items: ShoppingItem[];
  onToggleCheck: (id: string) => void;
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onDeleteItem: (id: string) => void;
  onAddItem: (name: string, quantity?: number, unit?: string, category?: CategoryType) => void;
  onSwapSubstitute: (originalId: string, substituteName: string, substituteCategory: CategoryType) => void;
  onExportList: () => void;
}

export const ShoppingList: React.FC<ShoppingListProps> = ({
  items,
  onToggleCheck,
  onUpdateQuantity,
  onDeleteItem,
  onAddItem,
  onSwapSubstitute,
}) => {
  const [manualName, setManualName] = useState('');
  const [manualQty, setManualQty] = useState(1);
  const [manualUnit, setManualUnit] = useState('');
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName.trim()) return;
    onAddItem(manualName.trim(), manualQty, manualUnit.trim() || undefined);
    setManualName('');
    setManualQty(1);
    setManualUnit('');
  };

  const toggleCategoryCollapse = (category: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  // Group items by category
  const groupedItems = items.reduce<Record<CategoryType, ShoppingItem[]>>((acc, item) => {
    const cat = item.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {} as Record<CategoryType, ShoppingItem[]>);

  const completedCount = items.filter((i) => i.checked).length;
  const totalCount = items.length;
  const progressPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const triggerCheck = (item: ShoppingItem) => {
    if (!item.checked && completedCount + 1 === totalCount && totalCount > 0) {
      // Trigger festive confetti on list completion!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
    onToggleCheck(item.id);
  };

  return (
    <div className="space-y-6">
      {/* Header & Quick Manual Add */}
      <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 m-0">
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              <span>My Shopping List</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-700 text-slate-300 font-normal">
                {totalCount} items
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Add items by voice commands or using the quick manual form below.
            </p>
          </div>

          {totalCount > 0 && (
            <div className="flex items-center gap-3">
              <div className="w-32 bg-slate-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-emerald-400">
                {progressPercent}% Done
              </span>
            </div>
          )}
        </div>

        {/* Quick Add Bar */}
        <form onSubmit={handleManualAdd} className="flex flex-wrap sm:flex-nowrap gap-2">
          <input
            type="text"
            value={manualName}
            onChange={(e) => setManualName(e.target.value)}
            placeholder="Item name (e.g. Sourdough Bread, 2L Milk, Apples)"
            className="flex-1 min-w-[160px] px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
          />
          <div className="flex gap-2">
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={manualQty}
              onChange={(e) => setManualQty(parseFloat(e.target.value) || 1)}
              className="w-16 px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white text-center focus:outline-none focus:border-emerald-500"
              title="Quantity"
            />
            <input
              type="text"
              value={manualUnit}
              onChange={(e) => setManualUnit(e.target.value)}
              placeholder="Unit (optional)"
              className="w-24 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={!manualName.trim()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-sm flex items-center gap-1 transition shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </form>
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="bg-slate-850/60 border border-dashed border-slate-700 rounded-3xl p-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-200">Your Shopping List is Empty</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Press the microphone above and speak your items, or pick from popular essentials below:
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {[
              { name: 'Whole Milk', qty: 1, unit: 'gallon' },
              { name: 'Brown Eggs', qty: 1, unit: 'dozen' },
              { name: 'Alphonso Mangoes', qty: 1, unit: 'box' },
              { name: 'Organic Bananas', qty: 1, unit: 'bunch' },
              { name: 'Sourdough Bread', qty: 1, unit: 'loaf' },
            ].map((starter, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onAddItem(starter.name, starter.qty, starter.unit)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/40 text-xs font-medium text-slate-300 hover:text-emerald-300 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {starter.name} ({starter.qty} {starter.unit})
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Categorized List Groups */
        <div className="space-y-4">
          {Object.entries(groupedItems).map(([category, catItems]) => {
            const catInfo = CATEGORIES[category as CategoryType] || CATEGORIES['Other'];
            const isCollapsed = collapsedCategories[category] || false;
            const catCheckedCount = catItems.filter((i) => i.checked).length;

            return (
              <div
                key={category}
                className="bg-slate-800/70 border border-slate-700/70 rounded-2xl overflow-hidden shadow-lg transition-all"
              >
                {/* Category Header */}
                <button
                  type="button"
                  onClick={() => toggleCategoryCollapse(category)}
                  className="w-full px-4 py-3 bg-slate-800/90 hover:bg-slate-750 flex items-center justify-between border-b border-slate-700/60 transition text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{catInfo.icon}</span>
                    <span className="font-bold text-sm text-slate-100 tracking-wide">
                      {category}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-900 text-slate-400 font-medium">
                      {catCheckedCount}/{catItems.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    {isCollapsed ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronUp className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Items in Category */}
                {!isCollapsed && (
                  <div className="divide-y divide-slate-700/40 p-2 space-y-1">
                    {catItems.map((item) => {
                      const substitutes = findSubstitutes(item.name);

                      return (
                        <div
                          key={item.id}
                          className={`group flex flex-col p-3 rounded-xl transition-all ${
                            item.checked
                              ? 'bg-slate-900/40 opacity-60'
                              : 'bg-slate-900/80 hover:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            {/* Checkbox and Title */}
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => triggerCheck(item)}
                                className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all cursor-pointer ${
                                  item.checked
                                    ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-md shadow-emerald-500/30'
                                    : 'border-slate-600 bg-slate-800 hover:border-emerald-400'
                                }`}
                                aria-label={item.checked ? 'Mark as active' : 'Mark as bought'}
                              >
                                {item.checked && <Check className="w-4 h-4 stroke-[3]" />}
                              </button>

                              <div className="min-w-0">
                                <p
                                  className={`text-sm font-semibold capitalize break-words transition-all ${
                                    item.checked
                                      ? 'line-through text-slate-400'
                                      : 'text-slate-100 group-hover:text-white'
                                  }`}
                                >
                                  {item.name}
                                </p>
                                {item.addedViaVoice && (
                                  <span className="text-[10px] text-emerald-400/80 flex items-center gap-1">
                                    <Sparkles className="w-2.5 h-2.5" /> Added via voice
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Quantity Controls & Actions */}
                            <div className="flex items-center gap-2">
                              <div className="flex items-center bg-slate-800 rounded-lg border border-slate-700 p-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                  className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
                                  title="Decrease quantity"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 text-xs font-bold text-slate-200 min-w-[28px] text-center">
                                  {item.quantity} {item.unit || ''}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                  className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
                                  title="Increase quantity"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => onDeleteItem(item.id)}
                                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition cursor-pointer"
                                title="Delete item"
                                aria-label="Delete item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Contextual Substitute Suggestion Banner */}
                          {!item.checked && substitutes.length > 0 && (
                            <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs">
                              <span className="text-amber-300 flex items-center gap-1 font-medium">
                                <Sparkles className="w-3 h-3 text-amber-400" />
                                Healthier Substitute:
                              </span>
                              {substitutes.slice(0, 1).map((sub, sIdx) => (
                                <div key={sIdx} className="flex items-center gap-2">
                                  <span className="text-slate-300">
                                    {sub.substitute} ({sub.benefit})
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onSwapSubstitute(item.id, sub.substitute, sub.category)
                                    }
                                    className="px-2 py-0.5 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/30 text-[11px] font-semibold transition flex items-center gap-1 cursor-pointer"
                                  >
                                    <ArrowRightLeft className="w-3 h-3" />
                                    Swap
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
