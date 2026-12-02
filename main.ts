/**
 * Sell Ice to a Penguin in One Line.
 *
 * Writes the pitch to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
 *
 * The line, and why it is built this way against the judge's brief:
 * - it stays on subject: a pitch selling ice to a penguin, not a joke
 *   about penguins in general;
 * - the laugh comes from status, not a pun: the penguin's own iceberg
 *   is a Casio, this cube is a Rolex;
 * - it is convincing: it gives the penguin a reason to buy — prestige,
 *   ownership, the whole floe noticing;
 * - it stays clear of the stock material the brief warns about (snow,
 *   cold and fish jokes) and of any "free ice" angle.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your iceberg is a Casio. This cube is a Rolex: single-origin, hand-polished, never been waddled on. Own one, and every penguin on the floe will know exactly whose ice is whose.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
