import type { ParsedCommand } from '../types';
import { inferCategory } from '../data/categoryTaxonomy.ts';

// Number words mappings (English & Hindi/Hinglish)
const NUMBER_WORDS: Record<string, number> = {
  // English
  one: 1,
  a: 1,
  an: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  half: 0.5,
  dozen: 12,
  'half dozen': 6,

  // Hindi / Hinglish
  ek: 1,
  do: 2,
  teen: 3,
  tin: 3,
  char: 4,
  chaar: 4,
  panch: 5,
  paanch: 5,
  che: 6,
  chhah: 6,
  saat: 7,
  aath: 8,
  nau: 9,
  das: 10,
  aadha: 0.5,
  adha: 0.5,
};

// Common unit words
const COMMON_UNITS = [
  'bottle',
  'bottles',
  'carton',
  'cartons',
  'box',
  'boxes',
  'pack',
  'packs',
  'packet',
  'packets',
  'bag',
  'bags',
  'kg',
  'kgs',
  'kilo',
  'kilos',
  'kilogram',
  'kilograms',
  'g',
  'gm',
  'gms',
  'gram',
  'grams',
  'lb',
  'lbs',
  'pound',
  'pounds',
  'oz',
  'ounce',
  'ounces',
  'liter',
  'liters',
  'litre',
  'litres',
  'l',
  'can',
  'cans',
  'jar',
  'jars',
  'tub',
  'tubs',
  'dozen',
  'dozens',
  'piece',
  'pieces',
  'pcs',
  'pc',
  'bunch',
  'bunches',
  'loaf',
  'loaves',
  'roll',
  'rolls',
];

interface ExtractedQuantity {
  quantity: number;
  unit?: string;
  cleanedText: string;
}

// Helper to extract quantity and unit from phrase
function extractQuantityAndUnit(text: string): ExtractedQuantity {
  let cleaned = text.trim();
  let quantity = 1;
  let unit: string | undefined = undefined;

  // Regex pattern 1: Digit + optional space + unit (e.g. "2 bottles", "500g", "1.5 kg")
  const digitUnitRegex = new RegExp(
    `\\b(\\d+(?:\\.\\d+)?)\\s*(${COMMON_UNITS.join('|')})?\\b(?:\\s+of\\b)?`,
    'i'
  );
  const digitMatch = cleaned.match(digitUnitRegex);

  if (digitMatch) {
    quantity = parseFloat(digitMatch[1]);
    if (digitMatch[2]) {
      unit = digitMatch[2].toLowerCase();
    }
    cleaned = cleaned.replace(digitMatch[0], ' ').replace(/\s+/g, ' ').trim();
    return { quantity, unit, cleanedText: cleaned };
  }

  // Regex pattern 2: Word number + optional unit (e.g. "two cartons of", "teen kilo")
  const numberWordsPattern = Object.keys(NUMBER_WORDS).sort((a, b) => b.length - a.length).join('|');
  const wordUnitRegex = new RegExp(
    `\\b(${numberWordsPattern})\\s*(${COMMON_UNITS.join('|')})?\\b(?:\\s+of\\b)?`,
    'i'
  );
  const wordMatch = cleaned.match(wordUnitRegex);

  if (wordMatch) {
    const numWord = wordMatch[1].toLowerCase();
    quantity = NUMBER_WORDS[numWord] || 1;
    if (wordMatch[2]) {
      unit = wordMatch[2].toLowerCase();
    }
    cleaned = cleaned.replace(wordMatch[0], ' ').replace(/\s+/g, ' ').trim();
    return { quantity, unit, cleanedText: cleaned };
  }

  return { quantity: 1, unit: undefined, cleanedText: cleaned };
}

