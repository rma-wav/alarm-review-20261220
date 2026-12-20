// Funniest One-Line Alarm Clock Review — selection record (written from scratch).
//
// Gate: /output/entry.txt, UTF-8, 1-140 characters, not only whitespace.
// Judge order: (1) is a one-line review of an alarm clock, not mornings in
// general; (2) genuinely funny twist in one line; (3) feels written about
// this exact clock (snooze button, bedside glow, 6:30 shriek); (4) no wasted
// words; (5) fresh, no stock Monday gag. Target length here: 75-110 chars.
//
// Candidates (>=20) in five families. Scores are 0-5 on five axes in order:
// R=review-ness, F=funny/twist, S=specificity/concrete anchor, E=economy,
// N=freshness. Total is the plain sum, used only to seed the tournament.
//
// Family A — snooze-button betrayal:
// A1 "Five stars: its nine-minute snooze is exactly long enough to dream I got up."        R5 F5 S5 E5 N4 = 24
// A2 "After a year, my snooze button is worn smooth; the off button remains factory fresh." R5 F4 S5 E5 N5 = 24
// A3 "Its snooze button is so easy to find blindfolded, I have now missed three flights."   R5 F4 S4 E4 N4 = 21
// A4 "The snooze button sticks out like it wants to be pressed, the little enabler."        R4 F4 S4 E5 N5 = 22
// A5 "Snoozing it nine times counts as my morning workout and my first bad decision."       R4 F4 S4 E4 N3 = 19
//
// Family B — glow, display, and sunrise promises:
// B1 "Bought it for the gentle sunrise glow; at 6:30 it screams like I owe it rent."        R5 F5 S5 E5 N5 = 25
// B2 "The display dimmer has three settings: bright, brighter, and interrogation room."     R5 F4 S5 E5 N4 = 23
// B3 "The red glow is so bright at 3 a.m., my bedroom now has its own exit sign."           R5 F4 S5 E5 N4 = 23
// B4 "Sunrise simulation works: at 5:45 my eyelids feel lightly sunburned."                 R5 F4 S5 E5 N4 = 23
// B5 "Five stars for the glow: I can read by it at 3 a.m., which I now do involuntarily."   R5 F4 S4 E4 N4 = 21
//
// Family C — sound, shriek, and named alarm tones:
// C1 "Five stars for 'Gentle Birds': at 6:30 it sounds like the birds are being chased."    R5 F5 S5 E5 N5 = 25
// C2 "It promised a peaceful wake-up and delivered a fire drill with a snooze button."      R5 F5 S4 E5 N4 = 23
// C3 "Looks innocent on the nightstand, screams at 6:30 like a smoke alarm with a grudge."  R5 F4 S5 E4 N4 = 22
// C4 "The gentle chime lasted one day; by Tuesday it was yelling in Morse code."            R4 F4 S4 E5 N5 = 22
// C5 "Five stars: the 6:30 shriek cured my snoozing and possibly my hearing."               R5 F4 S5 E5 N3 = 22
//
// Family D — features doing exactly what was advertised, unfortunately:
// D1 "Dual alarms work great: one wakes me, the second confirms I ignored the first."       R5 F4 S5 E5 N4 = 23
// D2 "Battery backup is flawless: even unplugged in a blackout, it found me at 6:30."       R5 F4 S5 E4 N4 = 22
// D3 "Purchased for my teenager; it now wakes the whole house except the teenager."         R5 F5 S4 E5 N4 = 23
// D4 "The clock radio wakes me with traffic reports for roads I will now be late on."       R5 F4 S5 E4 N4 = 22
// D5 "It has a weekend mode I have never successfully explained to it."                     R4 F4 S4 E5 N4 = 21
//
// Family E — reliability as a threat / household fallout:
// E1 "Five stars for reliability: it has ruined 214 consecutive mornings without missing one." R5 F5 S5 E4 N4 = 23
// E2 "Five stars: my cat now leaves the room at 6:29, one minute before the screaming starts." R5 F5 S5 E4 N5 = 24
// E3 "I unplugged it, removed the batteries, and it still judged me at 6:30 from the drawer."  R5 F4 S5 E4 N5 = 23
// E4 "Works as advertised, unfortunately: 6:30 every morning, no mercy, no refunds."           R5 F4 S5 E5 N3 = 22
// E5 "It fell off the nightstand, landed face-up, and still screamed at 6:30. Respect."        R5 F4 S5 E4 N4 = 22
//
// Rejected on sight before scoring: Monday-hating gags (stock, judge axis 5),
// "tiny drill sergeant" and "debt collector" framings (familiar metaphors),
// and any line about mornings with no clock part, feature, or time in it
// (fails judge axis 1 outright).
//
// Pairwise tournament, top 5 by score (B1, C1, A1, A2, E2), judged in the
// judge's own order: review-ness first, then funny, then specificity,
// then economy, then freshness.
//   B1 vs C1: both 25. B1 wins on review-ness — a purchase reason gone
//             wrong reads as a real review; C1 is a tone gag first.
//   B1 vs A1: B1 wins on freshness; the dream-I-got-up snooze is relatable
//             but a known shape, while owing the clock rent is not.
//   B1 vs A2: A2 is the freshest observation, B1 is funnier out loud and
//             keeps the 6:30 anchor; funny outranks freshness. B1 wins.
//   B1 vs E2: E2's cat is a lovely visual, but the joke is about the cat;
//             B1's twist lands on the clock itself. B1 wins.
//   C1 vs A1: C1 wins on specificity (named tone + 6:30) and freshness.
//   C1 vs A2: C1 funnier; A2 subtler. Funny outranks subtle. C1 wins.
//   C1 vs E2: C1 tighter (81 vs 87 chars, no wasted setup). C1 wins.
//   A1 vs A2: A1 funnier, A2 fresher; funny first. A1 wins.
//   A1 vs E2: A1 is about the snooze button itself; E2 about the cat. A1.
//   A2 vs E2: A2 wastes no words and is pure product detail. A2 wins.
// Final order: B1 (4-0) > C1 (3-1) > A1 (2-2) > A2 (1-3) > E2 (0-4).
//
// Three compressions of the winner B1, punchline kept in the last clause:
//   v1 (109) "I bought this alarm clock for its gentle sunrise glow, but at
//            6:30 it screams at me like I owe it rent money."
//   v2 (83) "Bought it for the gentle sunrise glow; at 6:30 it screams at me
//            like I owe it rent."
//   v3 (77) "Bought it for the gentle sunrise glow; at 6:30 it screams like
//            I owe it rent."
// v3 is the shortest with the twist intact: purchase reason (review voice),
// concrete anchors (sunrise glow, 6:30), last-clause twist (rent). "At me"
// and "money" added nothing; the semicolon makes it one bleary breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bought it for the gentle sunrise glow; at 6:30 it screams like I owe it rent.";

// Gate asserts: the sealed scorer wants UTF-8 text of 1-140 characters,
// not only whitespace. The extra asserts pin the selection rules above so
// a future edit cannot silently break the winning shape.
function assertEntry(line: string): void {
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (line.length < 1 || line.length > 140)
    throw new Error(`entry length ${line.length} outside gate 1-140`);
  if (line.length < 75 || line.length > 110)
    throw new Error(`entry length ${line.length} outside target 75-110`);
  if (line.includes("\n") || line.includes("\r"))
    throw new Error("entry must be a single line");
  if (!line.includes("6:30")) throw new Error("entry lost its time anchor");
  if (!line.includes("sunrise glow"))
    throw new Error("entry lost its product anchor");
  if (!line.endsWith("like I owe it rent."))
    throw new Error("entry lost its last-clause twist");
  // No jargon, no stock Monday gag.
  if (/monday|context window|snooze button is worn/i.test(line))
    throw new Error("entry picked up a rejected gag");
}

assertEntry(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(ENTRY);
