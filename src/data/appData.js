import screenWelcome from '../../Resources/1242.jpg';
import screenInventory from '../../Resources/1243.jpg';
import screenRandomizerPrompt from '../../Resources/1244.jpg';
import screenRandomizerResult from '../../Resources/1245.jpg';
import screenPalengkeEmpty from '../../Resources/1246.jpg';
import screenRecipeTop from '../../Resources/1247.jpg';
import screenRecipeBottom from '../../Resources/1248.jpg';
import screenPalengkePopulated from '../../Resources/1249.jpg';
import screenSettings from '../../Resources/1250.jpg';

export const SCREENSHOTS = {
  welcome: {
    id: 'welcome',
    src: screenWelcome,
    title: 'Welcome & Home',
    tag: 'Home',
    caption: 'Personalized "Mabuhay, Kusinero!" welcome hub with Recently Viewed dishes and Filipino Kusina Tips.',
    alt: 'Lutong Bahay Welcome screen showing Mabuhay Kusinero greeting, 3 Recipes Ready to Cook badge, Recently Viewed Chicken Adobo, Filipino Kusina Tip card, and three feature cards',
  },
  inventory: {
    id: 'inventory',
    src: screenInventory,
    title: 'Recipe Inventory',
    tag: 'Browse',
    caption: 'Filter by Favorites, Ulam, Sabaw, or Merienda, sort your collection, and tap + Add Recipe anytime.',
    alt: 'Lutong Bahay Recipe Inventory screen showing 3 recipes saved, category filter chips, Lumpiang Shanghai and Sinigang na Baboy cards, and an Add Recipe button',
  },
  randomizerPrompt: {
    id: 'randomizerPrompt',
    src: screenRandomizerPrompt,
    title: 'Anong Ulam? Prompt',
    tag: 'Decide',
    caption: 'Pick a category chip and let your offline kusina decide what to cook tonight.',
    alt: 'Lutong Bahay Anong Ulam randomizer bottom sheet showing category filter chips and a Pick for Me button',
  },
  randomizerResult: {
    id: 'randomizerResult',
    src: screenRandomizerResult,
    title: 'Anong Ulam? Result',
    tag: 'Decide',
    caption: 'Rolled Chicken Adobo with cook time and servings—jump straight in with Cook This! or Shuffle Again.',
    alt: 'Lutong Bahay Anong Ulam randomizer result showing Chicken Adobo (55 min, 4 servings) with Cook This and Shuffle Again buttons',
  },
  recipeTop: {
    id: 'recipeTop',
    src: screenRecipeTop,
    title: 'Ingredients & Timing',
    tag: 'Cook',
    caption: 'See Prep, Cook, Total time, and Servings at a glance, then check off ingredients as you prep.',
    alt: 'Lutong Bahay Recipe Detail screen for Lumpiang Shanghai showing Prep 25 min, Cook 15 min, Total 40 min, 6 Servings, and a checkable ingredients list with 0 of 14 checked',
  },
  recipeBottom: {
    id: 'recipeBottom',
    src: screenRecipeBottom,
    title: 'Timer & Step Progress',
    tag: 'Cook',
    caption: 'Export unchecked ingredients in one tap, run the built-in Cooking Timer, and check off each step live.',
    alt: 'Lutong Bahay Recipe Detail lower section showing Add Unchecked to Palengke List button, Cooking Timer, and step-by-step Cooking Instructions with progress bar',
  },
  palengkePopulated: {
    id: 'palengkePopulated',
    src: screenPalengkePopulated,
    title: 'Palengke List (Grouped)',
    tag: 'Shop',
    caption: 'Missing ingredients sync grouped under their recipe (For Lumpiang Shanghai) ready to tick off at the market.',
    alt: 'Lutong Bahay Palengke List showing 0 of 14 items bought, grouped under For Lumpiang Shanghai with checkable ingredient rows',
  },
  palengkeEmpty: {
    id: 'palengkeEmpty',
    src: screenPalengkeEmpty,
    title: 'Quick Manual Market Add',
    tag: 'Shop',
    caption: 'Type quick essentials like mantika, patis, or calamansi directly into your offline Palengke List.',
    alt: 'Lutong Bahay empty Palengke List screen showing quick-add input field and Add button',
  },
  settings: {
    id: 'settings',
    src: screenSettings,
    title: 'Kusina Settings',
    tag: 'Personalize',
    caption: 'Set your Kusinero name, toggle evening Dark Mode, Keep Screen On While Cooking, Tips, and sort order.',
    alt: 'Lutong Bahay Settings screen showing Kusinero Profile name field, Dark Mode, Keep Screen On While Cooking, Show Filipino Cooking Tips toggles, and Default Sort Order',
  },
};

export const GALLERY_ITEMS = [
  SCREENSHOTS.welcome,
  SCREENSHOTS.inventory,
  SCREENSHOTS.randomizerResult,
  SCREENSHOTS.recipeTop,
  SCREENSHOTS.recipeBottom,
  SCREENSHOTS.palengkePopulated,
  SCREENSHOTS.palengkeEmpty,
  SCREENSHOTS.settings,
];

