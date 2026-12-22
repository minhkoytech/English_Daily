// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../core.js');
const { TOPICS, WORDS } = require('../data/words3.js');
require('../data/words2.js');
const { GRAMMAR, READING, INTERVIEW, PROVERBS } = require('../data/lessons.js');

const T = '2026-12-22';

test('word bank: every line is complete and unique', () => {
  const seen = new Set();
  for (const w of WORDS) {
    for (const k of ['w', 'pos', 'ipa', 'vi', 'ex', 'exVi']) assert.ok(w[k], `${w.w}: missing ${k}`);
    assert.match(w.ipa, /^\/.+\/$/, w.w);
    assert.match(w.ex, /^[^*]*\*[^*]+\*[^*]*$/, `${w.w}: example needs exactly one starred part`);
    assert.ok(!/\d/.test(w.ex), `${w.w}: digits are ambiguous in dictation`);
    assert.ok(C.tokens(w.ex).length <= 14, `${w.w}: example too long for dictation`);
    assert.ok(!seen.has(w.id), `duplicate: ${w.id}`);
    seen.add(w.id);
    assert.ok(C.isAnswer(C.answerIn(w), w));
    assert.ok(C.isAnswer(w.w.toUpperCase(), w));
  }
  assert.equal(new Set(TOPICS.map((t) => t.id)).size, TOPICS.length);
});

test('lessons: questions have distinct options and an explanation', () => {
  for (const l of [...GRAMMAR, ...READING]) {
    assert.ok(l.questions.length >= 3, l.id);
    for (const q of l.questions) {
      assert.equal(new Set(q.o).size, 4, `${l.id}: ${q.q}`);
      assert.ok(q.why, q.q);
    }
  }
  for (const list of [GRAMMAR, READING, INTERVIEW]) assert.equal(new Set(list.map((x) => x.id)).size, list.length);
  assert.equal(PROVERBS.length, 31);
});

