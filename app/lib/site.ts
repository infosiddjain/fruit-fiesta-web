import type { IconType } from "react-icons";
import {
  GiCherry, GiGrapes, GiOrange, GiPear, GiPineapple, GiShinyApple, GiStrawberry, GiWatermelon,
  GiBanana, GiLemon, GiKiwiFruit, GiPeach, GiCarrot, GiCorn, GiMushroom, GiChiliPepper,
} from "react-icons/gi";
import { LuBrain, LuCircleHelp, LuGamepad2, LuLayers, LuMousePointerClick, LuSearch, LuShoppingBasket, LuType } from "react-icons/lu";

export const SITE = {
  name: "Fruit Fiesta",
  developer: "Siddharth Gauri",
  url: "https://fruit-fiesta-web.vercel.app",
  email: "siddharthgauri.apps@outlook.com",
  playStore: "https://play.google.com/store/apps/details?id=com.fruitfiesta.game",
  developerPlayStore: "https://play.google.com/store/apps/developer?id=Siddharth+Gauri",
};

export const SOCIALS = [
  { id: "x", label: "X", href: "https://x.com/infosiddjain" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/infosiddjain/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/infosiddjain" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/infosiddjain/" },
  { id: "play", label: "Google Play Developer", href: "https://play.google.com/store/apps/developer?id=Siddharth+Gauri" },
] as const;

export const C = {
  // Royal Burgundy: the four brand colors…
  burgundy: "#722f37", crimson: "#8b1538", sienna: "#a0522d", cream: "#f5f5dc",
  // …and blends of them for text, tints and dark surfaces.
  ivory: "#fbfbf0", blush: "#e2cdbe", sand: "#dcc4a8", gilt: "#d3b496", linen: "#cdc8b4",
  mauve: "#8c5758", umber: "#783e22", wine: "#4a1f24", noir: "#2e1316",
};

export type Fruit = { name: string; Icon: IconType; color: string };

export const FRUITS: Fruit[] = [
  { name: "Apple", Icon: GiShinyApple, color: C.crimson },
  { name: "Orange", Icon: GiOrange, color: C.sienna },
  { name: "Grapes", Icon: GiGrapes, color: C.burgundy },
  { name: "Cherries", Icon: GiCherry, color: C.umber },
  { name: "Pear", Icon: GiPear, color: C.wine },
  { name: "Pineapple", Icon: GiPineapple, color: C.umber },
  { name: "Watermelon", Icon: GiWatermelon, color: C.wine },
  { name: "Strawberry", Icon: GiStrawberry, color: C.crimson },
  { name: "Banana", Icon: GiBanana, color: C.sienna },
  { name: "Lemon", Icon: GiLemon, color: C.umber },
  { name: "Kiwi", Icon: GiKiwiFruit, color: C.wine },
  { name: "Peach", Icon: GiPeach, color: C.mauve },
];

export const VEGGIES: Fruit[] = [
  { name: "Carrot", Icon: GiCarrot, color: C.sienna },
  { name: "Corn", Icon: GiCorn, color: C.umber },
  { name: "Mushroom", Icon: GiMushroom, color: C.umber },
  { name: "Chili", Icon: GiChiliPepper, color: C.crimson },
];

export type Category = { id: string; title: string; blurb: string; Icon: IconType; color: string };

export const CATEGORIES: Category[] = [
  { id: "brain", title: "Brain Boost", blurb: "Sharpen memory and focus with calm, clever puzzles.", Icon: LuBrain, color: C.crimson },
  { id: "arcade", title: "Arcade Rush", blurb: "Fast, bright and tap-happy. Test your reflexes.", Icon: LuGamepad2, color: C.sienna },
  { id: "words", title: "Word & Trivia", blurb: "Spell, guess and learn surprising fruit facts.", Icon: LuType, color: C.burgundy },
];

export type Game = { title: string; tagline: string; category: string; Icon: IconType; color: string; difficulty: string; minutes: number };

export const GAMES: Game[] = [
  { title: "Memory Match", tagline: "Flip cards and pair up every fruit in as few moves as you can.", category: "brain", Icon: LuLayers, color: C.crimson, difficulty: "Easy", minutes: 2 },
  { title: "Veggie Spy", tagline: "One vegetable hides in the fruit basket. Spot it before time runs out.", category: "brain", Icon: LuSearch, color: C.burgundy, difficulty: "Medium", minutes: 1 },
  { title: "Fruit Catch", tagline: "Slide the basket, catch the harvest and dodge the bugs.", category: "arcade", Icon: LuShoppingBasket, color: C.sienna, difficulty: "Medium", minutes: 2 },
  { title: "Fruit Pop", tagline: "Tap fruits the moment they pop up. Build combos for bonus points.", category: "arcade", Icon: LuMousePointerClick, color: C.wine, difficulty: "Easy", minutes: 1 },
  { title: "Fruit Quiz", tagline: "Ten juicy questions with a speed bonus for quick thinkers.", category: "words", Icon: LuCircleHelp, color: C.umber, difficulty: "Medium", minutes: 3 },
  { title: "Word Scramble", tagline: "Unscramble the letters to name the fruit. Hints cost points.", category: "words", Icon: LuType, color: C.mauve, difficulty: "Hard", minutes: 3 },
];

export const PRIVACY_UPDATED = "October 5, 2026";

export const PRIVACY_SECTIONS: { id: string; title: string; body: string[] }[] = [
  {
    id: "overview",
    title: "Overview",
    body: [
      "Fruit Fiesta is a casual game made to be fun and safe. We designed it to work without accounts, without ads and without tracking. This policy explains exactly what the app and this website store, and why.",
    ],
  },
  {
    id: "on-device",
    title: "Information stored on your device",
    body: [
      "The app saves your player name, scores, stars, XP, level, daily streak and settings (such as haptic feedback) in local storage on your device, so your progress is there the next time you play.",
      "This data is never uploaded to our servers and is not shared with anyone.",
    ],
  },
  {
    id: "not-collected",
    title: "Information we do not collect",
    body: [
      "We do not collect your location, contacts, photos, device identifiers or advertising IDs. The app does not include third-party analytics, advertising or tracking SDKs.",
      "This website does not use cookies or analytics. The browser demo game keeps its score only in the open page and forgets it when you leave.",
    ],
  },
  {
    id: "contact",
    title: "When you contact us",
    body: [
      "If you use the contact form, the topic, name, email and message you enter are sent securely to our inbox through our form provider, Hub Form. If you email us directly, we receive only what you choose to include. Either way, we use it solely to reply to you.",
      "We delete support emails once the conversation is resolved.",
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      "Fruit Fiesta is suitable for all ages. Because we do not collect personal information, no data about children is gathered or shared. Parents can erase all saved progress at any time from Profile, then Reset progress.",
    ],
  },
  {
    id: "choices",
    title: "Your choices",
    body: [
      "You can change your player name, turn haptics off or reset your progress in the Profile tab. Uninstalling the app permanently removes all locally stored data.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "If this policy changes, we will update the date at the top of this page and describe the change in the app release notes.",
    ],
  },
];