export const KUSINA_TIPS = [
  {
    dish: 'Lumpiang Shanghai',
    tip: 'Seal Lumpiang Shanghai wrappers with a light dab of water and fry seam-side down first so rolls stay tight.',
  },
  {
    dish: 'Chicken Adobo',
    tip: 'Let the vinegar simmer uncovered for a few minutes before stirring so the sharp acidity mellows into a savory glaze.',
  },
  {
    dish: 'Sinigang na Baboy',
    tip: 'Add leafy greens like kangkong in the last minute of simmering and turn off the heat so they stay bright and crisp.',
  },
];

export const WALKTHROUGH_STEPS = [
  {
    id: 'browse',
    number: '01',
    chipLabel: 'Browse & Organize',
    title: 'Browse & Organize Your Recipes',
    summary:
      'Keep every treasured family dish neatly categorized right on your phone—searchable, sortable, and ready with zero signal.',
    highlights: [
      'Filter instantly by Favorites, Ulam, Sabaw, Merienda, and more',
      'Sort your kusina by Newest First or your preferred default order',
      'Add your own dishes and custom photos with the + Add Recipe button',
    ],
    screens: [
      {
        label: 'Recipe Inventory',
        screenshot: SCREENSHOTS.inventory,
      },
    ],
  },
  {
    id: 'decide',
    number: '02',
    chipLabel: 'Anong Ulam?',
    title: 'Decide Faster with "Anong Ulam?"',
    summary:
      'Staring at the fridge wondering what to cook? Open the built-in randomizer sheet, narrow by category, and let your kusina pick.',
    highlights: [
      'Filter by All, Ulam, Sabaw, or Merienda before rolling',
      'Tap Pick for Me! to reveal a random dish from your saved vault',
      'Jump straight in with Cook This! or tap Shuffle Again for another idea',
    ],
    screens: [
      {
        label: 'Pick for Me!',
        screenshot: SCREENSHOTS.randomizerPrompt,
      },
      {
        label: 'Rolled Result',
        screenshot: SCREENSHOTS.randomizerResult,
      },
    ],
  },
  {
    id: 'cook',
    number: '03',
    chipLabel: 'Timer & Steps',
    title: 'Follow Ingredients, Timer & Steps',
    summary:
      'Every recipe page is built for active cooking—with glanceable prep/cook times, checkable ingredients, a built-in timer, and step progress.',
    highlights: [
      'Prep, Cook, Total time, and Servings laid out in a clean summary strip',
      'Check off ingredients live (0 / 14 checked) so you never lose your place',
      'Set the built-in Cooking Timer and tap each step card as you finish it',
    ],
    screens: [
      {
        label: 'Ingredients & Stats',
        screenshot: SCREENSHOTS.recipeTop,
      },
      {
        label: 'Timer & Steps',
        screenshot: SCREENSHOTS.recipeBottom,
      },
    ],
  },
  {
    id: 'palengke',
    number: '04',
    chipLabel: 'Palengke List',
    title: 'Sync Missing Items to Palengke List',
    summary:
      'Missing a few ingredients before cooking? Export every unchecked ingredient straight to your offline market checklist in one tap.',
    highlights: [
      'Tap Add Unchecked to Palengke List directly from any recipe',
      'Items stay grouped by dish (e.g., For Lumpiang Shanghai • 0 / 14)',
      'Type quick staples like mantika or garlic manually anytime',
    ],
    screens: [
      {
        label: 'Grouped Market List',
        screenshot: SCREENSHOTS.palengkePopulated,
      },
      {
        label: 'Quick Manual Add',
        screenshot: SCREENSHOTS.palengkeEmpty,
      },
    ],
  },
];

export const SAMPLE_DISHES = [
  {
    id: 'lumpiang-shanghai',
    name: 'Lumpiang Shanghai',
    category: 'Merienda',
    region: 'Manila / Tagalog',
    time: '40 min',
    servings: '6 servings',
    ingredientsCount: 14,
  },
  {
    id: 'sinigang-na-baboy',
    name: 'Sinigang na Baboy',
    category: 'Sabaw',
    region: 'Central Luzon',
    time: '1 hr 15 min',
    servings: '6 servings',
    ingredientsCount: 12,
  },
  {
    id: 'chicken-adobo',
    name: 'Chicken Adobo',
    category: 'Ulam',
    region: null,
    time: '55 min',
    servings: '4 servings',
    ingredientsCount: 9,
  },
];

export const PERSONALIZATION_FEATURES = [
  {
    title: 'Kusinero Profile',
    description: 'Add your chef name (e.g., Maria) to personalize your Welcome screen greeting.',
  },
  {
    title: 'Warm Dark Mode',
    description: 'Switch to warm dark colors designed to feel comfortable for evening cooking.',
  },
  {
    title: 'Keep Screen On While Cooking',
    description: 'Prevent your phone display from sleeping while following recipe steps.',
  },
  {
    title: 'Show Filipino Cooking Tips',
    description: 'Display or hide practical kitchen tips on your home screen anytime.',
  },
  {
    title: 'Default Sort Order',
    description: 'Choose how your offline recipe inventory sorts every time you open the app.',
  },
];
