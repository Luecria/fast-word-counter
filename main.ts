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
  const wordCounts = new Map<string, number>();
  let start = -1;
  const finish = (end: number) => {
    if (start < 0) return;
    const word = buf.toString('latin1', start, end);
    wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
    start = -1;
  };
  for (let i = 0; i < buf.length; i++) {
    const b = buf[i] | 32;
    if (b >= 97 && b <= 122) {
      if (start < 0) start = i;
      buf[i] = b;
    } else {
      finish(i);
    }
  }
  finish(buf.length);

  const words: string[] = [];
  const counts: number[] = [];
  let worst = 0;
  wordCounts.forEach((count, word) => {
    if (words.length < 10) {
      const i = words.length;
      words.push(word);
      counts.push(count);
      if (count < counts[worst] || (count === counts[worst] && word > words[worst])) {
        worst = i;
      }
      return;
    }
    if (count > counts[worst] || (count === counts[worst] && word < words[worst])) {
      words[worst] = word;
      counts[worst] = count;
      worst = 0;
      for (let i = 1; i < 10; i++) {
        if (counts[i] < counts[worst] || (counts[i] === counts[worst] && words[i] > words[worst])) {
          worst = i;
        }
      }
    }
  });
  const order = words.map((_, i) => i);
  order.sort((a, b) => counts[b] - counts[a] || (words[a] < words[b] ? -1 : words[a] > words[b] ? 1 : 0));
  const output = order.map((i) => `${words[i]} ${counts[i]}\n`).join('');
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, output);
}
