import type { SeasonalItem } from '../types';

export const SEASONAL_ITEMS: SeasonalItem[] = [
  // Summer (Jun - Aug, peak months 6, 7, 8)
  {
    id: 'season-1',
    name: 'Seedless Watermelon',
    category: 'Produce',
    season: 'summer',
    peakMonths: [5, 6, 7, 8],
    reason: 'Peak hydration & sweetest taste during summer heat',
    typicalUnit: 'whole',
  },
  {
    id: 'season-2',
    name: 'Alphonso Mangoes',
    category: 'Produce',
    season: 'summer',
    peakMonths: [4, 5, 6, 7, 8],
    reason: 'King of fruits in peak harvest sweetness',
    typicalUnit: 'box',
  },
  {
    id: 'season-3',
    name: 'Pure Coconut Water',
    category: 'Beverages',
    season: 'summer',
    peakMonths: [5, 6, 7, 8, 9],
    reason: 'Natural electrolyte replenishment for sunny days',
    typicalUnit: 'bottles',
  },
  {
    id: 'season-4',
    name: 'Sweet Corn on the Cob',
    category: 'Produce',
    season: 'summer',
    peakMonths: [6, 7, 8, 9],
    reason: 'Freshly harvested tender sweet corn perfect for grilling',
    typicalUnit: 'ears',
  },

  // Autumn (Sep - Nov, peak months 9, 10, 11)
  {
    id: 'season-5',
    name: 'Honeycrisp Apples',
    category: 'Produce',
    season: 'autumn',
    peakMonths: [9, 10, 11],
    reason: 'Crisp autumn orchard harvest at peak crunch',
    typicalUnit: 'bag',
  },
  {
    id: 'season-6',
    name: 'Sugar Pie Pumpkins',
    category: 'Produce',
    season: 'autumn',
    peakMonths: [9, 10, 11],
    reason: 'Great for warming soups, pies, and autumn roasting',
    typicalUnit: 'pcs',
  },
  {
    id: 'season-7',
    name: 'Ground Cinnamon & Chai Spices',
    category: 'Pantry & Staples',
    season: 'autumn',
    peakMonths: [9, 10, 11, 12],
    reason: 'Cozy warming spices for cool fall mornings',
    typicalUnit: 'jar',
  },
  {
    id: 'season-8',
    name: 'Butternut Squash',
    category: 'Produce',
    season: 'autumn',
    peakMonths: [9, 10, 11],
    reason: 'Nutrient-rich seasonal favorite for comforting stews',
    typicalUnit: 'pcs',
  },

  // Winter (Dec - Feb, peak months 12, 1, 2)
  {
    id: 'season-9',
    name: 'Navel Oranges & Tangerines',
    category: 'Produce',
    season: 'winter',
    peakMonths: [11, 12, 1, 2],
    reason: 'High vitamin C boost to support winter immunity',
    typicalUnit: 'bag',
  },
  {
    id: 'season-10',
    name: 'Fresh Root Ginger',
    category: 'Produce',
    season: 'winter',
    peakMonths: [11, 12, 1, 2, 3],
    reason: 'Natural anti-inflammatory & warming herbal tea base',
    typicalUnit: 'root',
  },
  {
    id: 'season-11',
    name: 'Dark Hot Cocoa Blend',
    category: 'Beverages',
    season: 'winter',
    peakMonths: [11, 12, 1, 2],
    reason: 'Comforting rich cocoa for chilly evenings',
    typicalUnit: 'tin',
  },
  {
    id: 'season-12',
    name: 'Fresh Winter Spinach (Palak)',
    category: 'Produce',
    season: 'winter',
    peakMonths: [11, 12, 1, 2],
    reason: 'Tender dark winter greens rich in iron and folates',
    typicalUnit: 'bunch',
  },

  // Spring (Mar - May, peak months 3, 4, 5)
  {
    id: 'season-13',
    name: 'Fresh Strawberries',
    category: 'Produce',
    season: 'spring',
    peakMonths: [3, 4, 5],
    reason: 'Early spring berry crop juicy & antioxidant-packed',
    typicalUnit: 'punnet',
  },
  {
    id: 'season-14',
    name: 'Green Asparagus',
    category: 'Produce',
    season: 'spring',
    peakMonths: [3, 4, 5],
    reason: 'Tender spring stalks rich in prebiotic fiber',
    typicalUnit: 'bunch',
  },
  {
    id: 'season-15',
    name: 'Fresh Mint & Basil',
    category: 'Produce',
    season: 'spring',
    peakMonths: [3, 4, 5, 6],
    reason: 'Fragrant spring herbs for refreshing dressings and salads',
    typicalUnit: 'bunch',
  },
];

export function getCurrentSeason(): 'spring' | 'summer' | 'autumn' | 'winter' {
  const month = new Date().getMonth() + 1; // 1-12
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}
