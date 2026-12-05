// Writes one poem to entry.txt in the output folder.
// Node standard library only. No network. Never touches the folder's permissions or owner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_BREAK = String.fromCharCode(10);

const poem = [
  "Any message on it? the girl asks,",
  "the blue icing already uncapped.",
  "",
  "A year ago this week I counted on your chest",
  "on the garage floor, out loud,",
  "thirty and two, thirty and two,",
  "until the men came and counted better.",
  "",
  "Tonight you're forty.",
  "Mom's bringing the good plates.",
  "You'll do the bit about the candles",
  "and the fire marshal, and we'll laugh",
  "on time.",
  "",
  "I've had the sentence a year.",
  "It has the word stayed in it.",
  "",
  "Just Happy Birthday, Danny, I say.",
  "She bends to it, tongue between her teeth,",
  "and gives the y a little tail.",
  "",
  "There's room for more, she says.",
  "I tell her I know.",
  "",
  "She boxes it. I carry it out to the car",
  "level, in both hands,",
  "the way they carried you.",
];

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), poem.join(LINE_BREAK), "utf8");
