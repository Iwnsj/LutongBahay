import screenWelcomeFallback from '../../Resources/1242.jpg';
import screenInventoryFallback from '../../Resources/1243.jpg';
import screenRandomizerPromptFallback from '../../Resources/1244.jpg';
import screenRandomizerResultFallback from '../../Resources/1245.jpg';
import screenPalengkeEmptyFallback from '../../Resources/1246.jpg';
import screenRecipeTopFallback from '../../Resources/1247.jpg';
import screenRecipeBottomFallback from '../../Resources/1248.jpg';
import screenPalengkePopulatedFallback from '../../Resources/1249.jpg';
import screenSettingsFallback from '../../Resources/1250.jpg';

import s1242w360 from '../assets/screens/1242-360.webp';
import s1242w600 from '../assets/screens/1242-600.webp';
import s1242w1220 from '../assets/screens/1242-1220.webp';
import s1243w360 from '../assets/screens/1243-360.webp';
import s1243w600 from '../assets/screens/1243-600.webp';
import s1243w1220 from '../assets/screens/1243-1220.webp';
import s1244w360 from '../assets/screens/1244-360.webp';
import s1244w600 from '../assets/screens/1244-600.webp';
import s1244w1220 from '../assets/screens/1244-1220.webp';
import s1245w360 from '../assets/screens/1245-360.webp';
import s1245w600 from '../assets/screens/1245-600.webp';
import s1245w1220 from '../assets/screens/1245-1220.webp';
import s1246w360 from '../assets/screens/1246-360.webp';
import s1246w600 from '../assets/screens/1246-600.webp';
import s1246w1220 from '../assets/screens/1246-1220.webp';
import s1247w360 from '../assets/screens/1247-360.webp';
import s1247w600 from '../assets/screens/1247-600.webp';
import s1247w1220 from '../assets/screens/1247-1220.webp';
import s1248w360 from '../assets/screens/1248-360.webp';
import s1248w600 from '../assets/screens/1248-600.webp';
import s1248w1220 from '../assets/screens/1248-1220.webp';
import s1249w360 from '../assets/screens/1249-360.webp';
import s1249w600 from '../assets/screens/1249-600.webp';
import s1249w1220 from '../assets/screens/1249-1220.webp';
import s1250w360 from '../assets/screens/1250-360.webp';
import s1250w600 from '../assets/screens/1250-600.webp';
import s1250w1220 from '../assets/screens/1250-1220.webp';

function screenMedia(w360, w600, w1220, fallback) {
  return {
    src: w600,
    thumbSrc: w360,
    fullSrc: w1220,
    fallbackSrc: fallback,
    srcSet: `${w360} 360w, ${w600} 600w, ${w1220} 1220w`,
  };
}

