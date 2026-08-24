import type { CategoryType } from '../types';

export interface CategoryInfo {
  name: CategoryType;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export const CATEGORIES: Record<CategoryType, CategoryInfo> = {
  'Produce': {
    name: 'Produce',
    icon: '🥦',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
  },
  'Dairy & Eggs': {
    name: 'Dairy & Eggs',
    icon: '🥛',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
  },
  'Bakery': {
    name: 'Bakery',
    icon: '🍞',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
  },
  'Meat & Seafood': {
    name: 'Meat & Seafood',
    icon: '🥩',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/30',
  },
  'Pantry & Staples': {
    name: 'Pantry & Staples',
    icon: '🌾',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  'Beverages': {
    name: 'Beverages',
    icon: '🧃',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
  },
  'Snacks & Sweets': {
    name: 'Snacks & Sweets',
    icon: '🍫',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
  },
  'Household & Personal': {
    name: 'Household & Personal',
    icon: '🧼',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
  'Other': {
    name: 'Other',
    icon: '🛒',
    color: 'text-slate-400',
    bgColor: 'bg-slate-500/10',
    borderColor: 'border-slate-500/30',
  },
};

// Keyword to Category Static Map (English + Hindi/Hinglish)
export const KEYWORD_CATEGORY_MAP: Record<string, CategoryType> = {
  // Produce
  'apple': 'Produce',
  'apples': 'Produce',
  'banana': 'Produce',
  'bananas': 'Produce',
  'orange': 'Produce',
  'oranges': 'Produce',
  'mango': 'Produce',
  'mangoes': 'Produce',
  'tomato': 'Produce',
  'tomatoes': 'Produce',
  'tamatar': 'Produce',
  'potato': 'Produce',
  'potatoes': 'Produce',
  'aalu': 'Produce',
  'aloo': 'Produce',
  'onion': 'Produce',
  'onions': 'Produce',
  'pyaz': 'Produce',
  'garlic': 'Produce',
  'lahsun': 'Produce',
  'ginger': 'Produce',
  'adrak': 'Produce',
  'lemon': 'Produce',
  'lemons': 'Produce',
  'nimbu': 'Produce',
  'spinach': 'Produce',
  'palak': 'Produce',
  'cucumber': 'Produce',
  'kheera': 'Produce',
  'carrot': 'Produce',
  'carrots': 'Produce',
  'gajar': 'Produce',
  'broccoli': 'Produce',
  'lettuce': 'Produce',
  'avocado': 'Produce',
  'avocados': 'Produce',
  'strawberry': 'Produce',
  'strawberries': 'Produce',
  'blueberry': 'Produce',
  'blueberries': 'Produce',
  'watermelon': 'Produce',
  'tarbooj': 'Produce',
  'grape': 'Produce',
  'grapes': 'Produce',
  'angoor': 'Produce',
  'papaya': 'Produce',
  'papita': 'Produce',
  'coriander': 'Produce',
  'dhaniya': 'Produce',
  'mint': 'Produce',
  'pudina': 'Produce',
  'capsicum': 'Produce',
  'bell pepper': 'Produce',
  'shimla mirch': 'Produce',
  'cauliflower': 'Produce',
  'gobhi': 'Produce',
  'cabbage': 'Produce',
  'patta gobhi': 'Produce',
  'mushroom': 'Produce',
  'mushrooms': 'Produce',
  'pea': 'Produce',
  'peas': 'Produce',
  'matar': 'Produce',

  // Dairy & Eggs
  'milk': 'Dairy & Eggs',
  'doodh': 'Dairy & Eggs',
  'egg': 'Dairy & Eggs',
  'eggs': 'Dairy & Eggs',
  'ande': 'Dairy & Eggs',
  'anda': 'Dairy & Eggs',
  'cheese': 'Dairy & Eggs',
  'cheddar': 'Dairy & Eggs',
  'mozzarella': 'Dairy & Eggs',
  'paneer': 'Dairy & Eggs',
  'butter': 'Dairy & Eggs',
  'makhan': 'Dairy & Eggs',
  'yogurt': 'Dairy & Eggs',
  'curd': 'Dairy & Eggs',
  'dahi': 'Dairy & Eggs',
  'cream': 'Dairy & Eggs',
  'malai': 'Dairy & Eggs',
  'ghee': 'Dairy & Eggs',
  'tofu': 'Dairy & Eggs',
  'sour cream': 'Dairy & Eggs',
  'cottage cheese': 'Dairy & Eggs',
  'almond milk': 'Dairy & Eggs',
  'oat milk': 'Dairy & Eggs',
  'soya milk': 'Dairy & Eggs',

  // Bakery
  'bread': 'Bakery',
  'roti': 'Bakery',
  'toast': 'Bakery',
  'sourdough': 'Bakery',
  'bagel': 'Bakery',
  'bagels': 'Bakery',
  'croissant': 'Bakery',
  'croissants': 'Bakery',
  'bun': 'Bakery',
  'buns': 'Bakery',
  'muffin': 'Bakery',
  'muffins': 'Bakery',
  'pav': 'Bakery',
  'tortilla': 'Bakery',
  'tortillas': 'Bakery',
  'pita': 'Bakery',
  'cake': 'Bakery',

  // Meat & Seafood
  'chicken': 'Meat & Seafood',
  'murga': 'Meat & Seafood',
  'beef': 'Meat & Seafood',
  'mutton': 'Meat & Seafood',
  'fish': 'Meat & Seafood',
  'machli': 'Meat & Seafood',
  'salmon': 'Meat & Seafood',
  'prawns': 'Meat & Seafood',
  'shrimp': 'Meat & Seafood',
  'jheenga': 'Meat & Seafood',
  'turkey': 'Meat & Seafood',
  'pork': 'Meat & Seafood',
  'bacon': 'Meat & Seafood',
  'sausage': 'Meat & Seafood',
  'tuna': 'Meat & Seafood',

  // Pantry & Staples
  'rice': 'Pantry & Staples',
  'chawal': 'Pantry & Staples',
  'flour': 'Pantry & Staples',
  'atta': 'Pantry & Staples',
  'maida': 'Pantry & Staples',
  'sugar': 'Pantry & Staples',
  'cheeni': 'Pantry & Staples',
  'salt': 'Pantry & Staples',
  'namak': 'Pantry & Staples',
  'oil': 'Pantry & Staples',
  'tel': 'Pantry & Staples',
  'olive oil': 'Pantry & Staples',
  'dal': 'Pantry & Staples',
  'lentil': 'Pantry & Staples',
  'lentils': 'Pantry & Staples',
  'pasta': 'Pantry & Staples',
  'noodles': 'Pantry & Staples',
  'maggie': 'Pantry & Staples',
  'maggi': 'Pantry & Staples',
  'oats': 'Pantry & Staples',
  'cereal': 'Pantry & Staples',
  'sauce': 'Pantry & Staples',
  'ketchup': 'Pantry & Staples',
  'mayonnaise': 'Pantry & Staples',
  'honey': 'Pantry & Staples',
  'shahad': 'Pantry & Staples',
  'spices': 'Pantry & Staples',
  'masala': 'Pantry & Staples',
  'turmeric': 'Pantry & Staples',
  'haldi': 'Pantry & Staples',
  'chilli': 'Pantry & Staples',
  'mirch': 'Pantry & Staples',
  'cumin': 'Pantry & Staples',
  'jeera': 'Pantry & Staples',
  'vinegar': 'Pantry & Staples',
  'baking powder': 'Pantry & Staples',

  // Beverages
  'coffee': 'Beverages',
  'tea': 'Beverages',
  'chai': 'Beverages',
  'juice': 'Beverages',
  'orange juice': 'Beverages',
  'apple juice': 'Beverages',
  'soda': 'Beverages',
  'cola': 'Beverages',
  'coke': 'Beverages',
  'pepsi': 'Beverages',
  'water': 'Beverages',
  'pani': 'Beverages',
  'green tea': 'Beverages',
  'beer': 'Beverages',
  'wine': 'Beverages',
  'lemonade': 'Beverages',
  'energy drink': 'Beverages',
  'coconut water': 'Beverages',
  'nariyal pani': 'Beverages',

  // Snacks & Sweets
  'chips': 'Snacks & Sweets',
  'cookies': 'Snacks & Sweets',
  'biscuits': 'Snacks & Sweets',
  'biscuit': 'Snacks & Sweets',
  'chocolate': 'Snacks & Sweets',
  'candy': 'Snacks & Sweets',
  'ice cream': 'Snacks & Sweets',
  'popcorn': 'Snacks & Sweets',
  'nuts': 'Snacks & Sweets',
  'almonds': 'Snacks & Sweets',
  'badam': 'Snacks & Sweets',
  'cashews': 'Snacks & Sweets',
  'kaju': 'Snacks & Sweets',
  'peanut': 'Snacks & Sweets',
  'peanuts': 'Snacks & Sweets',
  'moongfali': 'Snacks & Sweets',
  'namkeen': 'Snacks & Sweets',
  'bhurji': 'Snacks & Sweets',
  'makhana': 'Snacks & Sweets',

  // Household & Personal
  'soap': 'Household & Personal',
  'sabun': 'Household & Personal',
  'shampoo': 'Household & Personal',
  'detergent': 'Household & Personal',
  'surf': 'Household & Personal',
  'toothpaste': 'Household & Personal',
  'colgate': 'Household & Personal',
  'toothbrush': 'Household & Personal',
  'dish soap': 'Household & Personal',
  'vim': 'Household & Personal',
  'paper towel': 'Household & Personal',
  'toilet paper': 'Household & Personal',
  'tissue': 'Household & Personal',
  'tissues': 'Household & Personal',
  'trash bags': 'Household & Personal',
  'hand wash': 'Household & Personal',
  'sanitizer': 'Household & Personal',
  'sponge': 'Household & Personal',
  'battery': 'Household & Personal',
  'batteries': 'Household & Personal',
};

// Auto categorization helper
export function inferCategory(rawItemName: string): CategoryType {
  const normalized = rawItemName.toLowerCase().trim();
  
  // Exact lookup
  if (KEYWORD_CATEGORY_MAP[normalized]) {
    return KEYWORD_CATEGORY_MAP[normalized];
  }

  // Substring / word matching
  const words = normalized.split(/\s+/);
  for (const word of words) {
    if (KEYWORD_CATEGORY_MAP[word]) {
      return KEYWORD_CATEGORY_MAP[word];
    }
  }

  // Multi-word phrase check
  for (const [keyword, category] of Object.entries(KEYWORD_CATEGORY_MAP)) {
    if (normalized.includes(keyword)) {
      return category;
    }
  }

  return 'Other';
}
