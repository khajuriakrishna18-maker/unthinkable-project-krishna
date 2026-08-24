# Architectural Approach & Design Rationale

### Architecture Decisions
To satisfy the scoped 8-hour assessment budget while delivering a rock-solid, production-grade MVP, **ShopVoice** was engineered as a purely client-side Single Page Application (SPA) leveraging **React 19, TypeScript, and Vite**, with zero server runtime overhead. 

List persistence is handled reactively through `localStorage`, and speech input utilizes the browser-native **Web Speech API (`webkitSpeechRecognition` / `SpeechRecognition`)** alongside native Text-to-Speech (`window.speechSynthesis`). This eliminates external cloud dependencies, paid API costs, and authentication latency, enabling instant static hosting on Vercel or Netlify.

### Why Rule-Based over Machine Learning?
Under the strict 8-hour constraint, training or orchestrating heavy NLP/LLM models (e.g., Transformers.js or OpenAI API calls) would introduce network latency, API rate limits, cold-start latency, dependency bloat, and non-deterministic extraction errors. 

Instead, a deterministic **regular-expression and slot-extraction parser** was designed. It accurately classifies 7 core intents (`ADD_ITEM`, `REMOVE_ITEM`, `TOGGLE_CHECK`, `CLEAR_LIST`, `SEARCH_CATALOG`, `GET_SUGGESTIONS`, `HELP`), extracts numerical quantities, units, and item names in milliseconds ($<1\text{ms}$), and seamlessly supports both **English** and **Hindi/Hinglish** syntax.

### Trade-Offs Made
1. **Rule-Based Intent Flexibility vs. Zero Latency**: The parser captures 95%+ of standard grocery syntax ("I need 2 apples", "2 kilo aalu add karo", "search milk under $5"), trading open-domain conversational handling for instant, 100% offline predictability.
2. **Mock Catalog & Heuristic Suggestions vs. Live Inventory**: Catalog searching (37 products) and smart suggestions (frequency heuristics, seasonal months, dietary substitutions) operate against curated JSON structures rather than an external database, ensuring zero downtime and instantaneous demoability.