export const SCREENSHOTS = {
  welcome: {
    id: 'welcome',
    ...screenMedia(s1242w360, s1242w600, s1242w1220, screenWelcomeFallback),
    title: 'Welcome & Home',
    tag: 'Home',
    caption:
      'Mabuhay, Kusinero greeting, 3 recipes ready to cook, Recently Viewed Chicken Adobo, and a Filipino Kusina Tip card.',
    alt: 'Lutong Bahay Welcome screen showing Mabuhay Kusinero greeting, 3 Recipes Ready to Cook count, Recently Viewed Chicken Adobo, Filipino Kusina Tip card, and offline feature summaries',
  },
  inventory: {
    id: 'inventory',
    ...screenMedia(s1243w360, s1243w600, s1243w1220, screenInventoryFallback),
    title: 'Recipe Inventory',
    tag: 'Inventory',
    caption:
      'Browse saved dishes with Favorites, Ulam, Sabaw, and Merienda filters, sort order, and the Add Recipe button.',
    alt: 'Lutong Bahay Recipe Inventory screen showing 3 recipes saved, Sorted Newest First, category filter chips, Lumpiang Shanghai and Sinigang na Baboy cards, and an Add Recipe button',
  },
  randomizerPrompt: {
    id: 'randomizerPrompt',
    ...screenMedia(s1244w360, s1244w600, s1244w1220, screenRandomizerPromptFallback),
    title: 'Anong Ulam? Filter Sheet',
    tag: 'Anong Ulam',
    caption:
      'Filter by All, Ulam, Sabaw, Merienda, or Panghimagas before tapping Pick for Me.',
    alt: 'Lutong Bahay Anong Ulam bottom sheet showing category filter chips and a Pick for Me button',
  },
  randomizerResult: {
    id: 'randomizerResult',
    ...screenMedia(s1245w360, s1245w600, s1245w1220, screenRandomizerResultFallback),
    title: 'Anong Ulam? Picked Dish',
    tag: 'Anong Ulam',
    caption:
      'Rolled Chicken Adobo (55 min, 4 servings) with direct Cook This and Shuffle Again actions.',
    alt: 'Lutong Bahay Anong Ulam result sheet showing Chicken Adobo, 55 min, 4 servings, with Cook This and Shuffle Again buttons',
  },
  recipeTop: {
    id: 'recipeTop',
    ...screenMedia(s1247w360, s1247w600, s1247w1220, screenRecipeTopFallback),
    title: 'Ingredients & Timing',
    tag: 'Recipe',
    caption:
      'Prep, Cook, Total time, and Servings sit right above the live ingredient checklist (0 / 14 checked).',
    alt: 'Lutong Bahay Recipe Detail screen for Lumpiang Shanghai showing Prep 25 min, Cook 15 min, Total 40 min, 6 Servings, and a checkable list of ingredients',
  },
  recipeBottom: {
    id: 'recipeBottom',
    ...screenMedia(s1248w360, s1248w600, s1248w1220, screenRecipeBottomFallback),
    title: 'Timer & Step Progress',
    tag: 'Cooking',
    caption:
      'Export unchecked ingredients to the Palengke List, set the built-in Cooking Timer, and tap each step complete as you cook.',
    alt: 'Lutong Bahay Recipe Detail lower section showing Add Unchecked to Palengke List button, Cooking Timer, and step-by-step Cooking Instructions with 0 of 6 steps completed',
  },
  palengkePopulated: {
    id: 'palengkePopulated',
    ...screenMedia(s1249w360, s1249w600, s1249w1220, screenPalengkePopulatedFallback),
    title: 'Grouped Palengke List',
    tag: 'Palengke',
    caption:
      'Missing recipe ingredients arrive grouped under their dish (For Lumpiang Shanghai, 0/14) ready to check off at the market.',
    alt: 'Lutong Bahay Palengke List showing 0 of 14 items bought, grouped under For Lumpiang Shanghai with checkable ingredient rows',
  },
  palengkeEmpty: {
    id: 'palengkeEmpty',
    ...screenMedia(s1246w360, s1246w600, s1246w1220, screenPalengkeEmptyFallback),
    title: 'Quick Staple Add',
    tag: 'Palengke',
    caption:
      'Type kitchen staples like mantika, patis, or garlic manually into your offline market checklist.',
    alt: 'Lutong Bahay empty Palengke List screen showing quick-add input field for staples like Mantika or Patis and an Add button',
  },
  settings: {
    id: 'settings',
    ...screenMedia(s1250w360, s1250w600, s1250w1220, screenSettingsFallback),
    title: 'Kusina Settings',
    tag: 'Settings',
    caption:
      'Set your chef name, switch on Warm Dark Mode, keep the screen awake while cooking, toggle tips, and choose default sort order.',
    alt: 'Lutong Bahay Settings screen showing Kusinero Profile name field, Dark Mode, Keep Screen On While Cooking, Show Filipino Cooking Tips toggles, and Default Sort Order',
  },
};

export const ALL_SCREENSHOTS = [
  SCREENSHOTS.welcome,
  SCREENSHOTS.inventory,
  SCREENSHOTS.randomizerPrompt,
  SCREENSHOTS.randomizerResult,
  SCREENSHOTS.recipeTop,
  SCREENSHOTS.recipeBottom,
  SCREENSHOTS.palengkePopulated,
  SCREENSHOTS.palengkeEmpty,
  SCREENSHOTS.settings,
];

/**
 * Starter dishes visible in the Lutong Bahay screenshots (1243.jpg, 1245.jpg, 1247.jpg–1249.jpg).
 * Lumpiang Shanghai's 14 ingredients and opening steps come verbatim from screenshots 1247–1249.
 * Adobo and Sinigang preview items are clearly labeled as interactive web preview data.
 */
