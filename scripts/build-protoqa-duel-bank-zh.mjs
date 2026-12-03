import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { matchAnswer } from '../public/rules.mjs';

const read = async name => JSON.parse(await readFile(new URL('../data/' + name, import.meta.url), 'utf8'));
const { prompts: english, ...source } = await read('protoqa-duel.en.json');
const translations = await read('protoqa-duel.zh.localizations.json');
const output = new URL('../data/protoqa-duel.zh.json', import.meta.url);

// The translated answer groups follow the English groups in order.
const alignment = english.map(prompt => [prompt.id, prompt.text, prompt.answers.map(answer => answer.answer)]);
const fingerprint = createHash('sha256').update(JSON.stringify(alignment)).digest('hex');
assert.equal(fingerprint, '854741802a57f941aae64c4c5405b4447b0cdc5f4e6ac8d21dad0d502413f4cf',
  'The English prompts or answer group order changed. Review the Chinese alignment before regenerating.');
assert.equal(Object.keys(translations).length, english.length);

const prompts = english.map(prompt => {
  const [text, groups] = translations[prompt.id];
  assert.ok(text.trim().length, 'Missing question text for ' + prompt.id);
  assert.equal(groups.length, prompt.answers.length, 'Answer group count changed for ' + prompt.id);
  const answers = groups.flatMap((group, index) => {
    if (group === null) return [];
    const [answer, ...aliases] = Array.isArray(group) ? group : [group];
    const { tier, responseCount } = prompt.answers[index];
    return [{ answer, tier, aliases, responseCount }];
  });
  assert.ok(answers.length >= 6, 'Too few localized answer groups for ' + prompt.id);
  for (const { answer, aliases, tier } of answers) {
    for (const variant of [answer, ...aliases]) {
      const match = matchAnswer(variant, answers, 'zh');
      assert.equal(match?.answer, answer, `Invalid or ambiguous answer in ${prompt.id}: ${variant}`);
      assert.equal(match.tier, tier);
    }
  }
  return { ...prompt, text, answers };
});

const bank = {
  ...source,
  lang: 'zh',
  surveyLanguage: 'en',
  adaptation: '改写为简体中文，补充常用中文别名，并剔除部分与题意明显不符的答案组。',
  tierMethod: '暂沿用原英文调查的频次分档，仍需根据中国大陆玩家的试玩结果校准。',
  prompts,
};
await writeFile(output, JSON.stringify(bank, null, 2) + '\n');
console.log(`Wrote ${prompts.length} localized prompts to ${output.pathname}.`);
