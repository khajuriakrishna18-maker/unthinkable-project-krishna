import { useState, useCallback } from 'react';
import type { ShoppingItem, CategoryType, ToastMessage, ParsedCommand } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { parseVoiceCommand } from './utils/nlpParser';
import { inferCategory } from './data/categoryTaxonomy';
import { speakFeedback } from './utils/speechSynthesizer';

import { Header } from './components/Header';
import { VoiceController } from './components/VoiceController';
import { FallbackVoiceInput } from './components/FallbackVoiceInput';
import { ShoppingList } from './components/ShoppingList';
import { SmartSuggestions } from './components/SmartSuggestions';
import { ProductCatalogSearch } from './components/ProductCatalogSearch';
import { VoiceCommandModal } from './components/VoiceCommandModal';
import { ToastContainer } from './components/Toast';

import { ShoppingCart, Sparkles, Search } from 'lucide-react';

const INITIAL_STARTER_ITEMS: ShoppingItem[] = [
  {
    id: 'item-init-1',
    name: 'Organic Whole Milk',
    quantity: 1,
    unit: 'gallon',
    category: 'Dairy & Eggs',
    checked: false,
    estimatedPrice: 4.89,
    createdAt: Date.now() - 3600000,
    addedViaVoice: false,
  },
  {
    id: 'item-init-2',
    name: 'Honeycrisp Apples',
    quantity: 3,
    unit: 'pcs',
    category: 'Produce',
    checked: false,
    estimatedPrice: 4.99,
    createdAt: Date.now() - 1800000,
    addedViaVoice: true,
  },
  {
    id: 'item-init-3',
    name: 'Artisan Sourdough Bread',
    quantity: 1,
    unit: 'loaf',
    category: 'Bakery',
    checked: true,
    estimatedPrice: 4.49,
    createdAt: Date.now() - 900000,
    addedViaVoice: false,
  },
];