export const WORKBENCH_DISHES = [
  {
    id: 'lumpiang-shanghai',
    name: 'Lumpiang Shanghai',
    category: 'Merienda',
    region: 'Manila / Tagalog',
    prep: '25 min',
    cook: '15 min',
    total: '40 min',
    servings: '6 servings',
    timerSeconds: 15 * 60,
    screenshotNote: 'Exact ingredient list from app screenshots',
    ingredients: [
      { id: 'ls-1', label: '500 g ground pork', defaultChecked: false },
      { id: 'ls-2', label: '1 medium carrot, finely minced', defaultChecked: false },
      {
        id: 'ls-3',
        label: '1/2 cup jicama (singkamas) or water chestnuts, finely chopped',
        defaultChecked: false,
      },
      { id: 'ls-4', label: '1 medium onion, finely minced', defaultChecked: false },
      { id: 'ls-5', label: '4 cloves garlic, minced', defaultChecked: true },
      { id: 'ls-6', label: '3 stalks spring onions, finely chopped', defaultChecked: false },
      { id: 'ls-7', label: '1 large egg, lightly beaten', defaultChecked: true },
      { id: 'ls-8', label: '2 tbsp soy sauce', defaultChecked: true },
      { id: 'ls-9', label: '1 tbsp oyster sauce', defaultChecked: false },
      { id: 'ls-10', label: '1/2 tsp ground black pepper', defaultChecked: true },
      { id: 'ls-11', label: '1/2 tsp salt', defaultChecked: true },
      { id: 'ls-12', label: '25–30 thin spring roll (lumpia) wrappers', defaultChecked: false },
      { id: 'ls-13', label: '2 cups cooking oil for deep frying', defaultChecked: true },
      {
        id: 'ls-14',
        label: 'Sweet chili sauce or banana ketchup for dipping',
        defaultChecked: false,
      },
    ],
    steps: [
      {
        id: 'ls-s1',
        text: 'In a large mixing bowl, combine ground pork, minced carrot, singkamas, onion, garlic, spring onions, beaten egg, soy sauce, oyster sauce, salt, and pepper. Mix thoroughly until evenly incorporated.',
        defaultDone: true,
      },
      {
        id: 'ls-s2',
        text: 'Lay one lumpia wrapper flat on a clean surface and spoon about 1 to 1.5 tablespoons of filling near the lower edge.',
        defaultDone: true,
      },
      {
        id: 'ls-s3',
        text: 'Fold in the sides, roll tightly toward the top corner, and seal the edge with a light dab of water.',
        defaultDone: false,
      },
      {
        id: 'ls-s4',
        text: 'Heat cooking oil in a deep pan over medium heat until ready for frying.',
        defaultDone: false,
      },
      {
        id: 'ls-s5',
        text: 'Fry rolls in batches seam-side down first for 4 to 5 minutes until golden brown and crisp.',
        defaultDone: false,
      },
      {
        id: 'ls-s6',
        text: 'Drain on paper towels, slice diagonally if desired, and serve warm with sweet chili sauce or banana ketchup.',
        defaultDone: false,
      },
    ],
  },
  {
    id: 'chicken-adobo',
    name: 'Chicken Adobo',
    category: 'Ulam',
    region: 'Classic Home Dish',
    prep: '10 min',
    cook: '45 min',
    total: '55 min',
    servings: '4 servings',
    timerSeconds: 45 * 60,
    screenshotNote: 'Sample preview steps for the starter dish shown in Anong Ulam',
    ingredients: [
      { id: 'ca-1', label: '1 kg chicken thighs and drumsticks', defaultChecked: false },
      { id: 'ca-2', label: '1/2 cup soy sauce', defaultChecked: true },
      { id: 'ca-3', label: '1/3 cup cane vinegar', defaultChecked: true },
      { id: 'ca-4', label: '6 cloves garlic, crushed', defaultChecked: true },
      { id: 'ca-5', label: '3 dried bay leaves (laurel)', defaultChecked: false },
      { id: 'ca-6', label: '1 tsp whole black peppercorns', defaultChecked: true },
      { id: 'ca-7', label: '1 cup water', defaultChecked: true },
      { id: 'ca-8', label: '2 tbsp cooking oil', defaultChecked: true },
      { id: 'ca-9', label: '1 tsp brown sugar (optional)', defaultChecked: false },
    ],
    steps: [
      {
        id: 'ca-s1',
        text: 'Marinate chicken with soy sauce and half of the crushed garlic for 20 to 30 minutes.',
        defaultDone: false,
      },
      {
        id: 'ca-s2',
        text: 'Sear marinated chicken in oil until lightly browned on the edges, reserving the marinade.',
        defaultDone: false,
      },
      {
        id: 'ca-s3',
        text: 'Sauté remaining garlic, pour in the marinade and water, and add bay leaves and peppercorns.',
        defaultDone: false,
      },
      {
        id: 'ca-s4',
        text: 'Pour in vinegar and simmer uncovered for 3 to 5 minutes without stirring so acidity mellows.',
        defaultDone: false,
      },
      {
        id: 'ca-s5',
        text: 'Cover and simmer over low heat for 25 to 30 minutes until chicken is tender and sauce reduces.',
        defaultDone: false,
      },
    ],
  },
  {
    id: 'sinigang-na-baboy',
    name: 'Sinigang na Baboy',
    category: 'Sabaw',
    region: 'Central Luzon',
    prep: '15 min',
    cook: '1 hr',
    total: '1 hr 15 min',
    servings: '6 servings',
    timerSeconds: 60 * 60,
    screenshotNote: 'Sample preview steps for the starter dish shown in Inventory',
    ingredients: [
      { id: 'sb-1', label: '1 kg pork belly or ribs, cut into chunks', defaultChecked: false },
      { id: 'sb-2', label: '1 large onion, quartered', defaultChecked: true },
      { id: 'sb-3', label: '2 ripe tomatoes, quartered', defaultChecked: false },
      { id: 'sb-4', label: '1 pack tamarind soup base or fresh sampalok', defaultChecked: false },
      { id: 'sb-5', label: '1 medium radish (labanos), sliced', defaultChecked: false },
      { id: 'sb-6', label: '6 pieces okra', defaultChecked: false },
      { id: 'sb-7', label: '1 bundle kangkong (water spinach)', defaultChecked: false },
      { id: 'sb-8', label: '2 long green chilies (siling haba)', defaultChecked: false },
      { id: 'sb-9', label: '2 tbsp fish sauce (patis)', defaultChecked: true },
    ],
    steps: [
      {
        id: 'sb-s1',
        text: 'Simmer pork with water, onions, and tomatoes for 45 minutes until tender, skimming the surface.',
        defaultDone: false,
      },
      {
        id: 'sb-s2',
        text: 'Add sliced radish and tamarind broth base, then season gently with fish sauce.',
        defaultDone: false,
      },
      {
        id: 'sb-s3',
        text: 'Add okra and siling haba and simmer for 5 minutes until vegetables are crisp-tender.',
        defaultDone: false,
      },
      {
        id: 'sb-s4',
        text: 'Stir in kangkong leaves during the last minute, turn off the heat, and serve hot.',
        defaultDone: false,
      },
    ],
  },
];