// Clean stop-words and conversational filler
function cleanItemName(name: string): string {
  return name
    .replace(/\b(some|a|an|the|my|our|to|in|for|on|list|cart|please|also)\b/gi, ' ')
    .replace(/\b(chahiye|lao|le aao|kharidna hai|daalo|jodo|add karo|karo|hatao|nikalo|rakho)\b/gi, ' ')
    .replace(/[.,?!]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Main Lightweight Intent & Slot Parser
 * Handles English and Hindi/Hinglish speech inputs
 */
export function parseVoiceCommand(transcript: string, language: 'en-US' | 'hi-IN' = 'en-US'): ParsedCommand {
  const raw = transcript.trim();
  const lower = raw.toLowerCase();

  // 1. HELP INTENT
  if (
    /^(help|what can i say|commands|how does this work|kya bolu|madad|kaise use kare)\b/i.test(lower) ||
    lower === 'help' ||
    lower === 'commands' ||
    lower === 'madad'
  ) {
    return {
      rawTranscript: raw,
      intent: 'HELP',
      language,
      slots: {},
      confidence: 0.95,
      feedbackMessage: language === 'hi-IN' ? 'आवाज़ कमांड सूची खोली गई है।' : 'Opened voice command cheat sheet.',
    };
  }

  // 2. CLEAR LIST INTENT
  if (
    /\b(clear (the )?(all|list|cart)|empty (the )?(cart|list)|delete (all|everything)|remove (all|everything))\b/i.test(lower) ||
    /\b(sab (saaf|hatao|delete|clear) karo|puri list saaf karo|sab nikal do)\b/i.test(lower)
  ) {
    return {
      rawTranscript: raw,
      intent: 'CLEAR_LIST',
      language,
      slots: {},
      confidence: 0.95,
      feedbackMessage: language === 'hi-IN' ? 'पूरी खरीदारी सूची साफ कर दी गई है।' : 'Shopping list has been cleared.',
    };
  }

  // 3. GET SUGGESTIONS INTENT
  if (
    /\b(suggestions?|what should i buy|recommendations?|what is in season|seasonal items?)\b/i.test(lower) ||
    /\b(kya khareedun|suggestions dikhao|kya le sakta hu|season ka saman)\b/i.test(lower)
  ) {
    return {
      rawTranscript: raw,
      intent: 'GET_SUGGESTIONS',
      language,
      slots: {},
      confidence: 0.9,
      feedbackMessage: language === 'hi-IN' ? 'सुझाव और सीज़नल आइटम दिखाए जा रहे हैं।' : 'Showing smart suggestions & seasonal items.',
    };
  }

  // 4. SEARCH CATALOG INTENT (Price / Brand / Category / Keyword)
  const isSearchAction =
    /\b(search|find|show me|filter|look for|dhoondho|khojo|dikhao)\b/i.test(lower) ||
    /\b(under|below|less than|se kam)\b/i.test(lower);

  if (isSearchAction && !/\b(add|buy|need|put|get|jodo|lao|chahiye)\b/i.test(lower)) {
    let maxPrice: number | undefined = undefined;
    let keyword = lower;

    // Price extraction: "under 5 dollars", "below $10", "5 dollar se kam", "under 4.50"
    const priceMatch = lower.match(/(?:under|below|less than|\$)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:dollars?|bucks?|\$|se kam)/i);
    if (priceMatch) {
      maxPrice = parseFloat(priceMatch[1] || priceMatch[2]);
      keyword = keyword.replace(priceMatch[0], ' ');
    }

    // Clean search verbs
    keyword = keyword
      .replace(/\b(search for|search|find|show me|filter|look for|dhoondho|khojo|dikhao|items?|products?|under|below|dollars?|bucks?|se kam)\b/gi, ' ')
      .replace(/[.,?!]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      rawTranscript: raw,
      intent: 'SEARCH_CATALOG',
      language,
      slots: {
        keyword: keyword || undefined,
        maxPrice,
      },
      confidence: 0.88,
      feedbackMessage:
        language === 'hi-IN'
          ? `कैटलॉग में "${keyword || 'उत्पाद'}" खोजा जा रहा है${maxPrice ? ` (\$${maxPrice} से कम)` : ''}।`
          : `Searching catalog for "${keyword || 'all products'}"${maxPrice ? ` (under $${maxPrice})` : ''}.`,
    };
  }

  // 5. TOGGLE / MARK AS BOUGHT INTENT
  const isCheckAction =
    /\b(mark|check|bought|got|done|purchased|kharid liya|le liya|ho gaya|mark karo)\b/i.test(lower) &&
    !/\b(add|put|need|buy some|jodo)\b/i.test(lower);

  if (isCheckAction) {
    const target = lower
      .replace(/\b(mark|check|as bought|as purchased|bought|got|done|completed|off|kharid liya|le liya|ho gaya|mark karo|the|my|item)\b/gi, ' ')
      .replace(/[.,?!]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      rawTranscript: raw,
      intent: 'TOGGLE_CHECK',
      language,
      slots: {
        itemName: target,
      },
      confidence: 0.85,
      feedbackMessage:
        language === 'hi-IN'
          ? `"${target}" को खरीदा हुआ मार्क किया गया।`
          : `Toggled bought status for "${target}".`,
    };
  }

  // 6. REMOVE ITEM INTENT
  const isRemoveAction =
    /\b(remove|delete|cancel|drop|take off|hatao|hata do|nikal do|delete karo)\b/i.test(lower);

  if (isRemoveAction) {
    const target = lower
      .replace(/\b(remove|delete|cancel|drop|take off|from (the )?(list|cart)|hatao|hata do|nikal do|delete karo|the|my|some)\b/gi, ' ')
      .replace(/[.,?!]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      rawTranscript: raw,
      intent: 'REMOVE_ITEM',
      language,
      slots: {
        itemName: target,
      },
      confidence: 0.9,
      feedbackMessage:
        language === 'hi-IN'
          ? `"${target}" को सूची से हटा दिया गया।`
          : `Removed "${target}" from your shopping list.`,
    };
  }

  // 7. ADD ITEM INTENT (Varied phrasings)
  const isAddAction =
    /\b(add|need|buy|get|put|include|want|bring|purchase)\b/i.test(lower) ||
    /\b(jodo|chahiye|daalo|lao|le aao|kharidna hai|rakho|add karo)\b/i.test(lower) ||
    lower.length > 0;

  if (isAddAction) {
    const workingText = lower
      .replace(/\b(please\s+)?(i\s+need|i\s+want|can\s+you\s+add|add|buy|get|put|include|bring|purchase|to\s+(the\s+)?(list|cart)|on\s+(the\s+)?(list|cart))\b/gi, ' ')
      .replace(/\b(jodo|chahiye|daalo|lao|le aao|kharidna hai|rakho|add karo|list me|cart me)\b/gi, ' ')
      .trim();

    const { quantity, unit, cleanedText } = extractQuantityAndUnit(workingText);
    const itemName = cleanItemName(cleanedText);

    if (itemName && itemName.length > 0) {
      const category = inferCategory(itemName);
      const formattedQty = `${quantity}${unit ? ` ${unit}` : ''}`;

      return {
        rawTranscript: raw,
        intent: 'ADD_ITEM',
        language,
        slots: {
          itemName,
          quantity,
          unit,
          category,
        },
        confidence: 0.92,
        feedbackMessage:
          language === 'hi-IN'
            ? `सूची में जोड़ा गया: ${formattedQty} ${itemName} (${category})`
            : `Added ${formattedQty} ${itemName} to ${category}.`,
      };
    }
  }

  // UNKNOWN INTENT FALLBACK
  return {
    rawTranscript: raw,
    intent: 'UNKNOWN',
    language,
    slots: {},
    confidence: 0.3,
    feedbackMessage:
      language === 'hi-IN'
        ? `आदेश समझ नहीं आया: "${raw}"। 'Help' बोलें या मदद बटन दबाएं।`
        : `Command not recognized: "${raw}". Say "help" for sample commands.`,
  };
}
