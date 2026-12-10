// Suzan msg 285: the earlier glyph check (verifying the latin-ext woff2 files
// themselves contain U+0151 etc.) proved the WRONG thing -- the files were fine, the
// *wiring* in tokens.css wasn't. A @font-face with no unicode-range matches every
// character, and when two faces of the same family/weight both match a character,
// the LAST one in source order wins -- so a range-less plain-latin face placed AFTER
// the latin-ext face silently wins for every character they both cover, and the
// latin-ext file never actually gets used by the browser.
//
// This test proves what actually matters: for each Hungarian codepoint, which face
// WINS, by parsing the real tokens.css and replaying the browser's own last-match-wins
// rule -- not by checking that a file exists or that its cmap contains a glyph.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

type FontFace = { family: string; weight: string; src: string; ranges: [number, number][] | null };

function parseUnicodeRange(raw: string): [number, number][] {
  return raw.split(",").map((token) => {
    const [startHex, endHex] = token.trim().replace(/^U\+/i, "").split("-");
    const start = parseInt(startHex!, 16);
    const end = endHex ? parseInt(endHex, 16) : start;
    return [start, end];
  });
}

function parseFontFaces(css: string): FontFace[] {
  const blocks = css.match(/@font-face\{[^}]*\}/g) ?? [];
  return blocks.map((block) => {
    const family = /font-family:"([^"]+)"/.exec(block)![1]!;
    const weight = /font-weight:([^;]+);/.exec(block)![1]!.trim();
    const src = /url\(([^)]+)\)/.exec(block)![1]!;
    const rangeMatch = /unicode-range:([^;}]+)/.exec(block);
    const ranges = rangeMatch ? parseUnicodeRange(rangeMatch[1]!) : null;
    return { family, weight, src, ranges };
  });
}

/** Browser behavior: no unicode-range means "matches everything". */
function matches(face: FontFace, codepoint: number): boolean {
  if (face.ranges === null) return true;
  return face.ranges.some(([start, end]) => codepoint >= start && codepoint <= end);
}

/** Among same-family/weight faces, in source order, the LAST matching one wins. */
function winningFace(faces: FontFace[], family: string, weight: string, codepoint: number): FontFace | undefined {
  const candidates = faces.filter((f) => f.family === family && f.weight === weight && matches(f, codepoint));
  return candidates.at(-1);
}

const css = readFileSync(resolve(process.cwd(), "assets/css/tokens.css"), "utf-8");
const faces = parseFontFaces(css);

const HUNGARIAN_CODEPOINTS = {
  "U+0151 ő": 0x0151,
  "U+0171 ű": 0x0171,
  "U+0150 Ő": 0x0150,
  "U+0170 Ű": 0x0170,
};

// v2 handoff (Suzan msg 294, T1): two more style families, same self-hosted
// latin/latin-ext split, same unicode-range convention -- see docs/DEVIATIONS.md #1.
const FAMILY_WEIGHTS: Record<string, string[]> = {
  Geist: ["400", "500", "600"],
  "Geist Mono": ["400", "500"],
  Fraunces: ["400"],
  Inter: ["400", "600"],
  "JetBrains Mono": ["400"],
  Archivo: ["800", "900"],
  "Space Grotesk": ["400", "700"],
  "IBM Plex Mono": ["500"],
};

describe("Geist/Fraunces/Inter/Archivo/... @font-face wiring: which face actually wins for each Hungarian codepoint", () => {
  it("parses at least one @font-face block from the real tokens.css (sanity check on the test itself)", () => {
    expect(faces.length).toBeGreaterThan(0);
  });

  for (const [family, weights] of Object.entries(FAMILY_WEIGHTS)) {
    for (const weight of weights) {
      for (const [label, codepoint] of Object.entries(HUNGARIAN_CODEPOINTS)) {
        it(`${family} ${weight}: ${label} resolves to the latin-ext face, not the plain-latin one`, () => {
          const winner = winningFace(faces, family, weight, codepoint);
          expect(winner, `no face matched ${label} for ${family} ${weight} at all`).toBeDefined();
          expect(winner!.src).toContain("latin-ext");
        });
      }
    }
  }

  it("every plain-latin face has an explicit unicode-range (the actual bug: a missing one matches everything)", () => {
    const plainLatinFaces = faces.filter((f) => /latin-[0-9]+-normal\.woff2/.test(f.src));
    for (const face of plainLatinFaces) {
      expect(face.ranges, `${face.family} ${face.weight} (${face.src}) has no unicode-range`).not.toBeNull();
    }
  });
});
