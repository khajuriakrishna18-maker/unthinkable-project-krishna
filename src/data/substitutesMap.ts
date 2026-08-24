import type { SubstituteOption } from '../types';

export const SUBSTITUTES_MAP: Record<string, SubstituteOption[]> = {
  milk: [
    {
      original: 'Milk',
      substitute: 'Almond Milk',
      category: 'Dairy & Eggs',
      benefit: 'Dairy-free, lactose-free & lower calories',
    },
    {
      original: 'Milk',
      substitute: 'Creamy Oat Milk',
      category: 'Dairy & Eggs',
      benefit: 'Plant-based, naturally sweet & rich in beta-glucans',
    },
  ],
  'whole milk': [
    {
      original: 'Whole Milk',
      substitute: 'Almond Milk',
      category: 'Dairy & Eggs',
      benefit: 'Dairy-free & 50% fewer calories',
    },
    {
      original: 'Whole Milk',
      substitute: 'Oat Milk',
      category: 'Dairy & Eggs',
      benefit: 'Plant-based barista favorite',
    },
  ],
  doodh: [
    {
      original: 'Doodh',
      substitute: 'Almond Milk (Badam Milk)',
      category: 'Dairy & Eggs',
      benefit: 'Dairy-free lactose-free option',
    },
    {
      original: 'Doodh',
      substitute: 'Soya Milk',
      category: 'Dairy & Eggs',
      benefit: 'Plant protein-rich alternative',
    },
  ],
  bread: [
    {
      original: 'Bread',
      substitute: '100% Whole Wheat Bread',
      category: 'Bakery',
      benefit: 'Higher fiber & complex carbohydrates',
    },
    {
      original: 'Bread',
      substitute: 'Artisan Sourdough Bread',
      category: 'Bakery',
      benefit: 'Naturally fermented & easier on digestion',
    },
  ],
  'white bread': [
    {
      original: 'White Bread',
      substitute: 'Whole Wheat Bread',
      category: 'Bakery',
      benefit: '3x more dietary fiber & lower glycemic index',
    },
    {
      original: 'White Bread',
      substitute: 'Gluten-Free Bread',
      category: 'Bakery',
      benefit: 'Celiac-friendly & non-inflammatory',
    },
  ],
  sugar: [
    {
      original: 'Sugar',
      substitute: 'Raw Organic Honey',
      category: 'Pantry & Staples',
      benefit: 'Natural antioxidants & lower glycemic index',
    },
    {
      original: 'Sugar',
      substitute: 'Organic Jaggery (Gud)',
      category: 'Pantry & Staples',
      benefit: 'Unrefined, rich in natural minerals & iron',
    },
  ],
  cheeni: [
    {
      original: 'Cheeni',
      substitute: 'Organic Jaggery (Gud)',
      category: 'Pantry & Staples',
      benefit: 'Natural iron & unrefined minerals',
    },
    {
      original: 'Cheeni',
      substitute: 'Raw Honey (Shahad)',
      category: 'Pantry & Staples',
      benefit: 'Natural sweetener with active enzymes',
    },
  ],
  chips: [
    {
      original: 'Chips',
      substitute: 'Roasted Peri-Peri Makhana (Foxnuts)',
      category: 'Snacks & Sweets',
      benefit: '70% less fat, gluten-free & high protein',
    },
    {
      original: 'Chips',
      substitute: 'Raw California Almonds',
      category: 'Snacks & Sweets',
      benefit: 'Heart-healthy fats & long-lasting satiety',
    },
  ],
  butter: [
    {
      original: 'Butter',
      substitute: 'Extra Virgin Olive Oil',
      category: 'Pantry & Staples',
      benefit: 'Monounsaturated healthy fats & zero trans fats',
    },
    {
      original: 'Butter',
      substitute: 'Grass-Fed Ghee',
      category: 'Dairy & Eggs',
      benefit: 'Higher smoke point & lactose-free clarified butter',
    },
  ],
  rice: [
    {
      original: 'Rice',
      substitute: 'Tri-Color Quinoa',
      category: 'Pantry & Staples',
      benefit: 'Complete plant protein & 2x more fiber',
    },
    {
      original: 'Rice',
      substitute: 'Brown Rice',
      category: 'Pantry & Staples',
      benefit: 'Whole grain bran retained for sustained energy',
    },
  ],
  chawal: [
    {
      original: 'Chawal',
      substitute: 'Brown Basmati Rice',
      category: 'Pantry & Staples',
      benefit: 'Rich in dietary fiber and lower glycemic spike',
    },
  ],
  pasta: [
    {
      original: 'Pasta',
      substitute: 'Chickpea / Lentil Pasta',
      category: 'Pantry & Staples',
      benefit: '2x protein & naturally gluten-free',
    },
  ],
  beef: [
    {
      original: 'Beef',
      substitute: 'Plant-Based Ground Mince',
      category: 'Meat & Seafood',
      benefit: 'Zero cholesterol & 80% lower environmental footprint',
    },
  ],
  chicken: [
    {
      original: 'Chicken',
      substitute: 'Fresh Malai Paneer / Tofu',
      category: 'Dairy & Eggs',
      benefit: 'High-protein vegetarian alternative',
    },
  ],
};

export function findSubstitutes(itemName: string): SubstituteOption[] {
  const normalized = itemName.toLowerCase().trim();
  if (SUBSTITUTES_MAP[normalized]) {
    return SUBSTITUTES_MAP[normalized];
  }
  for (const [key, subs] of Object.entries(SUBSTITUTES_MAP)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return subs;
    }
  }
  return [];
}
