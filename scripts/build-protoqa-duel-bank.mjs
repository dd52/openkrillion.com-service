import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { matchAnswer, normalize } from '../public/rules.mjs';

const input = new URL('../data/dev/dev.crowdsourced.jsonl', import.meta.url);
const output = new URL('../data/protoqa-duel.en.json', import.meta.url);
const rows = (await readFile(input, 'utf8')).trim().split(/\r?\n/).map(line => JSON.parse(line));
const prompts = [];
const ids = new Set();
let ambiguous = 0;

for (const row of rows) {
  const id = 'protoqa-' + row.metadata.id;
  const text = row.question.original.trim();
  const total = row.num.answers;
  const rawCounts = row.answers.raw;
  assert.ok(row.metadata.id && text && !ids.has(id), 'Expected a unique ProtoQA prompt');
  assert.ok(Number.isInteger(total) && total > 0, 'Invalid respondent count for ' + id);
  ids.add(id);

  const seen = new Map();
  const groups = Object.values(row.answers.clusters).map(group => {
    assert.ok(Number.isInteger(group.count) && group.count > 0 && group.count <= total, 'Invalid answer count for ' + id);
    const variants = new Map();
    for (const raw of group.answers) {
      const answer = raw.trim();
      const key = normalize(answer);
      if (key && answer.length <= 256 && !variants.has(key)) variants.set(key, answer);
    }
    for (const key of variants.keys()) seen.set(key, (seen.get(key) || 0) + 1);
    return { count: group.count, variants };
  });

  const answers = [];
  for (const { count, variants } of groups) {
    const unique = [];
    for (const [key, variant] of variants) {
      if (seen.get(key) === 1) unique.push(variant);
    }
    if (!unique.length) continue;
    unique.sort((a, b) => (rawCounts[b] ?? 0) - (rawCounts[a] ?? 0));
    const [answer, ...aliases] = unique;
    const share = count / total;
    const tier = share >= 0.2 ? 'plankton' : share >= 0.1 ? 'schooler' : share >= 0.05 ? 'rare' : 'deepcut';
    answers.push({ answer, tier, aliases, responseCount: count });
  }
  if (answers.length < 6) continue;

  for (const { answer, aliases, tier } of answers) {
    for (const variant of [answer, ...aliases]) {
      const match = matchAnswer(variant, answers);
      assert.equal(match?.answer, answer, `Alias collision in ${id}: ${variant}`);
      assert.equal(match.tier, tier);
    }
  }
  ambiguous += [...seen.values()].filter(count => count > 1).length;
  prompts.push({ id, text, respondentCount: total, answers });
}

assert.ok(prompts.length >= 7, 'Expected enough prompts for a full duel');
const bank = {
  source: 'ProtoQA crowdsourced development split',
  attribution: 'Michael Boratko, Xiang Lorraine Li, Tim O’Gorman, Rajarshi Das, Dan Le, and Andrew McCallum (2020)',
  paper: 'https://aclanthology.org/2020.emnlp-main.85/',
  sourceFile: 'https://github.com/iesl/protoqa-data/blob/master/data/dev/dev.crowdsourced.jsonl',
  license: 'CC BY 4.0',
  licenseUrl: 'https://github.com/iesl/protoqa-data/blob/master/LICENSE',
  lang: 'en',
  reviewStatus: 'draft',
  adaptation: 'Selected prompts with six or more usable answer groups, chose display answers by response count, normalized aliases, and assigned provisional tiers.',
  tierMethod: 'Survey response share by group: 20%+ plankton, 10%+ schooler, 5%+ rare, below 5% deepcut. Editorial tiers require review.',
  prompts,
};
await writeFile(output, JSON.stringify(bank, null, 2) + '\n');
console.log(`Wrote ${prompts.length} prompts from ${rows.length} rows to ${output.pathname}. Excluded ${ambiguous} ambiguous aliases from included prompts.`);
