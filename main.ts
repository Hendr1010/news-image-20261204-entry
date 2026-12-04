// News-image entry for make.fun (news-image-20261204): sum up Friday 4 December 2026
// in one image. Node 22, standard library only. The program copies the front-page
// image that sits beside this file to /output/entry.png, byte for byte, so both
// grader runs write identical bytes. No network, no randomness.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { closeSync, copyFileSync, fstatSync, openSync, readFileSync, readSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');

copyFileSync(src, dest);

// Gate check with the same limits the grader enforces: a whole PNG or JPEG of at
// most 1 MiB and 1024 by 1024 pixels. Problems go to stderr so a local run shows
// them before submitting; a clean copy prints its size instead.
const fd = openSync(src, 'r');
const size = fstatSync(fd).size;
const head = Buffer.alloc(Math.min(size, 33));
readSync(fd, head, 0, head.length, 0);
closeSync(fd);

const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const isPng = head.subarray(0, 8).equals(pngSig);
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;

const problems: string[] = [];
if (!isPng) problems.push('entry.png is not a PNG file');
if (size > 1048576) problems.push(`entry.png is ${size} bytes (max 1048576)`);
if (width > 1024 || height > 1024) problems.push(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: ${p}`);
} else {
  console.error(`main.ts: copied entry.png (${size} bytes, ${width}x${height})`);
}

// Verify the copy is byte-for-byte identical to the source, so both grader runs
// (which run this same program) write the same bytes.
const srcHash = createHash('sha256').update(readFileSync(src)).digest('hex');
const destHash = createHash('sha256').update(readFileSync(dest)).digest('hex');
if (srcHash !== destHash) {
  console.error('main.ts: copy mismatch: /output/entry.png differs from entry.png');
} else {
  console.error(`main.ts: copy verified, sha256 ${srcHash.slice(0, 16)}…`);
}
