# 🎙️ ShopVoice — Voice Command Shopping Assistant

> A lightweight, responsive, voice-driven shopping list web application built with **React 19, TypeScript, Tailwind CSS, and the Web Speech API**. 
> Built within an 8-hour MVP technical assessment budget, prioritizing a clean, demoable end-to-end flow with zero paid API dependencies.

---

## 🚀 Live Demo & Quick Start

### Prerequisites
- **Node.js**: v18.0+ (Tested on Node v24.13)
- **npm**: v9.0+
- **Supported Browsers for Voice**: Google Chrome, Microsoft Edge, Brave, Android Chrome (Browsers supporting the native `webkitSpeechRecognition` API). A built-in command simulator is included for unsupported environments.

### Installation & Local Setup

```bash
# 1. Clone or navigate into the repository
cd voice-shopping-assistant

# 2. Install minimal dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Run the NLP intent & slot extraction unit tests
npm test

# 5. Build for production (outputs static bundle to /dist)
npm run build
```

---

## 🌟 Core Features

### 1. Voice Recognition & Multilingual Input
- **Web Speech API**: Uses browser-native speech recognition (`SpeechRecognition` / `webkitSpeechRecognition`) with zero paid speech APIs.
- **Language Toggle Switch**: Seamlessly switch between **English (`en-US`)** and **Hindi (`hi-IN`)** with one click.
- **Varied Phrasing Intent Matching**:
  - *English*: `"add 2 cartons of milk"`, `"I need 3 apples"`, `"buy some sourdough bread"`, `"put 500g paneer on the list"`, `"remove milk"`, `"mark eggs as bought"`, `"clear list"`, `"search organic milk under 5 dollars"`.
  - *Hindi / Hinglish*: `"doodh jodo"`, `"2 kilo aalu add karo"`, `"3 packet bread chahiye"`, `"tamatar daalo"`, `"milk hatao"`, `"bread mark karo"`, `"sab saaf karo"`.
- **Text Simulator Fallback**: Built-in interactive command bar with pre-configured chips for instant testing on devices without microphone permissions.
- **Audio TTS Feedback**: Optional browser Text-to-Speech (`window.speechSynthesis`) audio confirmation for every action.

### 2. Smart Suggestion Engine (Rule-Based & Mock-Driven)
- **Purchase Habit Frequency**: Surfaces items frequently bought ($\ge 2\times$) in mock history that are not yet in the active cart (*"You added Whole Milk 4x this month — add again?"*).
- **Seasonal Recommendations**: Dynamically detects the active calendar season (Spring, Summer, Autumn, Winter) and suggests peak harvest produce with explanation badges.
- **Health & Dietary Substitutions**: Contextually suggests healthier swaps (e.g., *Cow Milk $\rightarrow$ Almond/Oat Milk*, *White Bread $\rightarrow$ Sourdough*, *White Sugar $\rightarrow$ Jaggery/Honey*, *Chips $\rightarrow$ Roasted Makhana*) with a one-click "Swap" button.

### 3. Shopping List Management
- **Auto-Categorization**: 150+ keyword grocery taxonomy automatically routes items to *Produce, Dairy & Eggs, Bakery, Pantry & Staples, Beverages, Meat & Seafood, Snacks & Sweets, Household & Personal*.
- **Quantity & Unit Parsing**: Handles mixed numerals and words (`"2 bottles"`, `"500g"`, `"3 kgs"`, `"half dozen"`, `"do kilo"`, `"tin packet"`).
- **Item Controls**: Live checkboxes, quantity increment/decrement, price totals, category grouping, and confetti celebration on list completion.
- **Export & Share**: Formats and copies the complete shopping list to clipboard in one click.

### 4. Voice-Activated Product Catalog Search
- Curated 37-item realistic product catalog with brand, size, price, and dietary tags (*Organic, Vegan, Gluten-Free, High Protein*).
- Voice search filter: `"search organic under 5 dollars"`, `"find sourdough bread"`, `"filter dairy"`.
- Direct "Add to List" action from catalog cards.

---

## 🔍 Explicit Breakdown: What is "Real" vs "Mocked / Rule-Based"

To ensure complete transparency regarding the engineering scope:

| Feature Area | Implementation Status | Technical Mechanism |
| :--- | :--- | :--- |
| **Voice Capture (STT)** | 🟢 **Real & Native** | Native browser `SpeechRecognition` / `webkitSpeechRecognition`. Captures live acoustic input. |
| **Voice Feedback (TTS)** | 🟢 **Real & Native** | Native browser `window.speechSynthesis` API. |
| **NLP & Intent Parser** | 🟡 **Rule-Based (Regex/Slots)** | Deterministic keyword + regular expression slot extractor (not an LLM or ML classifier). Fast, predictable ($<1\text{ms}$), zero API latency. |
| **Auto-Categorization** | 🟡 **Rule-Based Taxonomy** | Curated static lookup mapping 150+ common grocery keywords (English + Hindi) to 8 standard supermarket aisles. |
| **Purchase History** | ⚪ **Fabricated Mock Data** | Static dataset of past purchases with frequencies & days-ago stamps (`src/data/purchaseHistory.ts`). |
| **Seasonal Suggestions** | 🟡 **Rule-Based Engine** | Deterministic month-to-season matcher (`src/data/seasonalItems.ts`) with static produce rules. |
| **Substitutes Engine** | 🟡 **Rule-Based Mapping** | Curated static dictionary of healthier alternatives and dietary benefits (`src/data/substitutesMap.ts`). |
| **Product Catalog** | ⚪ **Fabricated Mock Catalog** | Curated 37-item dataset with realistic brands, sizes, and price tiers (`src/data/mockCatalog.ts`). |
| **List Persistence** | 🟢 **Real & Persistent** | Browser `localStorage` with reactive React state synchronizers. |

