// pets-complain-one-line: writes one complaining line in a dog's voice to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22, standard
// library only, no network, fully deterministic.
//
// The line: the human bags the dog's poop and carries it home like treasure,
// then has the nerve to call the DOG gross. One concrete, instantly
// recognisable daily ritual, with the reversal landing in the last two words:
// the thing treated like treasure all walk long is suddenly "gross" — and the
// dog is the one blamed for it. No walks/dinner/vacuum cliché, no warm
// observation, just a specific grievance with a punch at the end.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

const TEXT =
  "My human picks up my poop in a little bag and carries it home like treasure \u2014 then calls ME gross.";

// The gate requires 1-140 Unicode code points, not only whitespace, and the
// brief requires exactly one line: fail loudly here rather than shipping an
// entry the scorer refuses.
const length = [...TEXT].length;
if (length < 1 || length > 140 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} characters, outside 1-140`);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry text must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

// Read back what was written and refuse a partial or altered write: the
// gate scores exactly these bytes, so a silent mismatch must fail here.
if (readFileSync(OUT, "utf8") !== TEXT) {
  throw new Error("entry.txt read-back does not match the entry text");
}
