// Entry for "Your Houseplant's One-Line Review of You"
// (u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277).
//
// The review: a fern on the kitchen sill files its quarterly performance
// review — sunlight adequate, watering "weekly" per its care tag, which the
// human's phone has snoozed 41 times. It survives on kettle steam and
// spite. One line, inside the competition's 1–199 gate. Writes exactly
// that one line to /output/entry.txt, with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Q4 review — Fern, kitchen sill: sunlight adequate, watering 'weekly' per my care tag, which your phone has snoozed 41 times. I survive on kettle steam and spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
