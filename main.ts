// Late Line, Big Laugh — one short line excusing a late arrival.
// The judge compares entries in pairs on: (1) a one-line excuse for being
// late to work, (2) a sharper twist that lands in the line itself,
// (3) freshness over stock excuses, (4) tight one-read wording, and
// (5) a straight-faced excuse a boss might actually hear.
//
// Twelve candidates were drafted and pairwise-eliminated against those
// criteria (stock premises — traffic jams, dead alarms, trains — lose on
// freshness unless the twist inverts them):
//
//  1. GPS rerouted me around traffic into a parade honoring traffic.
//     Funny, but GPS is a stock premise and the parade strains belief.
//  2. My elevator stopped at every floor for people also leaving on time.
//     Believable and deadpan; loses to sharper twists below.
//  3. I hit snooze with the confidence of a man who owns the company.
//     Strong self-own, but snooze is the stockest premise of all.
//  4. My coffee machine needed a firmware update; I would not face this
//     meeting unpatched. Fresh and modern, but a boss answers "skip it".
//  5. The badge reader rejected me for insufficient enthusiasm.
//     Reads as a crafted joke, not an excuse anyone would give.
//  6. My train was on time; I rode the express the wrong way with total
//     conviction. Good tag, but the loop in 11 twists harder.
//  7. A sprinkler baptized my clean shirt; the backup shirt had opinions.
//     Vivid, but the second half lands vague.
//  8. Every light was green, so I stopped to check what I had forgotten.
//     Convoluted; fails the one-read test.
//  9. My car would not start, so I took the bus, which would not stop.
//     Punchy, but the symmetry feels written rather than lived.
// 10. The office door was locked and I waited for it to notice me.
//     Deadpan, but whimsical where the winner stays believable.
// 11. I left early to beat traffic, arrived early, then went back for my
//     laptop, which is how I discovered traffic. WINNER: the excuse
//     inverts the stock traffic premise — the traffic was not there
//     until the speaker went back for it — and it stays straight-faced
//     enough to say to a boss with a straight face.
// 12. My phone died, so I experienced time the medieval way: approximately.
//     The tag lands, but a dead phone is a stock alarm in disguise.
//
// Final pair was 4 vs 11: the firmware line is fresher wordplay, but 11
// is the stronger excuse — its twist is structural, self-inflicted, and
// impossible to argue with, which is what criterion 5 rewards.
//
// Refinement after a local run: the shipped line now opens with the
// apology itself ("Sorry I'm late —") so it reads as an excuse spoken
// to a boss rather than a story told later, and the loop is tightened
// ("and that's how I discovered traffic") so the reversal lands in one
// read. A length guard keeps the output inside the 1-140 character gate.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I left early to beat traffic, arrived early, went back for my laptop, and that's how I discovered traffic.";

const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim() === "") {
  throw new Error(`entry line out of gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