test('dates cross months, years and use the local day', () => {
  assert.equal(C.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(C.addDays('2028-03-01', -1), '2028-02-29');
  assert.equal(C.dayKey(new Date(2026, 11, 22, 0, 30)), T);
  assert.equal(C.dayKey(new Date(2026, 11, 22, 23, 59)), T);
});

test('intervals grow on success and reset on failure', () => {
  let c = C.newCard(T);
  assert.equal(c.d, '2026-12-23');
  const seq = [];
  let day = c.d;
  for (let n = 0; n < 6; n++) {
    c = C.grade(c, 'good', day);
    seq.push(c.i);
    day = c.d;
  }
  for (let n = 1; n < seq.length; n++) assert.ok(seq[n] > seq[n - 1], String(seq));
  assert.equal(C.status(c), 'mature');
  const failed = C.grade(c, 'again', day);
  assert.equal(failed.i, 1);
  assert.equal(failed.l, 1);
  assert.equal(failed.d, C.addDays(day, 1));
  assert.equal(c.l, 0, 'grade must not change the card it was given');
});

test('hard < good < easy at every stage, ease stays in range', () => {
  for (const c of [C.newCard(T), { r: 1, i: 3, e: 2.3, d: T, l: 0 }, { r: 5, i: 40, e: 1.3, d: T, l: 4 }]) {
    const [h, g, e] = ['hard', 'good', 'easy'].map((x) => C.grade(c, x, T).i);
    assert.ok(h < g && g < e, `${h} ${g} ${e}`);
  }
  let c = C.newCard(T);
  for (let n = 0; n < 30; n++) c = C.grade(c, 'again', T);
  assert.ok(c.e >= 1.3);
  for (let n = 0; n < 30; n++) c = C.grade(c, 'easy', T);
  assert.ok(c.e <= 3 && c.i <= 365);
});

test('due list: only today and earlier, most overdue first', () => {
  const cards = { a: { d: '2026-12-23' }, b: { d: T }, c: { d: '2026-12-01' } };
  assert.deepEqual(C.dueIds(cards, T), ['c', 'b']);
});

test('new words: own words first, topics mixed, nothing already studied', () => {
  const topics = TOPICS.map((t) => t.id);
  const own = { id: 'own:x', w: 'x', topic: 'own' };
  const got = C.pickNew([...WORDS, own], { agenda: C.newCard(T) }, topics, topics.length + 1);
  assert.equal(got[0].id, 'own:x');
  assert.ok(WORDS.length >= 1000, `only ${WORDS.length} words`);
  assert.ok(!got.some((w) => w.id === 'agenda'));
  assert.equal(new Set(got.slice(1).map((w) => w.topic)).size, topics.length);
  assert.equal(C.pickNew(WORDS, {}, ['data'], 1000).length, WORDS.filter((w) => w.topic === 'data').length);
  assert.deepEqual(C.pickNew(WORDS, {}, [], 5), []);
});

test('answers: case, punctuation and hyphens do not matter', () => {
  const w = { w: 'real-time', ex: 'A *real-time* view.' };
  assert.ok(C.isAnswer(' Real time ', w));
  assert.ok(!C.isAnswer('', w));
  assert.ok(!C.isAnswer('realtme', w));
  assert.ok(C.isAnswer('deploy', { w: 'deploy', ex: 'We *deployed* it.' }));
  assert.ok(C.isAnswer('deployed', { w: 'deploy', ex: 'We *deployed* it.' }));
});

test('dictation diff', () => {
  assert.equal(C.diff('We never deploy on Friday.', 'we never deploy on friday').score, 1);
  const d = C.diff('We never deploy on Friday.', 'we deploy in friday');
  assert.deepEqual(d.parts.filter((p) => p.t === 'miss').map((p) => p.w), ['never', 'on']);
  assert.deepEqual(d.parts.filter((p) => p.t === 'extra').map((p) => p.w), ['in']);
  assert.ok(d.score > 0.5 && d.score < 1);
  assert.equal(C.diff('Hello there', '').score, 0);
  assert.ok(C.diff('hello', 'hello hello hello hello').score < 0.5, 'padding must not score full marks');
});

test('streak survives an unfinished today and breaks on a gap', () => {
  const log = {};
  for (const k of ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-20', '2026-12-21']) log[k] = { core: true };
  log[T] = { n: 2 };
  assert.deepEqual(C.streak(log, T), { now: 2, best: 4 });
  log[T].core = true;
  assert.deepEqual(C.streak(log, T), { now: 3, best: 4 });
  assert.deepEqual(C.streak({}, T), { now: 0, best: 0 });
  assert.equal(C.streak({ '2026-12-20': { core: true } }, T).now, 0);
});

test('lessons alternate, cover everything once, then repeat the oldest', () => {
  const done = {};
  const order = [];
  const total = GRAMMAR.length + READING.length;
  for (let n = 0; n < total; n++) {
    const key = C.pickLesson(GRAMMAR, READING, done);
    order.push(key);
    done[key] = { at: C.addDays(T, n) };
  }
  assert.equal(new Set(order).size, total);
  assert.deepEqual(order.slice(0, 4).map((k) => k[0]), ['g', 'r', 'g', 'r']);
  assert.equal(C.pickLesson(GRAMMAR, READING, done), order[0]);
});

test('sentences: stable for one seed, no repeats, filled up when few words are known', () => {
  const topics = TOPICS.map((t) => t.id);
  const cards = { agenda: C.newCard(T), query: C.newCard(T), strength: C.knownCard(T) };
  const a = C.pickSentences(WORDS, cards, topics, 5, T + 'listen');
  assert.deepEqual(a, C.pickSentences(WORDS, cards, topics, 5, T + 'listen'));
  assert.equal(new Set(a).size, 5);
  assert.deepEqual(new Set(a.slice(0, 2).map((w) => w.id)), new Set(['agenda', 'query']));
});

test('a synonym is recognised, other words and the answer itself are not', () => {
  const by = (w) => WORDS.find((x) => x.w === w);
  assert.ok(C.isSynonym('Put off', by('procrastinate'), WORDS));
  assert.ok(!C.isSynonym('procrastinate', by('procrastinate'), WORDS));
  assert.ok(!C.isSynonym('invoice', by('procrastinate'), WORDS));
  assert.ok(!C.isSynonym('', by('procrastinate'), WORDS));
});

test('typing test: words learned since a day, not known ones, until passed', () => {
  const y = C.addDays(T, -1);
  const cards = { a: C.newCard(T), b: { ...C.newCard(T), p: 1 }, c: C.knownCard(T), d: C.newCard(y) };
  assert.deepEqual(C.untested(cards, T), ['a']);
  assert.deepEqual(C.untested(cards, y), ['a', 'd']);
});

test('near miss: small slips only, never the right answer or another word', () => {
  const w = { w: 'deadline', ex: 'Meet the *deadline*.' };
  assert.ok(C.nearMiss('dedline', w));
  assert.ok(C.nearMiss('daedline', w));
  assert.ok(!C.nearMiss('deadline', w));
  assert.ok(!C.nearMiss('headlights', w));
  assert.ok(!C.nearMiss('', w));
  assert.ok(!C.nearMiss('ax', { w: 'tax', ex: '' }), 'short words must be exact');
  assert.ok(!C.nearMiss('lead', { w: 'loan', ex: '' }));
});

test('debt: carries what was missed, can be paid back, never exceeds one goal', () => {
  const d = (n) => C.addDays(T, -n);
  assert.equal(C.debt({}, T, T, 50), 0, 'nothing is owed on the first day');
  assert.equal(C.debt({ [d(1)]: { p: 30 } }, d(1), T, 50), 20);
  assert.equal(C.debt({}, d(5), T, 50), 50, 'five missed days');
  assert.equal(C.debt({ [d(2)]: { p: 30 }, [d(1)]: { p: 70 } }, d(2), T, 50), 0, 'paid back');
  assert.equal(C.debt({ [d(2)]: { p: 30 }, [d(1)]: { p: 60 } }, d(2), T, 50), 10);
  assert.equal(C.debt({ [d(2)]: { p: 90 } }, d(2), T, 50), 50, 'extra words are not saved up');
  assert.equal(C.debt({ [d(1)]: { p: 12, core: true } }, d(1), T, 50), 0, 'a stamped day owes nothing');
  assert.equal(C.debt({}, T, T, 50, 20), 20);
});

test('faint letters: half of a word, and following it while typing', () => {
  assert.equal(C.halfOf('deadline'), 'd_a_l_n_');
  assert.equal(C.halfOf('put off'), 'p_t o_f');
  assert.equal(C.halfOf('long-term'), 'l_n_-t_r_');
  assert.ok(C.follows('', 'Trade-off'));
  assert.ok(C.follows('trade o', 'Trade-off'));
  assert.ok(C.follows('trade-off ', 'Trade-off'));
  assert.ok(!C.follows('trad3', 'Trade-off'));
  assert.ok(!C.follows('trade-offs', 'Trade-off'));
  for (const w of WORDS) assert.equal(C.halfOf(w.w).length, w.w.length);
});
