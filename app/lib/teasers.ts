export type Teaser = { q: string; a: string; w: [string, string, string]; why: string };

/** One small puzzle a day for the website. These are separate from the questions in the app. */
export const TEASERS: Teaser[] = [
  { q: "A bowl has 6 kiwis. You eat half, then half of what is left goes to a friend, rounded up. How many remain?", a: "1", w: ["2", "3", "0"], why: "Six becomes three. Half of three rounded up is two, which leaves one." },
  { q: "What gets wetter the more it dries your fruit?", a: "A towel", w: ["The sun", "A basket", "A fan"], why: "A towel takes on the water it wipes away." },
  { q: "Pears cost 4 coins and figs cost 1. You spend 11 coins on 5 fruits. How many pears did you buy?", a: "2", w: ["1", "3", "4"], why: "Two pears are 8 coins and three figs are 3. That is 11 coins for 5 fruits." },
  { q: "Which letter comes next: M, T, W, T, F, ...?", a: "S", w: ["M", "W", "G"], why: "They are the first letters of the weekdays, so Saturday is next." },
  { q: "A melon weighs 2 kilos plus half its own weight. How heavy is it?", a: "4 kilos", w: ["3 kilos", "2.5 kilos", "6 kilos"], why: "If half the melon is 2 kilos, the whole melon is 4." },
  { q: "I shrink every time I am used in the wash, but I keep your fruit bowl clean. What am I?", a: "Soap", w: ["A sponge", "Water", "A brush"], why: "A bar of soap wears away a little with each wash." },
  { q: "Which number is missing: 2, 6, 12, 20, ?, 42", a: "30", w: ["28", "32", "36"], why: "The gaps are 4, 6, 8, 10 and 12, so 20 plus 10 is 30." },
  { q: "Tom's basket holds twice as many limes as Una's. Together they hold 18. How many are in Una's?", a: "6", w: ["9", "12", "8"], why: "Una has one part and Tom two. Eighteen split into three parts is 6." },
  { q: "What can run down a hill without legs and water a whole orchard?", a: "A stream", w: ["A farmer", "A shadow", "A gate"], why: "Streams run downhill and feed the trees below." },
  { q: "Four crates sit in a square. The apples are left of the pears. The figs are below the apples. The dates take the last place. Where are the dates?", a: "Below the pears", w: ["Left of the figs", "Above the apples", "Between the pears and apples"], why: "Apples and pears fill the top row and figs the bottom left, so the bottom right is left." },
  { q: "How many times can you take 5 lemons from a pile of 25?", a: "Once", w: ["Five times", "Four times", "Six times"], why: "After the first time, the pile is no longer 25." },
  { q: "Which word fits both gaps: a ___ of cards, and the ___ of a ship?", a: "Deck", w: ["Pack", "Hull", "Hand"], why: "You shuffle one deck and walk on the other." },
  { q: "It takes 10 minutes to boil one egg. How long do three eggs take in the same pot?", a: "10 minutes", w: ["30 minutes", "13 minutes", "20 minutes"], why: "They all boil together." },
  { q: "What has a bed but never sleeps, and a mouth but never eats?", a: "A river", w: ["A garden", "A cave", "A bottle"], why: "Rivers have a bed, a mouth and even branches." },
  { q: "A vine grows 1 m on day one, 2 m on day two, 3 m on day three. How long is it after day five?", a: "15 m", w: ["5 m", "10 m", "12 m"], why: "1 + 2 + 3 + 4 + 5 is 15." },
  { q: "Which shape has the most sides?", a: "Octagon", w: ["Hexagon", "Pentagon", "Square"], why: "An octagon has eight sides." },
  { q: "All ripe plums on this tray are purple. This plum is ripe and on the tray. What color is it?", a: "Purple", w: ["Green", "Red", "Cannot tell"], why: "It meets both conditions, so the rule applies to it." },
  { q: "What do you break before you can use it, even when it is fresh from the farm?", a: "An egg", w: ["A leaf", "A jar", "A seed"], why: "The shell has to go first." },
  { q: "A clock strikes 4 times in 6 seconds. How long does it take to strike 8 times?", a: "14 seconds", w: ["12 seconds", "16 seconds", "10 seconds"], why: "Four strikes have three gaps of 2 seconds. Eight strikes have seven gaps." },
  { q: "Rearrange the letters of LEMON to get another fruit.", a: "Melon", w: ["Mango", "Olive", "Lime"], why: "Lemon and melon use exactly the same five letters." },
  { q: "If tomorrow is Monday, what day was yesterday?", a: "Saturday", w: ["Sunday", "Friday", "Tuesday"], why: "Today is Sunday, so yesterday was Saturday." },
  { q: "What is full of holes but still holds water?", a: "A sponge", w: ["A net", "A sieve", "A basket"], why: "The tiny holes are exactly where the water goes." },
  { q: "Nine berries look the same but one is heavier. How many weighings on a balance do you need to be sure to find it?", a: "2", w: ["1", "3", "4"], why: "Weigh three against three to find the group, then one against one." },
  { q: "I have branches but no bark and no fruit, and people visit me for money. What am I?", a: "A bank", w: ["A market", "A river", "A library"], why: "Banks have branches in many towns." },
  { q: "Double me and add 6 to get 20. What number am I?", a: "7", w: ["8", "13", "10"], why: "20 minus 6 is 14, and half of 14 is 7." },
  { q: "Which is the odd one out?", a: "Basil", w: ["Mango", "Papaya", "Guava"], why: "Basil is a herb. The other three are tropical fruits." },
  { q: "A ladder leans on a tree. Each rung is 30 cm apart and there are 11 rungs. How far is the first from the last?", a: "3 m", w: ["3.3 m", "2.7 m", "3.6 m"], why: "Eleven rungs have ten gaps, and ten times 30 cm is 3 m." },
  { q: "What has keys but opens no door?", a: "A piano", w: ["A janitor", "A chest", "A gate"], why: "Its keys open songs instead." },
  { q: "Half of the juice in a jug is drunk each hour. It is empty enough to wash when a quarter is left. How long does that take?", a: "2 hours", w: ["1 hour", "3 hours", "4 hours"], why: "One hour leaves a half and two hours leave a quarter." },
  { q: "Which number does not fit: 9, 16, 25, 35, 49?", a: "35", w: ["16", "25", "49"], why: "The others are square numbers: 3, 4, 5 and 7 times themselves." },
];

/** Local calendar day as a running number, so the teaser changes at the visitor's midnight. */
export const dayNumber = (now = new Date()) =>
  Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);

export const teaserFor = (day: number) => TEASERS[day % TEASERS.length];

/** Options in an order that is fixed for the day but does not give the answer away. */
export function optionsFor(day: number): string[] {
  const { a, w } = teaserFor(day);
  const options: string[] = [...w];
  options.splice((day * 7 + Math.floor(day / 4)) % 4, 0, a);
  return options;
}