---

## 🛡️ Error Handling & Fallbacks

- **Microphone Permission Denied (`not-allowed`)**: Displays clear UI banner advising how to enable microphone permissions in browser settings.
- **No Speech Detected (`no-speech`)**: Graceful silence timeout with toast prompt to speak closer to the mic.
- **Unsupported Browser / Safari / Firefox**: Detects lack of Web Speech API support and renders an informative banner while seamlessly enabling the **Quick Command Simulator bar**.
- **Empty List State**: Clean empty state screen with quick 1-click starter items (Milk, Eggs, Sourdough, Apples).
- **Unrecognized Speech / Noise**: Fallback feedback prompt directing the user to the interactive Voice Command Cheat Sheet.

---

## 📁 Repository Structure

```
voice-shopping-assistant/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx                 # Language switch, TTS toggle, stats pill, command cheat sheet trigger
│   │   ├── VoiceController.tsx        # Hero mic button, wave visualizer, live transcript & intent badge
│   │   ├── FallbackVoiceInput.tsx     # Text command simulator with quick test chips
│   │   ├── ShoppingList.tsx           # Categorized list view, item actions, quantity editor, substitutes
│   │   ├── SmartSuggestions.tsx       # Habit frequency, seasonal picks, dietary swaps
│   │   ├── ProductCatalogSearch.tsx   # Mock catalog search (voice & manual), filters (price, brand, category)
│   │   ├── VoiceCommandModal.tsx      # Interactive cheat sheet for English and Hindi voice commands
│   │   └── Toast.tsx                  # Real-time action confirmation toasts & error alerts
│   ├── data/
│   │   ├── mockCatalog.ts             # 37 realistic products across 8 categories with tags & sizes
│   │   ├── purchaseHistory.ts         # Mock past purchases with frequencies & last bought dates
│   │   ├── seasonalItems.ts           # Seasonal recommendation rules & peak harvest items
│   │   ├── substitutesMap.ts          # Static dietary/healthier substitute mapping
│   │   └── categoryTaxonomy.ts        # 150+ keyword-to-category taxonomy map & units
│   ├── hooks/
│   │   ├── useSpeechRecognition.ts    # Web Speech API wrapper with error handling & silence detection
│   │   └── useLocalStorage.ts         # Reactive localStorage persistence hook
│   ├── utils/
│   │   ├── nlpParser.ts               # Regex & rule-based parser for EN & HI intents & slots
│   │   └── speechSynthesizer.ts       # Browser TTS voice confirmation feedback
│   ├── types/
│   │   └── index.ts                   # TypeScript data contracts & interfaces
│   ├── App.tsx                        # Main state orchestrator & view router
│   ├── main.tsx                       # React application entrypoint
│   └── index.css                      # Tailwind v4 import & custom soundwave animations
├── test-nlp.mjs                       # Automated unit tests for 23 voice command phrases
├── APPROACH.md                        # 200-word design approach, trade-offs, and rule-based rationale
├── package.json                       # Minimal dependencies
├── tsconfig.json                      # Strict TypeScript configuration
└── vite.config.ts                     # Vite + Tailwind v4 build configuration
```

---

## ⚠️ Known Limitations

1. **Web Speech API Browser Compatibility**: Native `webkitSpeechRecognition` is supported primarily in Chromium-based browsers (Chrome, Edge, Brave) and Android Chrome. Safari and Firefox have limited or no native support (addressed by our built-in simulator fallback).
2. **Ambiguous Natural Language Phrasing**: Highly complex multi-item compound phrases (e.g. *"add 2 apples and also buy 3 bananas but remove the bread"*) require sequential commands rather than multi-sentence execution.
3. **Client-Side Persistence**: `localStorage` data is isolated to the user\'s local device and browser profile; items do not synchronize across different devices without an authenticated cloud backend.

---

## 🔮 What I Would Build Next (With More Time)

1. **Cloud Multi-Device Sync**: Integrate Supabase / Firebase for real-time collaborative shared household shopping lists.
2. **Offline-First Whisper.js (WASM / WebGPU)**: Embed a small quantized in-browser Whisper model (via ONNX / WebGPU) for cross-browser offline speech recognition without browser API divergence.
3. **Barcode Scanning via Camera**: Use BarcodeDetector API for instant packaging scans to supplement voice inputs.
4. **Live Grocery Store APIs**: Integrate real grocery store APIs (Instacart / Kroger / Blinkit / BigBasket) for live aisle pricing, inventory stock, and instant cart checkout.
5. **Recipe-to-Cart Conversions**: Voice command *"Add ingredients for Butter Chicken"* expanding to all required spices and produce.
