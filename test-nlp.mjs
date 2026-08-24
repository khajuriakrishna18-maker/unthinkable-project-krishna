import { parseVoiceCommand } from "./src/utils/nlpParser.ts";

const testCases = [
  // English Additions
  { input: "add 2 cartons of milk", lang: "en-US", expectedIntent: "ADD_ITEM", expectedItem: "milk", expectedQty: 2, expectedUnit: "cartons" },
  { input: "I need 3 apples", lang: "en-US", expectedIntent: "ADD_ITEM", expectedItem: "apples", expectedQty: 3 },
  { input: "buy some sourdough bread", lang: "en-US", expectedIntent: "ADD_ITEM", expectedItem: "sourdough bread" },
  { input: "put 500g paneer on the list", lang: "en-US", expectedIntent: "ADD_ITEM", expectedItem: "paneer", expectedQty: 500, expectedUnit: "g" },
  { input: "add 2 bottles of water", lang: "en-US", expectedIntent: "ADD_ITEM", expectedItem: "water", expectedQty: 2, expectedUnit: "bottles" },
  
  // English Removals & Toggles
  { input: "remove milk", lang: "en-US", expectedIntent: "REMOVE_ITEM", expectedItem: "milk" },
  { input: "delete eggs", lang: "en-US", expectedIntent: "REMOVE_ITEM", expectedItem: "eggs" },
  { input: "mark milk as bought", lang: "en-US", expectedIntent: "TOGGLE_CHECK", expectedItem: "milk" },
  { input: "bought eggs", lang: "en-US", expectedIntent: "TOGGLE_CHECK", expectedItem: "eggs" },
  { input: "clear list", lang: "en-US", expectedIntent: "CLEAR_LIST" },

  // English Search & Suggestions & Help
  { input: "search organic milk under 5 dollars", lang: "en-US", expectedIntent: "SEARCH_CATALOG", expectedMaxPrice: 5 },
  { input: "find bread under 10", lang: "en-US", expectedIntent: "SEARCH_CATALOG", expectedMaxPrice: 10 },
  { input: "what should I buy", lang: "en-US", expectedIntent: "GET_SUGGESTIONS" },
  { input: "help", lang: "en-US", expectedIntent: "HELP" },

  // Hindi Additions
  { input: "doodh jodo", lang: "hi-IN", expectedIntent: "ADD_ITEM", expectedItem: "doodh" },
  { input: "2 kilo aalu add karo", lang: "hi-IN", expectedIntent: "ADD_ITEM", expectedItem: "aalu", expectedQty: 2, expectedUnit: "kilo" },
  { input: "3 packet bread chahiye", lang: "hi-IN", expectedIntent: "ADD_ITEM", expectedItem: "bread", expectedQty: 3, expectedUnit: "packet" },
  { input: "tamatar daalo", lang: "hi-IN", expectedIntent: "ADD_ITEM", expectedItem: "tamatar" },
  
  // Hindi Removals & Search & Clear
  { input: "tamatar hatao", lang: "hi-IN", expectedIntent: "REMOVE_ITEM", expectedItem: "tamatar" },
  { input: "milk kharid liya", lang: "hi-IN", expectedIntent: "TOGGLE_CHECK", expectedItem: "milk" },
  { input: "milk dhoondho", lang: "hi-IN", expectedIntent: "SEARCH_CATALOG" },
  { input: "sab saaf karo", lang: "hi-IN", expectedIntent: "CLEAR_LIST" },
  { input: "madad", lang: "hi-IN", expectedIntent: "HELP" },
];

let passed = 0;
let failed = 0;

console.log("\n=========================================");
console.log("   VOICE COMMAND INTENT PARSER TESTS    ");
console.log("=========================================\n");

for (const tc of testCases) {
  const result = parseVoiceCommand(tc.input, tc.lang);
  let ok = result.intent === tc.expectedIntent;

  if (tc.expectedItem && result.slots.itemName !== tc.expectedItem) {
    ok = false;
  }
  if (tc.expectedQty && result.slots.quantity !== tc.expectedQty) {
    ok = false;
  }
  if (tc.expectedUnit && result.slots.unit !== tc.expectedUnit) {
    ok = false;
  }
  if (tc.expectedMaxPrice && result.slots.maxPrice !== tc.expectedMaxPrice) {
    ok = false;
  }

  if (ok) {
    passed++;
    console.log(`[PASS] "${tc.input}" (${tc.lang}) => ${result.intent} | Category: ${result.slots.category || "N/A"} | Slots: ${JSON.stringify(result.slots)}`);
  } else {
    failed++;
    console.error(`[FAIL] "${tc.input}" (${tc.lang})`);
    console.error(`       Expected: intent=${tc.expectedIntent}, item=${tc.expectedItem}, qty=${tc.expectedQty}`);
    console.error(`       Got:      intent=${result.intent}, item=${result.slots.itemName}, qty=${result.slots.quantity}`);
  }
}

console.log("\n-----------------------------------------");
console.log(`Summary: ${passed} passed, ${failed} failed out of ${testCases.length} tests.`);
console.log("-----------------------------------------\n");

if (failed > 0) process.exit(1);
