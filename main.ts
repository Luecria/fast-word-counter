import fs from 'node:fs';
import path from 'node:path';

const inputDir = process.env.INPUT_DIR || '/input';
const outputDir = process.env.OUTPUT_DIR || '/output';
let inputName: string | undefined;
try {
  inputName = fs.readdirSync(inputDir).find((name) => name.endsWith('.in'));
} catch {}

if (!inputName) {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, 'empty.out'), '');
} else {
  const inputPath = path.join(inputDir, inputName);
  const outputPath = path.join(outputDir, inputName.slice(0, -3) + '.out');
  const buf = fs.readFileSync(inputPath);
  const counts = new Map<string, number>();
  let start = -1;
  const finish = (end: number) => {
    if (start < 0) return;
    const word = buf.toString('latin1', start, end);
    counts.set(word, (counts.get(word) || 0) + 1);
    start = -1;
  };
  for (let i = 0; i < buf.length; i++) {
    const b = buf[i];
    if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) {
      if (start < 0) start = i;
      if (b >= 65 && b <= 90) buf[i] = b | 32;
    } else {
      finish(i);
    }
  }
  finish(buf.length);

  const top: { word: string; count: number }[] = [];
  const better = (a: { word: string; count: number }, b: { word: string; count: number }) =>
    a.count > b.count || (a.count === b.count && a.word < b.word);
  for (const [word, count] of counts) {
    const item = { word, count };
    if (top.length < 10) {
      top.push(item);
      continue;
    }
    let worst = 0;
    for (let i = 1; i < 10; i++) if (better(top[worst], top[i])) worst = i;
    if (better(item, top[worst])) top[worst] = item;
  }
  top.sort((a, b) => b.count - a.count || (a.word < b.word ? -1 : a.word > b.word ? 1 : 0));
  const output = top.map(({ word, count }) => `${word} ${count}\n`).join('');
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, output);
}