export function App() {
  // State with LocalStorage persistence
  const [items, setItems] = useLocalStorage<ShoppingItem[]>('shopvoice_items', INITIAL_STARTER_ITEMS);
  const [language, setLanguage] = useLocalStorage<'en-US' | 'hi-IN'>('shopvoice_lang', 'en-US');
  const [soundEnabled, setSoundEnabled] = useLocalStorage<boolean>('shopvoice_sound', true);

  // Active view tab
  const [activeTab, setActiveTab] = useState<'list' | 'suggestions' | 'catalog'>('list');

  // Modals & Feedback
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [lastParsedCommand, setLastParsedCommand] = useState<ParsedCommand | null>(null);

  // Catalog search state triggered by voice
  const [catalogQuery, setCatalogQuery] = useState<{ query: string; maxPrice?: number }>({
    query: '',
    maxPrice: undefined,
  });

  // Toast Notification Helper
  const addToast = useCallback(
    (type: 'success' | 'info' | 'warning' | 'error', title: string, description?: string) => {
      const newToast: ToastMessage = {
        id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        type,
        title,
        description,
        timestamp: Date.now(),
      };
      setToasts((prev) => [...prev.slice(-4), newToast]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Voice Command Execution Core
  const executeCommand = useCallback(
    (rawText: string) => {
      if (!rawText.trim()) return;

      const parsed = parseVoiceCommand(rawText, language);
      setLastParsedCommand(parsed);

      // Play audio TTS feedback if enabled
      if (soundEnabled) {
        speakFeedback(parsed.feedbackMessage, language);
      }

      switch (parsed.intent) {
        case 'ADD_ITEM': {
          const { itemName, quantity = 1, unit, category } = parsed.slots;
          if (!itemName) break;

          const deducedCategory = category || inferCategory(itemName);

          setItems((prev) => {
            // Check if item already exists (case-insensitive)
            const existingIdx = prev.findIndex(
              (i) => i.name.toLowerCase().trim() === itemName.toLowerCase().trim()
            );

            if (existingIdx >= 0) {
              const updated = [...prev];
              updated[existingIdx] = {
                ...updated[existingIdx],
                quantity: updated[existingIdx].quantity + quantity,
                checked: false,
              };
              return updated;
            }

            const newItem: ShoppingItem = {
              id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              name: itemName,
              quantity,
              unit,
              category: deducedCategory,
              checked: false,
              createdAt: Date.now(),
              addedViaVoice: true,
            };
            return [newItem, ...prev];
          });

          setActiveTab('list');
          addToast('success', parsed.feedbackMessage, `Added to category: ${deducedCategory}`);
          break;
        }

        case 'REMOVE_ITEM': {
          const { itemName } = parsed.slots;
          if (!itemName) break;

          setItems((prev) => {
            const initialLen = prev.length;
            const updated = prev.filter(
              (i) => !i.name.toLowerCase().includes(itemName.toLowerCase())
            );
            if (updated.length === initialLen) {
              addToast(
                'warning',
                `"${itemName}" not found in list`,
                'Check spelling or view active list items.'
              );
              return prev;
            }
            addToast('info', parsed.feedbackMessage);
            return updated;
          });
          break;
        }

        case 'TOGGLE_CHECK': {
          const { itemName } = parsed.slots;
          if (!itemName) break;

          setItems((prev) => {
            const itemIdx = prev.findIndex((i) =>
              i.name.toLowerCase().includes(itemName.toLowerCase())
            );
            if (itemIdx === -1) {
              addToast('warning', `Could not find "${itemName}" to check off.`);
              return prev;
            }
            const updated = [...prev];
            updated[itemIdx] = {
              ...updated[itemIdx],
              checked: !updated[itemIdx].checked,
            };
            addToast('success', parsed.feedbackMessage);
            return updated;
          });
          break;
        }

        case 'CLEAR_LIST': {
          setItems([]);
          addToast('info', parsed.feedbackMessage, 'All items cleared from your cart.');
          break;
        }

        case 'SEARCH_CATALOG': {
          const { keyword = '', maxPrice } = parsed.slots;
          setCatalogQuery({
            query: keyword,
            maxPrice,
          });
          setActiveTab('catalog');
          addToast('info', parsed.feedbackMessage);
          break;
        }

        case 'GET_SUGGESTIONS': {
          setActiveTab('suggestions');
          addToast('info', parsed.feedbackMessage);
          break;
        }

        case 'HELP': {
          setIsHelpModalOpen(true);
          addToast('info', parsed.feedbackMessage);
          break;
        }

        case 'UNKNOWN':
        default: {
          addToast('warning', parsed.feedbackMessage, 'Try saying "add 2 apples" or "help".');
          break;
        }
      }
    },
    [language, soundEnabled, setItems, addToast]
  );

  // Initialize Web Speech Hook
  const {
    isListening,
    interimTranscript,
    finalTranscript,
    error,
    isSupported,
    startListening,
    stopListening,
  } = useSpeechRecognition({
    language,
    onResult: (finalText) => {
      executeCommand(finalText);
    },
    onError: (err) => {
      addToast('error', 'Microphone Error', err);
    },
  });

  // Manual list modifications
  const handleAddItem = (
    name: string,
    quantity: number = 1,
    unit?: string,
    category?: CategoryType,
    price?: number
  ) => {
    const deducedCategory = category || inferCategory(name);
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.name.toLowerCase().trim() === name.toLowerCase().trim()
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
          checked: false,
        };
        return updated;
      }

      const newItem: ShoppingItem = {
        id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        name,
        quantity,
        unit,
        category: deducedCategory,
        checked: false,
        estimatedPrice: price,
        createdAt: Date.now(),
        addedViaVoice: false,
      };
      return [newItem, ...prev];
    });

    addToast('success', `Added ${quantity} ${name}`, `Category: ${deducedCategory}`);
    if (soundEnabled) {
      speakFeedback(`Added ${quantity} ${name} to ${deducedCategory}`, language);
    }
  };

  const handleToggleCheck = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
    );
  };

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleDeleteItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: newQuantity } : i))
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    addToast('info', 'Item removed');
  };

  const handleSwapSubstitute = (
    originalId: string,
    substituteName: string,
    substituteCategory: CategoryType
  ) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === originalId
          ? {
              ...i,
              name: substituteName,
              category: substituteCategory,
              addedViaVoice: false,
            }
          : i
      )
    );
    addToast(
      'success',
      `Swapped to ${substituteName}`,
      `Updated category to ${substituteCategory}`
    );
    if (soundEnabled) {
      speakFeedback(`Swapped to ${substituteName}`, language);
    }
  };

  const handleExportList = () => {
    if (items.length === 0) return;
    const formatted = items
      .map(
        (i) =>
          `[${i.checked ? 'x' : ' '}] ${i.name} - ${i.quantity} ${i.unit || ''} (${i.category})`
      )
      .join('\n');

    navigator.clipboard.writeText(`🛒 MY SHOPPING LIST\n\n${formatted}\n\nGenerated via ShopVoice`);
    addToast('success', 'Shopping List Copied!', 'List formatted and copied to clipboard.');
  };

  const addedNames = items.map((i) => i.name.toLowerCase().trim());

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans pb-16">
      {/* Top Navigation Header */}
      <Header
        language={language}
        onToggleLanguage={() =>
          setLanguage((prev) => (prev === 'en-US' ? 'hi-IN' : 'en-US'))
        }
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onOpenHelp={() => setIsHelpModalOpen(true)}
        items={items}
        onClearList={() => {
          if (window.confirm('Are you sure you want to clear your entire shopping list?')) {
            setItems([]);
            addToast('info', 'Shopping list cleared.');
          }
        }}
        onExportList={handleExportList}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Hero Voice Controller */}
        <VoiceController
          isListening={isListening}
          isSupported={isSupported}
          interimTranscript={interimTranscript}
          finalTranscript={finalTranscript}
          lastParsedCommand={lastParsedCommand}
          error={error}
          language={language}
          onStartListening={startListening}
          onStopListening={stopListening}
        />

        {/* Fallback Command Simulator & Quick Test Bar */}
        <FallbackVoiceInput
          language={language}
          onExecuteCommand={executeCommand}
        />

        {/* View Switcher Tabs */}
        <div className="flex items-center justify-center sm:justify-start gap-2 border-b border-slate-800 pb-2">
          <button
            type="button"
            onClick={() => setActiveTab('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeTab === 'list'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Shopping List</span>
            <span className="px-1.5 py-0.5 rounded-full bg-slate-800 text-[11px] font-semibold">
              {items.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('suggestions')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeTab === 'suggestions'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Smart Suggestions</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
              activeTab === 'catalog'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Product Catalog</span>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'list' && (
          <ShoppingList
            items={items}
            onToggleCheck={handleToggleCheck}
            onUpdateQuantity={handleUpdateQuantity}
            onDeleteItem={handleDeleteItem}
            onAddItem={handleAddItem}
            onSwapSubstitute={handleSwapSubstitute}
            onExportList={handleExportList}
          />
        )}

        {activeTab === 'suggestions' && (
          <SmartSuggestions
            currentItems={items}
            onAddItem={handleAddItem}
          />
        )}

        {activeTab === 'catalog' && (
          <ProductCatalogSearch
            initialSearchQuery={catalogQuery.query}
            initialMaxPrice={catalogQuery.maxPrice}
            onAddItem={handleAddItem}
            addedItemNames={addedNames}
          />
        )}
      </main>

      {/* Voice Commands Cheat Sheet Modal */}
      <VoiceCommandModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
        onSelectSample={executeCommand}
      />

      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
