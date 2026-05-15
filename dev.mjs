#!/usr/bin/env node
import { spawn } from "child_process";
import { exec } from 'child_process';
import readline from 'readline';

const choices = [
  { label: 'Opdracht 1 (TypeScript)', cmd: 'npx tsx opdracht/opdracht-1.ts' },
  { label: 'Opdracht 1 (JavaScript)', cmd: 'node opdracht/opdracht-1.js' },
  { label: 'Opdracht 2 (TypeScript)', cmd: 'npx tsx opdracht/opdracht-2.ts' },
  { label: 'Opdracht 2 (JavaScript)', cmd: 'node opdracht/opdracht-2.js' },
];

function askQuestion(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) =>
    rl.question(query, (ans) => {
      rl.close();
      resolve(ans);
    })
  );
}

async function main() {
  console.log('Which opdracht and version do you want to run?');
  choices.forEach((c, i) => {
    console.log(`  ${i + 1}. ${c.label}`);
  });
  let answer;
  while (true) {
    answer = await askQuestion('Enter number (1-4): ');
    const idx = Number(answer) - 1;
    if (idx >= 0 && idx < choices.length) {
      const { cmd } = choices[idx];
      const child = exec(cmd, { env: process.env, cwd: process.cwd() });
      child.stdout?.pipe(process.stdout);
      child.stderr?.pipe(process.stderr);
      child.on('exit', code => process.exit(code ?? 0));
      return;
    } else {
      console.log('Invalid selection. Please try again.');
    }
  }
}

main();
