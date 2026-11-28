// News image entry for 28 November 2026 (make.fun news-image-20261128).
// The poster beside this file, entry.png, sums up that one day's world news:
// a depot explosion beside a school in Kunar, Afghanistan, Russia's record
// claim of 1,246 drones shot down over Ukraine, Taiwan's local elections
// under Chinese military pressure, Spain on the eve of a snap election, a
// U.S. strike on a ship running the Iran blockade, and Victoria's state
// election flipping in Australia. This program copies that poster to the
// output location.
//
// Local check:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const posterPath = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A fresh output folder may not exist yet, so create it before copying;
// copyFileSync on its own would fail with ENOENT in that case.
mkdirSync(outDir, { recursive: true });
copyFileSync(posterPath, join(outDir, 'entry.png'));
