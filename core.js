// Pure logic: dates, spaced repetition, answer checking, the daily plan. No DOM, so node can test it.
(function (root) {
  const pad = (n) => String(n).padStart(2, '0');

  // Day keys are local 'YYYY-MM-DD' strings. toISOString() would give the UTC day,
  // which is still "yesterday" in Vietnam until 7 a.m.
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const toDate = (key) => {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const addDays = (key, n) => {
    const d = toDate(key);
    d.setDate(d.getDate() + n);
    return dayKey(d);
  };

  // --- Spaced repetition: a simplified SM-2 -------------------------------
  // card = { r: correct in a row, i: interval in days, e: ease, d: due day, l: lapses, a: day added }
  const newCard = (today) => ({ r: 0, i: 1, e: 2.3, d: addDays(today, 1), l: 0, a: today });
  const knownCard = (today) => ({ r: 4, i: 30, e: 2.5, d: addDays(today, 30), l: 0, a: today, k: 1 });

  function grade(card, g, today) {
    const c = { ...card };
    if (g === 'again') {
      c.r = 0;
      c.i = 1;
      c.e = Math.max(1.3, c.e - 0.2);
      c.l += 1;
      delete c.k;
    } else {
      const grown = {
        hard: Math.max(c.i + 1, Math.round(c.i * 1.2)),
        good: c.r === 0 ? 3 : Math.max(c.i + 1, Math.round(c.i * c.e)),
        easy: c.r === 0 ? 5 : Math.max(c.i + 2, Math.round(c.i * c.e * 1.3)),
      };
      c.i = Math.min(365, g === 'hard' && c.r === 0 ? 1 : grown[g]);
      c.r += 1;
      if (g === 'hard') c.e = Math.max(1.3, c.e - 0.15);
      if (g === 'easy') c.e = Math.min(3, c.e + 0.1);
    }
    c.d = addDays(today, c.i);
    return c;
  }

  const MATURE = 21;
  const status = (card) => (!card ? 'new' : card.i >= MATURE ? 'mature' : 'learning');

  const dueIds = (cards, today) =>
    Object.keys(cards)
      .filter((id) => cards[id].d <= today)
      .sort((a, b) => (cards[a].d < cards[b].d ? -1 : cards[a].d > cards[b].d ? 1 : 0));

  // A fixed shuffle: look-alike neighbours in the lists (assess, assign, assist) land on different days.
  const place = {};
  const placeOf = (w) => (place[w.id] ??= rng(w.id)());

  // Own words first, then the chosen topics in turn so that each day is a mix.
  function pickNew(words, cards, topics, n) {
    const fresh = words.filter((w) => !cards[w.id]);
    const own = fresh.filter((w) => w.topic === 'own');
    const lanes = topics.map((t) => fresh.filter((w) => w.topic === t).sort((x, y) => placeOf(x) - placeOf(y)));
    const out = own.slice(0, n);
    for (let i = 0; out.length < n && lanes.some((l) => i < l.length); i++) {
      for (const l of lanes) if (i < l.length && out.length < n) out.push(l[i]);
    }
    return out;
  }

  // --- Text ----------------------------------------------------------------
  const plain = (ex) => (ex || '').replace(/\*/g, '');
  const answerIn = (word) => {
    const m = /\*([^*]+)\*/.exec(word.ex || '');
    return m ? m[1] : word.w;
  };

  const tokens = (s) =>
    s
      .toLowerCase()
      .normalize('NFC')
      .replace(/[‘’]/g, "'")
      .replace(/[-–—]/g, ' ')
      .replace(/[^\p{L}\p{N}' ]+/gu, ' ')
      .split(/\s+/)
      .filter(Boolean);
  const norm = (s) => tokens(s).join(' ');

  // Right if it matches the form used in the sentence, or the dictionary form.
  const isAnswer = (typed, word) => {
    const t = norm(typed);
    return t !== '' && (t === norm(answerIn(word)) || t === norm(word.w));
  };

  // "luồng (dữ liệu); lô, mẻ" -> ["luồng", "lô", "mẻ"]
  const senses = (vi) => vi.toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;]/).map((x) => x.trim()).filter(Boolean);

  // The typed word is another word in the bank that shares a meaning with the asked one.
  function isSynonym(typed, word, words) {
    const t = norm(typed);
    if (!t || isAnswer(typed, word)) return false;
    const want = senses(word.vi);
    return words.some((x) => norm(x.w) === t && senses(x.vi).some((v) => want.includes(v)));
  }

  // "deadline" -> "d_a_l_n_": every second letter of each word is left for the learner.
  const halfOf = (s) => {
    let n = 0;
    return [...s].map((ch) => (/\p{L}/u.test(ch) ? (n++ % 2 ? '_' : ch) : ((n = 0), ch))).join('');
  };

  // True while what is typed so far follows the word; a space and a hyphen count as the same.
  const follows = (typed, answer) => {
    const flat = (s) => s.toLowerCase().replace(/[-\s]/g, ' ');
    return flat(answer).startsWith(flat(typed)) || flat(typed).trimEnd() === flat(answer);
  };

  // A slip of the keyboard, not a wrong word: one letter off, or two in a long word.
  function nearMiss(typed, word) {
    const t = norm(typed);
    if (!t || isAnswer(typed, word)) return false;
    return [norm(answerIn(word)), norm(word.w)].some((a) => {
      if (a.length < 4) return false;
      let row = Array.from({ length: a.length + 1 }, (_, n) => n);
      for (let x = 1; x <= t.length; x++) {
        const prev = row;
        row = [x];
        for (let y = 1; y <= a.length; y++) row[y] = Math.min(prev[y] + 1, row[y - 1] + 1, prev[y - 1] + (t[x - 1] === a[y - 1] ? 0 : 1));
      }
      return row[a.length] <= (a.length >= 8 ? 2 : 1);
    });
  }

  // Words first learned on or after a day that have not passed the typing test yet.
  const untested = (cards, from) => Object.keys(cards).filter((id) => cards[id].a >= from && !cards[id].k && !cards[id].p);

  // Words still owed from earlier days. Never more than one day's goal, so it can always be paid back.
  function debt(log, since, today, goal, start = 0) {
    let d = Math.min(goal, start);
    for (let k = since; k < today; k = addDays(k, 1)) {
      const L = log[k] || {};
      d = L.core ? 0 : Math.min(goal, Math.max(0, d + goal - (L.p || 0)));
    }
    return d;
  }

  // Word-level diff (longest common subsequence) between the target sentence and what came back.
  function diff(target, got) {
    const a = tokens(target);
    const b = tokens(got);
    const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const parts = [];
    let i = 0;
    let j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i] === b[j]) {
        parts.push({ t: 'ok', w: a[i] });
        i++;
        j++;
      } else if (j >= b.length || (i < a.length && L[i + 1][j] >= L[i][j + 1])) parts.push({ t: 'miss', w: a[i++] });
      else parts.push({ t: 'extra', w: b[j++] });
    }
    const extra = parts.filter((p) => p.t === 'extra').length;
    return { parts, score: a.length ? L[0][0] / Math.max(a.length, L[0][0] + extra) : 0 };
  }

  // --- Randomness ------------------------------------------------------------
  // Seeded by a string, so a reload in the middle of the day keeps the same exercises.
  function rng(seed) {
    let h = 2166136261;
    for (const ch of seed) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
    return () => {
      h = (h + 0x6d2b79f5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(list, rand = Math.random) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Sentences for listening and speaking: words already studied first, newest first in the pool.
  function pickSentences(words, cards, topics, n, seed) {
    const rand = rng(seed);
    const has = words.filter((w) => w.ex);
    const seen = has.filter((w) => cards[w.id] && !cards[w.id].k);
    seen.sort((x, y) => (cards[x.id].a < cards[y.id].a ? 1 : cards[x.id].a > cards[y.id].a ? -1 : 0));
    const out = shuffle(seen.slice(0, 40), rand).slice(0, n);
    if (out.length < n) {
      const rest = has.filter((w) => !out.includes(w) && topics.includes(w.topic));
      out.push(...shuffle(rest, rand).slice(0, n - out.length));
    }
    return out;
  }

  // --- Streak ------------------------------------------------------------------
  // Today only breaks the streak once it is over.
  function streak(log, today) {
    const on = (k) => Boolean(log[k] && log[k].core);
    let now = 0;
    for (let k = on(today) ? today : addDays(today, -1); on(k); k = addDays(k, -1)) now++;
    let best = 0;
    for (const k of Object.keys(log)) {
      if (!on(k) || on(addDays(k, -1))) continue;
      let n = 0;
      for (let d = k; on(d); d = addDays(d, 1)) n++;
      best = Math.max(best, n);
    }
    return { now, best };
  }

  // Grammar and reading take turns; something never done comes before something done long ago.
  function pickLesson(grammar, reading, done) {
    const oldest = (list, kind) =>
      list
        .map((x, i) => ({ key: `${kind}:${x.id}`, i }))
        .map((x) => ({ ...x, at: (done[x.key] && done[x.key].at) || '' }))
        .sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : a.i - b.i))[0];
    const count = (kind) => Object.keys(done).filter((k) => k.startsWith(kind + ':')).length;
    const g = oldest(grammar, 'g');
    const r = oldest(reading, 'r');
    if (g.at === '' && r.at === '') return count('g') <= count('r') ? g.key : r.key;
    return g.at <= r.at ? g.key : r.key;
  }

  const out = {
    dayKey, toDate, addDays, newCard, knownCard, grade, status, dueIds, pickNew, plain, answerIn,
    tokens, norm, isAnswer, isSynonym, halfOf, follows, nearMiss, untested, debt, diff, rng, shuffle, pickSentences, streak, pickLesson, MATURE,
  };
  if (typeof module !== 'undefined') module.exports = out;
  else root.Core = out;
})(this);
