export type CategoryType =
  | 'Produce'
  | 'Dairy & Eggs'
  | 'Bakery'
  | 'Meat & Seafood'
  | 'Pantry & Staples'
  | 'Beverages'
  | 'Snacks & Sweets'
  | 'Household & Personal'
  | 'Other';

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit?: string;
  category: CategoryType;
  checked: boolean;
  estimatedPrice?: number;
  createdAt: number;
  addedViaVoice?: boolean;
}

export interface CatalogProduct {
  id: string;
  name: string;
  brand: string;
  category: CategoryType;
  price: number;
  size: string;
  tags: string[];
  inStock: boolean;
  image?: string;
}

export interface PurchaseHistoryItem {
  id: string;
  name: string;
  category: CategoryType;
  timesPurchased: number;
  lastPurchasedDaysAgo: number;
  typicalQuantity: number;
  typicalUnit?: string;
}

export interface SeasonalItem {
  id: string;
  name: string;
  category: CategoryType;
  season: 'spring' | 'summer' | 'autumn' | 'winter' | 'all';
  peakMonths: number[]; // 1-12
  reason: string;
  typicalUnit?: string;
}

export interface SubstituteOption {
  original: string;
  substitute: string;
  category: CategoryType;
  benefit: string; // e.g. 'Dairy-free & lower calories', 'Zero refined sugar'
}

export type VoiceIntentType =
  | 'ADD_ITEM'
  | 'REMOVE_ITEM'
  | 'TOGGLE_CHECK'
  | 'CLEAR_LIST'
  | 'SEARCH_CATALOG'
  | 'GET_SUGGESTIONS'
  | 'HELP'
  | 'UNKNOWN';

export interface ParsedCommand {
  rawTranscript: string;
  intent: VoiceIntentType;
  language: 'en-US' | 'hi-IN';
  slots: {
    itemName?: string;
    quantity?: number;
    unit?: string;
    category?: CategoryType;
    maxPrice?: number;
    brand?: string;
    keyword?: string;
  };
  confidence: number;
  feedbackMessage: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
  timestamp: number;
}