export const STARTER_RECORDS = [
  {
    dish: 'Lumpiang Shanghai',
    category: 'Merienda',
    origin: 'Manila / Tagalog',
    timing: '25 min prep · 15 min cook · 40 min total',
    yield: '6 servings · 14 ingredients · 6 steps',
  },
  {
    dish: 'Sinigang na Baboy',
    category: 'Sabaw',
    origin: 'Central Luzon',
    timing: '1 hr 15 min total',
    yield: '6 servings',
  },
  {
    dish: 'Chicken Adobo',
    category: 'Ulam',
    origin: 'Saved starter dish',
    timing: '55 min total',
    yield: '4 servings',
  },
];

export const SETTINGS_LIST = [
  {
    name: 'Kusinero Profile',
    detail: 'Set your chef name (for example, Maria) to personalize the Welcome screen greeting.',
  },
  {
    name: 'Warm Dark Mode',
    detail: 'Switch to warm dark colors made for late dinner prep without harsh glare.',
  },
  {
    name: 'Keep Screen On While Cooking',
    detail: 'Stops your phone display from sleeping while a recipe detail screen is open.',
  },
  {
    name: 'Show Filipino Cooking Tips',
    detail: 'Show or hide practical kitchen tips on the Welcome screen anytime.',
  },
  {
    name: 'Default Sort Order',
    detail: 'Choose how your offline inventory sorts on launch, such as Newest First.',
  },
];
