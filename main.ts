const { readdirSync: ls, readFileSync: rd, writeFileSync: wr } = require("node:fs");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = ls(inputDir)[0];
const buf = rd(inputDir + "/" + name);
const length = buf.length;

let out = 0;
let pending = false;
for (let i = 0; i < length; i++) {
  const byte = buf[i];
  if (byte > 32) {
    if (!pending) {
      buf[out++] = byte;
      continue;
    }
  } else if (byte === 32 || byte === 9) {
    pending = true;
    continue;
  }
  if (pending) {
    if (byte !== 10 && out && buf[out - 1] !== 10) buf[out++] = 32;
    pending = false;
  }
  buf[out++] = byte;
}

wr(outputDir + "/" + name.slice(0, -2) + "out", buf.subarray(0, out));
