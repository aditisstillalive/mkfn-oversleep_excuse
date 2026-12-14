// Oversleep excuse entry: picks one line from a scored shortlist and writes it
// to /output/entry.txt for the make.fun gate (UTF-8, 1-120 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 120;

type Candidate = { text: string; angle: string; pick?: boolean };

// Shortlist: one distinct angle each. Only the picked line ships.
const SHORTLIST: Candidate[] = [
  { angle: "am/pm mix-up (reheated)", text: "My alarm was set for 6:30 PM, and to be fair I was up at 6:30 PM sharp." },
  { angle: "meeting habit", text: "My alarm was my boss's voice, and I sleep through that every Monday." },
  { angle: "phone update", text: "My phone updated overnight and renamed my alarm 'Suggested Rest: 11 hours'." },
  { angle: "smoke detector", text: "The smoke alarm chirped at 3:14 AM and I spent till 6 finding which one." },
  // "graded" primes the exam frame so "retake" lands as the last word.
  { angle: "sleep tracker exam", pick: true, text: "My sleep tracker graded last night 41/100, so I stayed in bed for the retake." },
  { angle: "snooze principle", text: "I hit snooze 14 times; the 15th was a matter of principle." },
  { angle: "dog with initiative", text: "My dog learned to switch off the alarm and I won't punish initiative." },
  { angle: "cat breakfast", text: "My cat reset my alarm to her breakfast time, 9:40." },
];

function gate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > CAP || text.trim() === "") {
    throw new Error(`gate: ${chars} chars, cap ${CAP}: ${text}`);
  }
  return text;
}

const picked = SHORTLIST.filter((c) => c.pick);
if (picked.length !== 1) throw new Error(`expected one pick, got ${picked.length}`);
const chosen = picked[0];

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), gate(chosen.text), "utf8");
console.log(`${Buffer.byteLength(chosen.text)} bytes: ${chosen.text}`);
