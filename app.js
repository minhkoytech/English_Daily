'use strict';
{
  const {
    dayKey, toDate, addDays, newCard, knownCard, grade, status, dueIds, pickNew, plain, answerIn,
    isAnswer, isSynonym, halfOf, follows, nearMiss, untested, debt, diff, shuffle, pickSentences, streak, pickLesson,
  } = Core;

  const app = document.getElementById('app');
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const ICONS = {
    sound: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="m14 6-6 6 6 6"/>',
    right: '<path d="m10 6 6 6-6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  };
  const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  // --- Saved state ---------------------------------------------------------
  const KEY = 'english-daily';
  const MUST = 50; // the least a day can ask for in strict mode
  const blank = () => ({
    v: 1,
    cards: {}, // word id -> spaced repetition card
    own: [], // words the user added
    log: {}, // day -> { n: new, p: passed the test, r: reviews, ok, bad, ld: lesson done, listen, speak, core }
    done: {}, // 'g:id' | 'r:id' | 'i:id' -> { at, s: score, of }
    // picked: the user chose the goal; seen: topics that existed at the last save.
    // Strict mode: since = first day that counts; debt is added up from the day `mark`,
    // starting at `owed`; off = day it ends (always tomorrow or later when it is set).
    set: { strict: true, since: dayKey(), mark: dayKey(), owed: 0, off: '', goal: MUST, picked: false, topics: TOPICS.map((t) => t.id), seen: TOPICS.map((t) => t.id), voice: '', rate: 0.95, auto: true },
  });

  // Also used for imported files, so nothing in here may be trusted.
  function clean(raw) {
    const s = blank();
    const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
    const isDay = (d) => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d);
    if (!raw || raw.v !== 1) return null;
    for (const [id, c] of Object.entries(obj(raw.cards)))
      if (c && isDay(c.d) && [c.r, c.i, c.e, c.l].every(Number.isFinite))
        s.cards[id] = { r: c.r, i: c.i, e: c.e, d: c.d, l: c.l, a: isDay(c.a) ? c.a : c.d, ...(c.k ? { k: 1 } : {}), ...(c.p ? { p: 1 } : {}), ...(c.m > 1 ? { m: 2 } : {}) };
    for (const w of Array.isArray(raw.own) ? raw.own : [])
      if (w && typeof w.id === 'string' && w.w && w.vi) {
        const t = (k) => String(w[k] || '').slice(0, 400);
        s.own.push({ id: w.id, w: t('w'), pos: t('pos'), ipa: t('ipa'), vi: t('vi'), ex: t('ex'), exVi: t('exVi'), topic: 'own' });
      }
    for (const [k, L] of Object.entries(obj(raw.log)))
      if (isDay(k)) s.log[k] = Object.fromEntries(Object.entries(obj(L)).filter(([, v]) => typeof v === 'number' || v === true));
    for (const [k, d] of Object.entries(obj(raw.done))) if (d && isDay(d.at)) s.done[k] = { at: d.at, s: Number(d.s) || 0, of: Number(d.of) || 0 };
    const set = obj(raw.set);
    // The goal used to default to 8; keep an old value only if it was a deliberate choice.
    if (Number.isFinite(set.goal) && (set.picked || set.goal !== 8)) {
      s.set.goal = Math.min(100, Math.max(1, Math.round(set.goal)));
      s.set.picked = !!set.picked;
    }
    if (Number.isFinite(set.rate)) s.set.rate = Math.min(1.5, Math.max(0.5, set.rate));
    s.set.strict = set.strict !== false;
    if (isDay(set.since)) s.set.since = set.since;
    s.set.mark = isDay(set.mark) ? set.mark : s.set.since;
    if (isDay(set.off)) s.set.off = set.off;
    if (Number.isFinite(set.owed)) s.set.owed = Math.min(100, Math.max(0, Math.round(set.owed)));
    if (s.set.strict && !(s.set.off && dayKey() >= s.set.off)) s.set.goal = Math.max(MUST, s.set.goal);
    // Topics added to the app since the last save start switched on.
    const seen = Array.isArray(set.seen) ? set.seen : ['toeic', 'data', 'interview', 'daily'];
    if (Array.isArray(set.topics)) s.set.topics = s.set.topics.filter((t) => set.topics.includes(t) || !seen.includes(t));
    if (typeof set.voice === 'string') s.set.voice = set.voice;
    if (typeof set.auto === 'boolean') s.set.auto = set.auto;
    return s;
  }
  function load() {
    try {
      return clean(JSON.parse(localStorage.getItem(KEY))) || blank();
    } catch {
      return blank();
    }
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch {
      toast('Trình duyệt không cho lưu, tiến độ sẽ mất khi đóng trang.');
    }
  }
  let S = load();

  const allWords = () => [...S.own, ...WORDS];
  const byId = () => new Map(allWords().map((w) => [w.id, w]));
  const topicName = (id) => (id === 'own' ? 'Từ của tôi' : TOPICS.find((t) => t.id === id).name);
  function dueWords() {
    const m = byId();
    return dueIds(S.cards, dayKey()).filter((id) => m.has(id)).map((id) => m.get(id));
  }

  // --- Today's plan ----------------------------------------------------------
  const lessonOf = (key) => {
    const [k, id] = [key[0], key.slice(2)];
    return { k, ...{ g: GRAMMAR, r: READING, i: INTERVIEW }[k].find((x) => x.id === id) };
  };
  const strict = () => S.set.strict && !(S.set.off && dayKey() >= S.set.off);
  function toTest() {
    const m = byId();
    return untested(S.cards, strict() ? S.set.since : dayKey()).filter((id) => m.has(id)).map((id) => m.get(id));
  }
  // target: words to know today; p: known; wait: learned but not tested; left: not learned yet
  function quota() {
    const owed = strict() ? debt(S.log, S.set.mark, dayKey(), S.set.goal, S.set.owed) : 0;
    const p = S.log[dayKey()]?.p || 0;
    const wait = toTest().length;
    const target = S.set.goal + owed;
    return { owed, p, wait, target, left: Math.max(0, target - p - wait) };
  }
  function freshWords(n, skip = new Set()) {
    const pool = allWords().filter((w) => !skip.has(w.id));
    const out = pickNew(pool, S.cards, S.set.topics, n);
    // In strict mode switching topics off is no way around the goal.
    if (strict() && out.length < n) out.push(...pickNew(pool.filter((w) => w.topic !== 'own'), S.cards, TOPICS.map((t) => t.id).filter((t) => !S.set.topics.includes(t)), n - out.length));
    return out;
  }
  function plan() {
    const L = S.log[dayKey()] || {};
    const due = dueWords().length;
    const q = quota();
    const fresh = q.left ? freshWords(q.left).length : 0;
    const lesson = lessonOf(pickLesson(GRAMMAR, READING, S.done));
    const known = q.p + q.wait;
    const words = [
      { id: 'review', name: 'Ôn từ cũ', done: !due, min: Math.ceil(due / 6), note: due ? `${due} từ đến hạn` : L.r ? `Đã ôn ${L.r} từ` : 'Chưa có từ nào đến hạn' },
      { id: 'new', name: 'Từ mới', done: !fresh, min: Math.ceil(fresh / 2), n: fresh, note: fresh ? (known ? `Đã học ${known}, còn ${fresh} từ` : `${fresh} từ, mỗi lượt ${Math.min(fresh, LOT)} từ`) : known ? `Đã học ${known} từ` : 'Bạn đã học hết từ trong kho' },
    ];
    const test = { id: 'test', name: 'Kiểm tra thuộc từ', done: !fresh && !q.wait, min: Math.ceil((q.wait + fresh) / 7), n: q.wait, note: q.wait || fresh ? `Thuộc ${q.p} trên ${q.p + q.wait + fresh} từ` : q.p ? `Đã thuộc cả ${q.p} từ` : 'Hôm nay không có từ mới' };
    const rest = [
      { id: 'lesson', name: L.ld ? 'Bài học' : lesson.k === 'g' ? 'Ngữ pháp' : 'Đọc hiểu', done: !!L.ld, min: 4, note: L.ld ? 'Đã xong bài hôm nay' : lesson.title },
      { id: 'listen', name: 'Nghe chép', done: !!L.listen, min: 4, note: L.listen ? 'Đã xong 5 câu' : '5 câu, lấy từ những từ bạn đang học' },
      { id: 'speak', name: 'Luyện nói', done: !!L.speak, min: 4, note: L.speak ? 'Đã xong phần nói' : '3 câu đọc theo, 1 câu hỏi phỏng vấn' },
    ];
    return strict() ? [...words, test, ...rest] : [...words, ...rest, test];
  }
  // Strict mode keeps everything else shut until the words are known.
  const locked = (p = plan()) => strict() && !S.log[dayKey()]?.core && p.some((x) => CORE.includes(x.id) && !x.done);
  const LOT = 10; // new words per sitting
  const CORE = ['review', 'new', 'test']; // what a day needs to get its stamp
  let stamped = false; // play the stamp animation once, on the next visit to Today
  function record(fn) {
    const L = (S.log[dayKey()] ||= {});
    fn(L);
    if (!L.core) {
      if (plan().every((p) => p.done || !CORE.includes(p.id)) && (L.n || L.r || L.ld || L.listen || L.speak)) {
        L.core = true;
        stamped = true;
      }
    }
    save();
  }
  const bump = (L, k) => (L[k] = (L[k] || 0) + 1);

  // --- Speech ------------------------------------------------------------------
  const synth = window.speechSynthesis;
  let current; // Chrome drops the sound if the utterance is garbage collected
  const voices = () => (synth ? synth.getVoices().filter((v) => /^en/i.test(v.lang)) : []);
  function voice() {
    const list = voices();
    const best = (v) => (/natural/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (/^en[-_]US/i.test(v.lang) ? 3 : 0);
    return list.find((v) => v.voiceURI === S.set.voice) || list.sort((a, b) => best(b) - best(a))[0];
  }
  function say(text, slow) {
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = voice();
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'en-US';
    u.rate = S.set.rate * (slow ? 0.65 : 1);
    current = u;
    synth.speak(u);
  }
  const auto = (text) => S.set.auto && say(text);
  const speaker = (text, label = 'Nghe') => `<button type="button" class="spk" data-say="${esc(text)}" aria-label="${esc(label)}: ${esc(text)}">${icon('sound')}</button>`;
  // Browsers load voices late, so only warn once they have had time to arrive.
  let waiting = true;
  const mute = () => !waiting && !voices().length;
  const voiceNote = () =>
    `<p class="warn small" data-novoice${mute() ? '' : ' hidden'}>Máy chưa có giọng đọc tiếng Anh. Mở trang bằng Microsoft Edge hoặc Chrome, hoặc vào Windows Settings, Time &amp; language, Speech để thêm giọng tiếng Anh.</p>`;
  const checkVoices = () => $$('[data-novoice]').forEach((p) => (p.hidden = !mute()));
  setTimeout(() => {
    waiting = false;
    checkVoices();
  }, 3000);

  let toastTimer;
  function toast(html, ms = 4000) {
    const t = $('#toast');
    t.innerHTML = html;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), ms);
  }

  // --- Shared pieces of a study screen -------------------------------------------
  let keys = null; // number-key handler of the current screen
  let cleanup = null; // stops the microphone when leaving

  function frame({ at, of, body, foot = '', back = '#today', wide }) {
    keys = null;
    app.innerHTML = `<div class="study${wide ? ' wide' : ''}">
      <div class="bar"><a href="${back}" aria-label="Thoát">${icon('close')}</a>
        <div class="track"><i style="width:${Math.round((at / of) * 100)}%"></i></div><span>${Math.min(at + 1, of)}/${of}</span></div>
      <div class="desk">${body}</div><div class="foot">${foot}</div></div>`;
    scrollTo(0, 0);
  }
  function next(label, fn) {
    const f = $('.foot');
    f.innerHTML = `<button class="btn" id="next">${label}</button>`;
    $('#next').onclick = fn;
    $('#next').focus({ preventScroll: true });
    f.scrollIntoView({ block: 'nearest' });
  }
  const verdict = (ok, html) => `<strong class="${ok ? 'good' : 'bad'}">${ok ? 'Đúng rồi.' : 'Chưa đúng.'}</strong> ${html}`;

  // First option is the right one; shuffled here. Calls back once with true or false.
  function choices(list, cb) {
    const opts = shuffle(list.map((t, i) => ({ t, ok: i === 0 })));
    const box = $('.opts');
    box.innerHTML = opts.map((o, i) => `<button class="opt" type="button"><b>${i + 1}</b><span>${esc(o.t)}</span></button>`).join('');
    const btns = $$('.opt', box);
    const answer = (i) => {
      keys = null;
      btns.forEach((b, j) => {
        b.disabled = true;
        if (opts[j].ok) b.classList.add('right');
        else if (i === j) b.classList.add('wrong');
        if (opts[j].ok || i === j) b.insertAdjacentHTML('beforeend', icon(opts[j].ok ? 'check' : 'close'));
      });
      cb(opts[i].ok);
    };
    btns.forEach((b, i) => (b.onclick = () => answer(i)));
    keys = (k) => btns[k - 1] && answer(k - 1);
  }

  function finish(title, text, back = '#today') {
    keys = null;
    const todo = plan().find((p) => !p.done);
    app.innerHTML = `<div class="study"><div class="end"><h1>${title}</h1><p class="ask" style="font-weight:400">${text}</p>
      <div class="foot">${todo ? `<a class="btn" id="go" href="#do/${todo.id}">Tiếp: ${todo.name}</a>` : ''}
      <a class="btn ${todo ? 'line' : ''}" href="${back}">${back === '#today' ? 'Về trang hôm nay' : 'Về danh sách bài'}</a></div></div></div>`;
    $('.end .btn').focus({ preventScroll: true });
    // Same hash (another round of the same step) fires no hashchange, so render by hand.
    const go = $('#go');
    if (go) go.onclick = () => go.getAttribute('href') === location.hash && setTimeout(render);
  }

  const marked = (w) => esc(w.ex).replace(/\*([^*]+)\*/, '<mark>$1</mark>');
  const gapped = (w, fill = '') => esc(w.ex).replace(/\*([^*]+)\*/, `<span class="gap">${fill || '&nbsp;'}</span>`);
  const example = (w) => (w.ex ? `<p class="ex">${marked(w)}<span class="vi">${esc(w.exVi)}</span></p>` : '');
  const POS = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ', prep: 'giới từ', conj: 'liên từ', phr: 'cụm từ' };
  const wordHead = (w) => `<div class="head"><div><p class="word" lang="en">${esc(w.w)}</p><p><span class="ipa">${esc(w.ipa)}</span> <span class="mute">${esc(POS[w.pos] || w.pos)}</span></p></div>${speaker(w.w)}</div>`;

  // An input with the word faint inside it. What is typed covers the faint letters one by one.
  const traceBox = (faint) => `<div class="trace"><span class="faint" lang="en" aria-hidden="true"><i></i><span>${esc(faint)}</span></span><input class="field" id="typed" lang="en" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false"></div>`;
  function trace(box, answer, faint) {
    const [typed, rest] = box.previousElementSibling.children;
    box.oninput = () => {
      if (/^\s/.test(box.value)) box.value = box.value.trimStart();
      typed.textContent = box.value;
      rest.textContent = faint.slice(box.value.length);
      box.classList.toggle('off', !follows(box.value, answer));
    };
  }

  // Type the missing word. cb(ok, typed). half: show every second letter faintly.
  function typeWord(w, at, of, cb, { foot = '', hint = true, half = false } = {}) {
    let slipped = false;
    const faint = half ? halfOf(answerIn(w)) : '';
    if (half) hint = false;
    frame({
      at, of, foot,
      body: `<p class="mean">${esc(w.vi)}</p>${w.ex ? `<p class="ask" lang="en">${gapped(w)}</p>` : ''}
        <form><label class="small mute" for="typed">${half ? 'Chữ mờ chỉ còn một nửa, bạn tự điền phần thiếu' : 'Tự nhớ và gõ từ còn thiếu'}</label>
        ${half ? traceBox(faint) : '<input class="field" id="typed" lang="en" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">'}</form>
        <div class="inline"><button class="btn" id="ok">Kiểm tra</button>${hint ? '<button class="btn line" id="hint" type="button">Gợi ý chữ đầu</button>' : ''}</div>
        <div class="say" aria-live="polite"></div>`,
    });
    const box = $('#typed');
    if (half) trace(box, answerIn(w), faint);
    box.focus({ preventScroll: true });
    if (hint) $('#hint').onclick = () => {
      const a = answerIn(w);
      box.placeholder = `${a[0]}${' _'.repeat(a.length - 1)}`;
      box.focus();
    };
    const go = (e) => {
      e.preventDefault();
      if (!box.value.trim()) return box.focus();
      if (isSynonym(box.value, w, allWords())) {
        $('.say').innerHTML = `<b lang="en">${esc(box.value.trim())}</b> cũng đúng nghĩa, nhưng câu này cần một từ khác, bắt đầu bằng <b lang="en">${esc(answerIn(w)[0])}</b> và có ${answerIn(w).replace(/[^\p{L}]/gu, '').length} chữ cái.`;
        return box.select();
      }
      if (!slipped && nearMiss(box.value, w)) {
        slipped = true;
        $('.say').innerHTML = 'Gần đúng rồi, sai chính tả một chút. Gõ lại một lần nữa.';
        return box.select();
      }
      box.disabled = true;
      $('#ok').parentElement.remove();
      const ok = isAnswer(box.value, w);
      if (w.ex) $('.ask').innerHTML = gapped(w, esc(answerIn(w)));
      $('.say').innerHTML = verdict(ok, ok ? `<b lang="en">${esc(answerIn(w))}</b> <span class="ipa">${esc(w.ipa)}</span>` : `Đáp án là <b lang="en">${esc(answerIn(w))}</b> <span class="ipa">${esc(w.ipa)}</span>.`) + (w.exVi ? `<br><span class="mute">${esc(w.exVi)}</span>` : '');
      auto(w.ex ? plain(w.ex) : w.w);
      cb(ok, box.value);
    };
    $('form').onsubmit = go;
    $('#ok').onclick = go;
  }

  // --- Step 1: review -----------------------------------------------------------
  const ROUND = 30;
  const days = (n) => (n < 30 ? `${n} ngày` : n < 365 ? `${Math.round(n / 30)} tháng` : '1 năm');
  function review() {
    const first = dueWords().slice(0, ROUND);
    if (!first.length) return finish('Chưa có gì để ôn', 'Từ bạn học hôm nay sẽ đến hạn ôn từ ngày mai.');
    let queue = first.map((w) => ({ w }));
    let i = 0;
    let undo = null;
    let good = 0;

    const mark = (g) => {
      const { w, again } = queue[i];
      undo = { i, good, queue: queue.slice(), card: S.cards[w.id], log: { ...(S.log[dayKey()] || {}) } };
      if (g === 'again') queue.push({ w, again: true });
      if (!again) {
        if (g !== 'again') good++;
        S.cards[w.id] = grade(S.cards[w.id], g, dayKey());
        record((L) => {
          bump(L, 'r');
          bump(L, g === 'again' ? 'bad' : 'ok');
        });
      }
      i++;
      show();
    };
    const undoBtn = () => (undo ? '<button class="text" id="undo">Hoàn tác từ trước</button>' : '');
    const bindUndo = () => {
      const b = $('#undo');
      if (b)
        b.onclick = () => {
          S.cards[queue[undo.i].w.id] = undo.card;
          S.log[dayKey()] = undo.log;
          ({ i, good, queue } = undo);
          undo = null;
          save();
          show();
        };
    };
    const grades = (list) => {
      const { w, again } = queue[i];
      const names = { again: 'Quên', hard: 'Khó', good: 'Nhớ', easy: 'Dễ' };
      const when = (g) => (again ? (g === 'again' ? 'hỏi lại' : 'mai ôn') : g === 'again' ? 'hỏi lại' : days(grade(S.cards[w.id], g, dayKey()).i));
      $('.foot').innerHTML = `<div class="grades${list.length === 3 ? ' three' : ''}">${list.map((g) => `<button data-g="${g}">${names[g]}<small>${when(g)}</small></button>`).join('')}</div>`;
      $$('.grades button').forEach((b) => (b.onclick = () => mark(b.dataset.g)));
      keys = (k) => list[k - 1] && mark(list[k - 1]);
      $('[data-g=good]').focus({ preventScroll: true });
      $('.foot').scrollIntoView({ block: 'nearest' });
    };

    function show() {
      if (i >= queue.length) {
        const more = dueWords().length;
        return finish('Ôn xong rồi', `Nhớ ${good} trên ${first.length} từ.${more ? ` Còn ${more} từ đến hạn cho lượt sau.` : ''}`);
      }
      const { w, again } = queue[i];
      const card = S.cards[w.id];
      // Young words: recognise. Older words: produce the word from its meaning.
      if (!again && card.r > 0 && card.i >= 3) {
        typeWord(w, i, queue.length, (ok) => {
          if (ok) return grades(['hard', 'good', 'easy']);
          next('Tiếp tục', () => mark('again'));
        }, { foot: undoBtn() });
        return bindUndo();
      }
      frame({ at: i, of: queue.length, body: `${wordHead(w)}<div id="back"></div>`, foot: `${undoBtn()}<button class="btn" id="flip">Xem nghĩa</button>` });
      bindUndo();
      auto(w.w);
      $('#flip').focus({ preventScroll: true });
      $('#flip').onclick = () => {
        $('#back').outerHTML = `<p class="mean">${esc(w.vi)}</p>${example(w)}`;
        grades(['again', 'hard', 'good', 'easy']);
      };
    }
    show();
  }

  // --- Step 2: new words ----------------------------------------------------------
  function learn() {
    const goal = quota().left;
    const list = freshWords(Math.min(goal, LOT));
    if (!list.length) return goal ? finish('Hết từ mới', 'Bật thêm chủ đề trong Cài đặt, hoặc thêm từ của riêng bạn ở mục Từ vựng.') : finish('Đủ từ mới cho hôm nay', 'Mai học tiếp. Nếu muốn học nhiều hơn mỗi ngày, đổi số từ trong Cài đặt.');

    const used = new Set(list.map((w) => w.id));
    let steps = [];
    let i = 0;
    let learned = 0;
    for (let g = 0; g < list.length; g += 5) {
      const group = list.slice(g, g + 5);
      steps.push(...group.map((w) => ({ k: 'copy', w })), ...shuffle(group).map((w) => ({ k: 'half', w })), ...shuffle(group).map((w) => ({ k: 'type', w })));
    }
    const answered = (ok) => {
      const s = steps[i];
      if (!ok) steps.push({ ...s });
      // A word counts once its last exercise is passed, so leaving halfway loses nothing learned.
      else if (!steps.slice(i + 1).some((x) => x.w === s.w)) {
        S.cards[s.w.id] = newCard(dayKey());
        learned++;
        record((d) => bump(d, 'n'));
      }
      next('Tiếp tục', () => {
        i++;
        show();
      });
    };

    function show() {
      if (i >= steps.length) {
        const q = quota();
        const got = q.p + q.wait;
        const more = !plan().find((p) => p.id === 'new').done;
        return finish(learned ? `Thêm ${learned} từ mới` : 'Xong lượt này', more ? `Hôm nay đã học ${got} trên ${q.target} từ. Nghỉ mắt một chút rồi học lượt tiếp, hoặc để dành lúc khác trong ngày.` : `Đã học đủ ${got} từ. ${strict() ? 'Giờ làm bài kiểm tra: gõ đúng hết mới tính là thuộc.' : 'Làm phần khác trước, rồi quay lại bài kiểm tra để chắc là đã thuộc.'}`);
      }
      const { k, w } = steps[i];
      const at = { at: i, of: steps.length };
      if (k === 'copy') {
        frame({ ...at, body: `<p class="mute small">Từ mới, ${esc(topicName(w.topic))}</p>
          <div class="head"><div><p class="mean">${esc(w.vi)}</p><p><span class="ipa">${esc(w.ipa)}</span> <span class="mute">${esc(POS[w.pos] || w.pos)}</span></p></div>${speaker(w.w)}</div>
          <form><label class="small mute" for="typed">Viết theo chữ mờ</label>${traceBox(w.w)}</form>
          <div class="say" aria-live="polite"></div>
          ${example(w)}${w.ex ? `<div class="inline"><button class="btn line" data-say="${esc(plain(w.ex))}">${icon('sound')} Nghe cả câu</button></div>` : ''}${voiceNote()}`,
          foot: '<button class="btn line" id="known">Tôi biết từ này rồi</button><button class="btn" id="next">Tiếp tục</button>' });
        auto(w.w);
        const box = $('#typed');
        trace(box, w.w, w.w);
        box.addEventListener('input', () => ($('.say').textContent = ''));
        box.focus({ preventScroll: true });
        $('form').onsubmit = $('#next').onclick = (e) => {
          e.preventDefault();
          if (!isAnswer(box.value, { w: w.w })) {
            $('.say').textContent = box.value ? 'Chưa khớp với chữ mờ. Sửa lại rồi bấm Tiếp tục.' : 'Gõ theo chữ mờ trước đã.';
            return box.focus();
          }
          i++;
          show();
        };
        $('#known').onclick = () => {
          S.cards[w.id] = knownCard(dayKey());
          steps = steps.filter((s, j) => j < i || s.w !== w);
          const [sub] = freshWords(1, used);
          if (sub) {
            used.add(sub.id);
            steps.splice(i, 0, { k: 'copy', w: sub });
            steps.push({ k: 'half', w: sub }, { k: 'type', w: sub });
          }
          record(() => {});
          show();
        };
      } else typeWord(w, at.at, at.of, answered, { half: k === 'half' });
    }
    show();
  }

  // --- The test: type every new word from its meaning, until each one is known -------
  function test() {
    const list = shuffle(toTest());
    const wordsLeft = () => plan().find((p) => p.id === 'new');
    if (!list.length) return wordsLeft().done ? finish('Không còn từ nào để kiểm tra', 'Mọi từ mới hôm nay bạn đều đã thuộc.') : finish('Chưa có từ để kiểm tra', 'Học vài từ mới trước, rồi quay lại đây.');
    const queue = list.map((w) => ({ w }));
    const passed = [];
    const missed = new Set();
    let i = 0;
    // Ask again after at least three other words, so the answer just shown is not simply copied.
    const again = (w) => {
      const gap = 3 - (queue.length - 1 - i);
      const fill = gap > 0 ? shuffle(passed.filter((x) => x !== w)).slice(0, gap) : [];
      queue.push(...fill.map((x) => ({ w: x, extra: true })), { w });
    };
    const show = () => {
      if (i >= queue.length) {
        const more = wordsLeft();
        return finish(`Đã thuộc ${list.length} từ`, `${missed.size ? `Đúng ngay lần đầu ${list.length - missed.size} từ. Hay nhầm: <b lang="en">${[...missed].slice(0, 12).map((w) => esc(w.w)).join(', ')}</b>.` : 'Đúng hết ngay lần đầu.'}${more.done ? '' : ` Hôm nay còn ${more.n} từ chưa học.`}`);
      }
      const { w, extra } = queue[i];
      typeWord(w, passed.length, list.length, (ok) => {
        const c = S.cards[w.id];
        if (!extra) {
          // c.m survives a reload: a missed word needs two right answers wherever you pick up again.
          if (!ok) {
            c.m = 2;
            missed.add(w);
            again(w);
          } else if (c.m > 1) {
            delete c.m;
            again(w);
          } else {
            c.p = 1;
            passed.push(w);
          }
          if (c.p) record((L) => bump(L, 'p'));
          else {
            save();
            $('.say').insertAdjacentHTML('beforeend', `<br>${ok ? 'Từ này vừa sai, nên cần gõ đúng thêm một lần nữa.' : 'Từ này phải gõ đúng hai lần nữa mới được tính.'}`);
          }
        }
        next('Tiếp tục', () => {
          i++;
          show();
        });
      }, { hint: false });
    };
    show();
  }

  // --- Step 3: grammar and reading ----------------------------------------------------
  function completed(key, s, of) {
    S.done[key] = { at: dayKey(), s, of };
    record((L) => {
      if (key[0] !== 'i') L.ld = 1;
    });
  }
  function grammar(id, back) {
    const g = GRAMMAR.find((x) => x.id === id);
    if (!g) return (location.hash = '#lessons');
    const of = g.questions.length + 1;
    let i = 0;
    let right = 0;
    frame({ at: 0, of, back, body: `<h1>${esc(g.title)}</h1><ul class="points">${g.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      <div class="pairs">${g.examples.map(([en, vi]) => `<div class="pair">${speaker(en)}<div><p lang="en">${esc(en)}</p><p>${esc(vi)}</p></div></div>`).join('')}</div>` });
    const ask = () => {
      if (i >= g.questions.length) {
        completed(`g:${id}`, right, g.questions.length);
        return finish(`Đúng ${right} trên ${g.questions.length} câu`, right === g.questions.length ? `Bạn nắm chắc phần "${esc(g.title)}".` : 'Bài này nằm trong mục Bài học, bạn có thể làm lại bất cứ lúc nào.', back);
      }
      const q = g.questions[i];
      const text = (fill) => esc(q.q).replace('___', `<span class="gap">${fill}</span>`);
      frame({ at: i + 1, of, back, body: `<p class="ask">${text('&nbsp;')}</p><div class="opts"></div><div class="say" aria-live="polite"></div>` });
      choices(q.o, (ok) => {
        if (ok) right++;
        if (q.o[0][0] !== '(') $('.ask').innerHTML = text(esc(q.o[0]));
        $('.say').innerHTML = verdict(ok, esc(q.why));
        i++;
        next(i < g.questions.length ? 'Câu tiếp theo' : 'Xem kết quả', ask);
      });
    };
    next(`Làm ${g.questions.length} câu`, ask);
  }

  // Bank words inside a passage become look-up buttons ("orders" finds "order").
  function lookups(text) {
    const m = new Map(allWords().map((w) => [w.w.toLowerCase(), w]));
    return text.split(/([A-Za-z]+(?:-[A-Za-z]+)*)/).map((t) => {
      const k = t.toLowerCase();
      const w = m.get(k) || [/s$/, /es$/, /d$/, /ed$/, /ing$/].map((r) => r.test(k) && (m.get(k.replace(r, '')) || (r.source === 'ing$' && m.get(k.replace(r, 'e'))))).find(Boolean);
      return w ? `<button type="button" class="look" data-look="${esc(w.id)}">${esc(t)}</button>` : esc(t);
    }).join('');
  }
  function reading(id, back) {
    const r = READING.find((x) => x.id === id);
    if (!r) return (location.hash = '#lessons');
    const qs = r.questions.map((q) => ({ ...q, opts: shuffle(q.o) }));
    frame({ at: 0, of: 1, back, wide: true, body: `<div class="read"><article><p class="mute small" style="font-size:15px">${esc(r.kind)}. Chạm vào từ gạch chấm để xem nghĩa.</p><div class="head"><h1 lang="en" style="font-size:clamp(26px,3.4vw,36px)">${esc(r.title)}</h1>${speaker(r.text.join(' '), 'Nghe cả bài')}</div>
      ${r.text.map((p) => `<p lang="en">${lookups(p)}</p>`).join('')}<details><summary>Xem ý chính bằng tiếng Việt</summary><p style="font-size:16px">${esc(r.vi)}</p></details></article>
      <form>${qs.map((q, i) => `<fieldset data-q="${i}"><legend lang="en">${esc(q.q)}</legend>${q.opts.map((o, j) => `<label class="pick" lang="en"><input type="radio" name="q${i}" id="q${i}-${j}" value="${j}" required> <span>${esc(o)}</span></label>`).join('')}<div class="say" aria-live="polite"></div></fieldset>`).join('')}<button class="btn" id="mark">Chấm bài</button></form></div>` });
    $('form').onsubmit = (e) => {
      e.preventDefault();
      let right = 0;
      qs.forEach((q, i) => {
        const set = $(`[data-q="${i}"]`);
        const inputs = $$('input', set);
        const picked = q.opts[inputs.findIndex((x) => x.checked)];
        const ok = picked === q.o[0];
        if (ok) right++;
        inputs.forEach((x, j) => {
          x.disabled = true;
          if (q.opts[j] === q.o[0]) x.parentElement.classList.add('right');
          else if (x.checked) x.parentElement.classList.add('wrong');
        });
        $('.say', set).innerHTML = verdict(ok, esc(q.why));
      });
      completed(`r:${id}`, right, qs.length);
      $('.track i').style.width = '100%';
      $('#mark').remove();
      next('Tiếp tục', () => finish(`Đúng ${right} trên ${qs.length} câu`, 'Bài này nằm trong mục Bài học. Mở lại để nghe cả bài và nhìn theo chữ, tai bạn sẽ quen dần.', back));
    };
  }

  // --- Step 4: dictation ----------------------------------------------------------------
  function listenStep() {
    const list = pickSentences(allWords(), S.cards, S.set.topics, 5, `${dayKey()} listen`);
    if (!list.length) return noTopics();
    let i = 0;
    const scores = [];
    const show = () => {
      if (i >= list.length) {
        record((L) => (L.listen = 1));
        const avg = Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100);
        return finish(`Nghe đúng ${avg}% số từ`, avg >= 80 ? 'Tốt lắm. Khi thấy dễ, hãy tăng tốc độ đọc trong Cài đặt.' : 'Bình thường thôi. Nghe chậm trước, rồi nghe lại ở tốc độ thường.');
      }
      const text = plain(list[i].ex);
      frame({ at: i, of: list.length, body: `<h1 style="font-size:30px">Nghe và gõ lại cả câu</h1>${voiceNote()}
        <div class="big-play"><button class="btn line" data-say="${esc(text)}">${icon('sound')} Nghe</button><button class="btn line" data-say="${esc(text)}" data-slow="1">${icon('sound')} Nghe chậm</button></div>
        <form><label class="small mute" for="heard">Câu bạn nghe được</label><textarea class="field" id="heard" rows="2" lang="en" autocomplete="off" autocapitalize="none" spellcheck="false"></textarea></form>
        <div class="say" aria-live="polite"></div>`, foot: '<button class="btn" id="ok">Kiểm tra</button>' });
      const box = $('#heard');
      box.focus({ preventScroll: true });
      say(text);
      const check = () => {
        const d = diff(text, box.value);
        scores.push(d.score);
        box.disabled = true;
        $('.say').innerHTML = `<p class="diff" lang="en">${d.parts.map((p) => `<span class="${p.t}">${esc(p.w)}</span>`).join(' ')}</p>
          <p><strong lang="en">${esc(text)}</strong><br><span class="mute">${esc(list[i].exVi)}</span></p>
          ${d.score === 1 ? '<p><strong class="good">Đúng hết.</strong></p>' : '<p class="small mute">Gạch chân: từ bị thiếu hoặc sai. Gạch ngang: từ gõ thừa.</p>'}`;
        i++;
        next('Tiếp tục', show);
      };
      $('#ok').onclick = check;
      box.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.isComposing) {
          e.preventDefault();
          check();
        }
      };
    };
    show();
  }
  const noTopics = () => finish('Chưa chọn chủ đề nào', 'Vào Cài đặt và bật ít nhất một chủ đề từ vựng.');

  // --- Step 5: speaking -------------------------------------------------------------------
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const MIC = {
    'not-allowed': 'Trình duyệt chưa được phép dùng micro. Bấm biểu tượng ổ khóa cạnh địa chỉ trang để cho phép.',
    'no-speech': 'Không nghe thấy gì. Kiểm tra micro rồi thử lại.',
    'audio-capture': 'Không tìm thấy micro.',
    network: 'Không kết nối được dịch vụ nhận giọng nói của trình duyệt. Hãy mở trang bằng Chrome hoặc Edge khi có mạng.',
  };
  function speakStep() {
    const list = pickSentences(allWords(), S.cards, S.set.topics, 3, `${dayKey()} speak`);
    if (!list.length) return noTopics();
    const of = list.length + 1;
    let i = 0;
    const show = () => {
      if (i >= list.length) {
        const item = INTERVIEW.slice().sort((a, b) => ((S.done[`i:${a.id}`]?.at || '') < (S.done[`i:${b.id}`]?.at || '') ? -1 : (S.done[`i:${a.id}`]?.at || '') > (S.done[`i:${b.id}`]?.at || '') ? 1 : 0))[0];
        return interview(item, { at: i, of, back: '#today' }, () => {
          record((L) => (L.speak = 1));
          finish('Xong phần nói', 'Nói mỗi ngày một chút, kể cả khi chưa trôi chảy.');
        });
      }
      const w = list[i];
      const text = plain(w.ex);
      const go = () => {
        i++;
        show();
      };
      frame({ at: i, of, body: `<p class="mute">Nghe câu mẫu, rồi đọc to theo.</p><p class="ask" style="font-size:28px" lang="en">${esc(text)}</p><p class="mute">${esc(w.exVi)}</p>${voiceNote()}
        <div class="big-play"><button class="btn line" data-say="${esc(text)}">${icon('sound')} Nghe</button><button class="btn line" data-say="${esc(text)}" data-slow="1">${icon('sound')} Nghe chậm</button></div>
        <div class="say" aria-live="polite"></div>`,
        foot: Recognition ? `<button class="btn line" id="skip">Tôi đã đọc xong</button><button class="btn" id="mic">${icon('mic')} Bấm để nói</button>` : '<button class="btn" id="skip">Tôi đã đọc xong</button>' });
      auto(text);
      $('#skip').onclick = go;
      if (!Recognition) return ($('.say').textContent = 'Trình duyệt này không nhận giọng nói. Bạn đọc theo rồi tự đánh giá, hoặc mở trang bằng Chrome hay Edge để được chấm.');
      $('#mic').onclick = () => {
        synth?.cancel();
        const rec = new Recognition();
        let heard = '';
        let failed = '';
        let live = true;
        rec.lang = 'en-US';
        rec.interimResults = true;
        cleanup = () => {
          live = false;
          rec.abort();
        };
        rec.onresult = (e) => {
          heard = [...e.results].map((r) => r[0].transcript).join(' ');
          if (live) $('.say').innerHTML = `<span class="live">Đang nghe…</span> <span lang="en">${esc(heard)}</span>`;
        };
        rec.onerror = (e) => (failed = e.error);
        rec.onend = () => {
          if (!live) return;
          cleanup = null;
          const mic = $('#mic');
          mic.disabled = false;
          mic.innerHTML = `${icon('mic')} Nói lại`;
          if (!heard) return ($('.say').textContent = MIC[failed] || 'Không nghe thấy gì. Thử lại nhé.');
          const d = diff(text, heard);
          $('.say').innerHTML = `<p class="diff" lang="en">${d.parts.filter((p) => p.t !== 'extra').map((p) => `<span class="${p.t}">${esc(p.w)}</span>`).join(' ')}</p>
            <p><strong class="${d.score >= 0.8 ? 'good' : 'bad'}">Máy nhận ra ${Math.round(d.score * 100)}% câu.</strong> ${d.score >= 0.8 ? 'Phát âm rõ.' : 'Nghe lại những từ gạch chân rồi thử lần nữa.'}</p><p class="small mute">Máy nghe thành: <span lang="en">${esc(heard)}</span></p>`;
          $('#skip').textContent = 'Tiếp tục';
        };
        $('#mic').disabled = true;
        $('.say').innerHTML = '<span class="live">Đang nghe…</span>';
        rec.start();
      };
    };
    show();
  }

  function interview(item, at, done) {
    frame({ ...at, body: `<p class="mute">Câu hỏi phỏng vấn. Trả lời bằng tiếng Anh, khoảng một phút.</p>
      <div class="head"><h1 lang="en" style="font-size:clamp(26px,5vw,36px)">${esc(item.q)}</h1>${speaker(item.q)}</div><p class="mute">${esc(item.vi)}</p>
      <p><b>Cách trả lời:</b> ${esc(item.tip)}</p>
      <div class="inline"><button class="btn line" id="rec">${icon('mic')} Ghi âm câu trả lời</button></div><div class="say" aria-live="polite"></div>
      <details><summary>Xem câu trả lời mẫu</summary><div class="pair" style="align-items:start">${speaker(item.a, 'Nghe câu mẫu')}<div><p lang="en" style="font-weight:400;line-height:1.6">${esc(item.a)}</p><p class="vi">Đây là mẫu để học cách diễn đạt. Khi phỏng vấn thật, hãy thay bằng chuyện của bạn.</p></div></div></details>`,
      foot: '<button class="btn" id="next">Tôi đã trả lời xong</button>' });
    auto(item.q);
    $('#next').onclick = () => {
      cleanup?.();
      cleanup = null;
      completed(`i:${item.id}`, 0, 0);
      done();
    };
    let mr = null;
    let url = '';
    $('#rec').onclick = async () => {
      const btn = $('#rec');
      const out = $('.say');
      if (mr) return mr.stop();
      let stream;
      btn.disabled = true;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) {
        out.textContent = e.name === 'NotFoundError' ? MIC['audio-capture'] : MIC['not-allowed'];
        btn.disabled = false;
        return;
      }
      const stop = () => stream.getTracks().forEach((t) => t.stop());
      if (!btn.isConnected) return stop();
      synth?.cancel();
      const chunks = [];
      mr = new MediaRecorder(stream);
      cleanup = () => {
        stop();
        URL.revokeObjectURL(url);
      };
      mr.ondataavailable = (e) => chunks.push(e.data);
      mr.onstop = () => {
        stop();
        if (btn.isConnected) {
          URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType }));
          out.innerHTML = `<audio controls src="${url}"></audio><p class="small mute">Nghe lại rồi so với câu mẫu. Bản ghi không được lưu.</p>`;
          btn.innerHTML = `${icon('mic')} Ghi lại`;
        }
        mr = null;
      };
      mr.start();
      btn.disabled = false;
      btn.innerHTML = `${icon('mic')} Dừng ghi`;
      out.innerHTML = '<span class="live">Đang ghi âm…</span>';
    };
  }

  // --- Pages -----------------------------------------------------------------------------------
  const DOW = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const dm = (key) => {
    const d = toDate(key);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  };

  // A past day that strict mode counted and that never got its stamp.
  const failed = (k) => S.set.strict && k >= S.set.since && k < dayKey() && !S.log[k]?.core;
  function tick() {
    const el = $('#clock');
    if (!el) return;
    const now = new Date();
    const left = 1440 - now.getHours() * 60 - now.getMinutes();
    el.textContent = `Còn ${left >= 60 ? `${Math.floor(left / 60)} giờ ` : ''}${left % 60} phút là hết ngày.`;
  }
  setInterval(tick, 20000);

  function today() {
    const t = dayKey();
    const d = toDate(t);
    const p = plan();
    const todo = p.filter((x) => !x.done);
    const min = todo.reduce((a, x) => a + x.min, 0);
    const [en, vi] = PROVERBS[d.getDate() - 1];
    const st = streak(S.log, t);
    const core = S.log[t]?.core;
    const monday = addDays(t, -((d.getDay() + 6) % 7));
    const tomorrow = Object.values(S.cards).filter((c) => c.d <= addDays(t, 1)).length;
    const q = quota();
    const shut = locked(p);
    const by = Object.fromEntries(p.map((x) => [x.id, x]));
    const toKnow = by.new.done && by.test.done ? 0 : q.wait + by.new.n;
    const title = !todo.length ? 'Xong hết cho hôm nay' : !shut ? `Còn ${todo.length} phần, khoảng ${min} phút` : toKnow ? `Còn ${toKnow} từ phải thuộc hôm nay` : 'Còn từ cũ phải ôn';
    const lead = !todo.length
      ? `Hẹn bạn ngày mai${tomorrow ? `, có ${tomorrow} từ cần ôn` : ''}.`
      : shut
        ? `${q.owed ? `Bạn đang nợ ${q.owed} từ của những ngày trước, nên hôm nay là ${q.target} từ. ` : ''}Các phần khác khóa đến khi bạn gõ đúng hết. <span id="clock"></span>`
        : core
          ? 'Ngày hôm nay đã được đóng dấu. Các phần còn lại giúp bạn nghe, đọc và nói tốt hơn.'
          : 'Ôn xong, học đủ từ mới và qua bài kiểm tra là hôm nay được đóng dấu.';
    const step = (x) => {
      const off = shut && !CORE.includes(x.id);
      const inner = `<span class="box">${x.done ? icon('check') : off ? icon('lock') : ''}</span><span><strong>${x.name}</strong><span class="note">${off && !x.done ? 'Mở khi thuộc đủ từ' : esc(x.note)}</span></span><span class="min">${x.done ? 'Xong' : off ? '' : `${x.min} phút`}</span>`;
      return `<li class="${x.done ? 'done' : ''}">${off ? `<div class="shut">${inner}</div>` : `<a href="#do/${x.id}">${inner}</a>`}</li>`;
    };
    app.innerHTML = `<div class="today">
      <div class="bloc"><div class="tin"></div><div class="stub"></div>
        <div class="sheet${d.getDay() === 0 ? ' sunday' : ''}"><p class="mon">Tháng ${d.getMonth() + 1}, ${d.getFullYear()}</p><p class="num">${d.getDate()}</p><p class="dow">${DOW[d.getDay()]}</p>
          <div class="saying"><div><p class="en" lang="en">${esc(en)}</p><p>${esc(vi)}</p></div>${speaker(en)}</div>
          ${core ? `<div class="stamp${stamped ? ' hit' : ''}" role="img" aria-label="Đã học hôm nay">ĐÃ<br>HỌC</div>` : ''}</div>
        <ul class="week" aria-label="Tuần này">${[0, 1, 2, 3, 4, 5, 6].map((n) => {
          const k = addDays(monday, n);
          const on = S.log[k]?.core;
          return `<li class="${on ? 'on' : failed(k) ? 'miss' : ''}${k === t ? ' now' : ''}">${SHORT[(n + 1) % 7]}<b>${toDate(k).getDate()}</b></li>`;
        }).join('')}</ul></div>
      <div class="plan"><h1>${title}</h1>
        <p class="lead">${st.now > 1 ? `Bạn đã học ${st.now} ngày liên tiếp. ` : ''}${lead}</p>
        <ol class="steps">${p.map(step).join('')}</ol>
        ${todo.length ? `<a class="btn" href="#do/${todo[0].id}">${S.log[t] ? 'Học tiếp' : 'Bắt đầu'}: ${todo[0].name}</a>` : '<a class="btn" href="#lessons">Làm thêm một bài</a>'}</div></div>`;
    stamped = false;
    tick();
  }

  const view = { q: '', topic: '', st: '', n: 60 };
  function words() {
    const names = { new: 'Chưa học', learning: 'Đang học', mature: 'Đã thuộc' };
    app.innerHTML = `<div class="page"><h1>Từ vựng</h1>
      <details id="add"><summary>Thêm từ của tôi</summary><form class="form">
        <label>Từ tiếng Anh<input class="field" name="w" id="f-w" lang="en" required maxlength="80" autocomplete="off" autocapitalize="none"></label>
        <label>Nghĩa tiếng Việt<input class="field" name="vi" id="f-vi" required maxlength="200" autocomplete="off"></label>
        <label class="full">Câu ví dụ có chứa từ đó (nên có, để luyện điền từ và nghe chép)<input class="field" name="ex" id="f-ex" lang="en" maxlength="300" autocomplete="off"></label>
        <label>Dịch câu ví dụ<input class="field" name="exVi" id="f-exvi" maxlength="300" autocomplete="off"></label>
        <label>Phiên âm<input class="field" name="ipa" id="f-ipa" maxlength="80" autocomplete="off"></label>
        <input type="hidden" name="id"><div class="full inline"><button class="btn">Lưu từ</button></div></form></details>
      <div class="tools"><input class="field" id="q" type="search" placeholder="Tìm từ hoặc nghĩa" aria-label="Tìm từ hoặc nghĩa" value="${esc(view.q)}">
        <select class="field" id="topic" aria-label="Chủ đề"><option value="">Mọi chủ đề</option>${[...TOPICS.map((t) => t.id), 'own'].map((t) => `<option value="${t}"${view.topic === t ? ' selected' : ''}>${topicName(t)}</option>`).join('')}</select>
        <select class="field" id="st" aria-label="Trạng thái"><option value="">Mọi trạng thái</option>${Object.entries(names).map(([k, v]) => `<option value="${k}"${view.st === k ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
      <div id="list"></div></div>`;

    const bare = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
    const draw = () => {
      const q = bare(view.q.trim());
      const hits = allWords().filter((w) => (!view.topic || w.topic === view.topic) && (!view.st || status(S.cards[w.id]) === view.st) && (!q || bare(w.w).includes(q) || bare(w.vi).includes(q)));
      $('#list').innerHTML = `<p class="mute small" style="margin-bottom:10px">${hits.length} từ</p>${hits.length ? `<div class="rows">${hits.slice(0, view.n).map((w) => {
        const c = S.cards[w.id];
        const s = status(c);
        return `<div class="row">${speaker(w.w)}<details><summary><span lang="en"><b>${esc(w.w)}</b><span class="ipa">${esc(w.ipa)}</span></span><span>${esc(w.vi)}</span><span class="state ${s}">${names[s]}</span></summary>
          <div class="more">${example(w)}<p class="small mute">${esc(topicName(w.topic))}${c ? `. Ôn lần tới: ${c.d <= dayKey() ? 'hôm nay' : dm(c.d)}${c.l ? `. Đã quên ${c.l} lần` : ''}` : ''}</p>
          <div>${c ? `<button class="text" data-act="reset" data-id="${esc(w.id)}">Học lại từ đầu</button>` : ''}${w.topic === 'own' ? `<button class="text" data-act="edit" data-id="${esc(w.id)}">Sửa</button><button class="text" data-act="del" data-id="${esc(w.id)}">Xóa</button>` : ''}</div></div></details></div>`;
      }).join('')}</div>${hits.length > view.n ? '<button class="btn line" id="more" style="margin-top:16px">Xem thêm</button>' : ''}` : view.topic === 'own' && !q ? '<p>Bạn chưa thêm từ nào. Gặp từ lạ khi đọc tài liệu thì thêm vào đây, web sẽ đưa từ đó vào phần từ mới trước tiên.</p>' : '<p>Không có từ nào khớp. Thử bỏ bớt bộ lọc.</p>'}`;
      const more = $('#more');
      if (more) more.onclick = () => ((view.n += 60), draw());
    };
    const set = (k) => (e) => {
      view[k] = e.target.value;
      view.n = 60;
      draw();
    };
    $('#q').oninput = set('q');
    $('#topic').onchange = set('topic');
    $('#st').onchange = set('st');
    const form = $('form');
    form.onsubmit = (e) => {
      e.preventDefault();
      const f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim().replace(/[*]/g, '')]));
      if (!f.w || !f.vi) return;
      // Star the word inside the example so fill-in reviews know what to hide.
      const at = f.ex.toLowerCase().indexOf(f.w.toLowerCase());
      if (f.ex && at < 0) return toast('Câu ví dụ chưa chứa từ này. Sửa câu hoặc để trống.');
      if (f.ex) f.ex = `${f.ex.slice(0, at)}*${f.ex.slice(at, at + f.w.length)}*${f.ex.slice(at + f.w.length)}`;
      if (allWords().some((w) => w.id !== f.id && w.w.toLowerCase() === f.w.toLowerCase())) return toast('Từ này đã có trong danh sách.');
      const word = { ...f, id: f.id || `own:${Date.now()}`, pos: '', topic: 'own' };
      if (f.id) S.own = S.own.map((w) => (w.id === f.id ? word : w));
      else S.own.push(word);
      save();
      words();
      toast(f.id ? 'Đã sửa.' : 'Đã thêm. Từ này sẽ có trong phần từ mới tiếp theo.');
    };
    $('#list').onclick = (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const { act, id } = b.dataset;
      const w = allWords().find((x) => x.id === id);
      if (act === 'edit') {
        for (const k of ['id', 'w', 'vi', 'ex', 'exVi', 'ipa']) form.elements[k].value = k === 'ex' ? plain(w.ex) : w[k];
        $('#add').open = true;
        $('#add').scrollIntoView({ block: 'center' });
        return form.elements.w.focus();
      }
      if (!confirm(act === 'del' ? `Xóa từ "${w.w}"?` : `Xóa tiến độ của từ "${w.w}" và học lại từ đầu?`)) return;
      // Relearning a word passed today must not count it twice.
      const L = S.log[dayKey()];
      if (L?.p && S.cards[id]?.p && S.cards[id].a === dayKey()) L.p--;
      delete S.cards[id];
      if (act === 'del') S.own = S.own.filter((x) => x.id !== id);
      save();
      draw();
    };
    draw();
  }

  function lessons() {
    const row = (kind, route, list, sub) => list.map((x) => {
      const d = S.done[`${kind}:${x.id}`];
      return `<li><a href="#${route}/${x.id}"><span style="all:unset">${esc(x.title || x.q)}${sub ? `<small>${esc(x[sub])}</small>` : ''}</span><span class="${d?.of && d.s / d.of < 0.6 ? 'low' : ''}">${d ? (d.of ? `${d.s}/${d.of}` : 'Đã luyện') : ''}</span></a></li>`;
    }).join('');
    app.innerHTML = `<div class="page"><h1>Bài học</h1>${locked() ? '<p class="warn">Các bài này đang khóa. Thuộc đủ từ hôm nay thì mở.</p>' : ''}<div class="cols">
      <section><h2>Ngữ pháp</h2><ul class="links">${row('g', 'grammar', GRAMMAR)}</ul></section>
      <section><h2>Đọc hiểu</h2><ul class="links">${row('r', 'reading', READING, 'kind')}</ul></section>
      <section><h2>Câu hỏi phỏng vấn</h2><ul class="links">${row('i', 'interview', INTERVIEW, 'vi')}</ul></section></div></div>`;
  }

  let monthShift = 0;
  function progress() {
    const t = dayKey();
    const st = streak(S.log, t);
    const m = byId();
    const cards = Object.entries(S.cards).filter(([id]) => m.has(id));
    const week = [0, 1, 2, 3, 4, 5, 6].map((n) => S.log[addDays(t, -n)] || {});
    const ok = week.reduce((a, L) => a + (L.ok || 0), 0);
    const all = ok + week.reduce((a, L) => a + (L.bad || 0), 0);
    const ahead = [0, 1, 2, 3, 4, 5, 6].map((n) => ({ k: addDays(t, n), c: cards.filter(([, c]) => (n ? c.d === addDays(t, n) : c.d <= t)).length }));
    const top = Math.max(1, ...ahead.map((x) => x.c));
    const hard = cards.filter(([, c]) => c.l > 1).sort((a, b) => b[1].l - a[1].l).slice(0, 6).map(([id]) => m.get(id));
    const base = toDate(t);
    const first = new Date(base.getFullYear(), base.getMonth() + monthShift, 1);
    const len = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const cells = [...Array(len)].map((_, i) => {
      const k = dayKey(new Date(first.getFullYear(), first.getMonth(), i + 1));
      const on = S.log[k]?.core;
      return `<i class="${on ? 'on' : failed(k) ? 'miss' : ''}${k === t ? ' now' : ''}${k > t ? ' later' : ''}"${on || failed(k) ? ` aria-label="${i + 1}, ${on ? 'đã học đủ' : 'chưa đủ từ'}"` : ''}>${i + 1}</i>`;
    });
    app.innerHTML = `<div class="page"><h1>Tiến độ</h1>
      <dl class="stats"><div><dt>ngày liên tiếp</dt><dd>${st.now}</dd></div><div><dt>chuỗi dài nhất</dt><dd>${st.best}</dd></div><div><dt>từ đang học và đã thuộc</dt><dd>${cards.length}</dd></div><div><dt>nhớ đúng khi ôn, 7 ngày qua</dt><dd>${all ? `${Math.round((ok / all) * 100)}%` : '–'}</dd></div></dl>
      <div class="two"><section><div class="monhead"><h2>Tháng ${first.getMonth() + 1}, ${first.getFullYear()}</h2><button class="spk" id="prev" aria-label="Tháng trước">${icon('left')}</button>&nbsp;<button class="spk" id="fwd" aria-label="Tháng sau"${monthShift >= 0 ? ' disabled style="opacity:.4"' : ''}>${icon('right')}</button></div>
        <div class="month">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<span>${SHORT[d]}</span>`).join('')}${'<b></b>'.repeat((first.getDay() + 6) % 7)}${cells.join('')}</div></section>
        <section><h2>Từ cần ôn trong 7 ngày tới</h2>${cards.length ? ahead.map((x, n) => `<div class="hbar"><span>${n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : `${SHORT[toDate(x.k).getDay()]}, ${dm(x.k)}`}</span><div class="track"><i style="width:${(x.c / top) * 100}%"></i></div><b>${x.c}</b></div>`).join('') : '<p>Học vài từ mới trước, lịch ôn sẽ hiện ở đây.</p>'}</section>
        <section><h2>Theo chủ đề</h2>${[...TOPICS.map((x) => x.id), ...(S.own.length ? ['own'] : [])].map((id) => {
          const list = allWords().filter((w) => w.topic === id);
          const n = list.filter((w) => S.cards[w.id]).length;
          return `<div class="hbar wide"><span>${topicName(id)}</span><b>${n}/${list.length}</b><div class="track"><i style="width:${(n / list.length) * 100}%"></i></div></div>`;
        }).join('')}</section>
        <section><h2>Từ hay quên</h2>${hard.length ? `<div class="pairs">${hard.map((w) => `<div class="pair">${speaker(w.w)}<div><p lang="en">${esc(w.w)}</p><p>${esc(w.vi)}</p></div></div>`).join('')}</div>` : '<p>Chưa có. Từ nào bạn quên từ hai lần trở lên sẽ hiện ở đây.</p>'}</section></div></div>`;
    $('#prev').onclick = () => (monthShift--, progress());
    $('#fwd').onclick = () => (monthShift++, progress());
  }

  function settings() {
    const vs = voices().sort((a, b) => a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name));
    const now = voice();
    const opt = (v, label, sel) => `<option value="${esc(v)}"${sel ? ' selected' : ''}>${esc(label)}</option>`;
    app.innerHTML = `<div class="page"><h1>Cài đặt</h1><div class="two">
      <section class="set"><h2>Học mỗi ngày</h2>
        <label class="lab">Số từ mới mỗi ngày<select class="field" id="goal">${[...new Set((strict() ? [50, 60, 80, 100, S.set.goal] : [5, 10, 20, 30, 40, 50, S.set.goal]))].sort((a, b) => a - b).map((n) => opt(n, `${n} từ`, n === S.set.goal)).join('')}</select></label>
        <div class="set"><p><b>Chế độ bắt buộc ${strict() ? 'đang bật' : 'đang tắt'}.</b> ${strict()
          ? S.set.off
            ? `Sẽ tắt từ ngày ${dm(S.set.off)}. Hôm nay vẫn phải thuộc đủ từ.`
            : 'Phải thuộc ít nhất 50 từ mỗi ngày, thiếu bao nhiêu hôm sau trả bấy nhiêu. Nếu tắt, ngày mai mới có hiệu lực.'
          : 'Bật lên thì mỗi ngày phải thuộc ít nhất 50 từ, các phần khác khóa đến khi đủ.'}</p>
          <div class="inline"><button class="btn line" id="strict">${!strict() ? 'Bật chế độ bắt buộc' : S.set.off ? 'Giữ chế độ bắt buộc' : 'Tắt từ ngày mai'}</button></div></div>
        <div><b>Chủ đề lấy từ mới</b>${TOPICS.map((t) => `<label class="check"><input type="checkbox" id="t-${t.id}" data-topic="${t.id}"${S.set.topics.includes(t.id) ? ' checked' : ''}> ${t.name}</label>`).join('')}</div></section>
      <section class="set"><h2>Giọng đọc</h2>${voiceNote()}
        <label class="lab">Giọng<select class="field" id="voice"${vs.length ? '' : ' disabled'}>${vs.map((v) => opt(v.voiceURI, `${v.name.replace(/^Microsoft /, '')} (${v.lang})`, v === now || v.voiceURI === now?.voiceURI)).join('')}</select></label>
        <label class="lab">Tốc độ<select class="field" id="rate">${[[0.75, 'Chậm'], [0.95, 'Vừa'], [1.1, 'Nhanh'], [1.25, 'Rất nhanh']].map(([n, l]) => opt(n, l, n === S.set.rate)).join('')}</select></label>
        <label class="check"><input type="checkbox" id="auto"${S.set.auto ? ' checked' : ''}> Tự đọc từ khi mở thẻ</label>
        <div class="inline"><button class="btn line" data-say="This is how your English voice sounds.">${icon('sound')} Nghe thử</button></div></section>
      <section class="set"><h2>Sao lưu</h2><p>Tiến độ chỉ nằm trong trình duyệt này. Tải tệp sao lưu để giữ lại hoặc chuyển sang máy khác.</p>
        <div class="inline"><button class="btn line" id="export">Tải tệp sao lưu</button><button class="btn line" id="import">Mở tệp sao lưu</button><input type="file" id="file" accept=".json,application/json" hidden></div></section>
      <section class="set"><h2>Học lại từ đầu</h2><p>Xóa mọi tiến độ và từ bạn đã thêm. Không lấy lại được nếu chưa sao lưu.</p><div class="inline"><button class="btn line risk" id="wipe">Xóa tiến độ</button></div></section>
      </div><p class="small mute">Khi bạn bấm nút nói, trình duyệt có thể gửi giọng nói tới Google hoặc Microsoft để nhận dạng. Phần ghi âm phỏng vấn chỉ ở trên máy bạn.</p></div>`;
    const put = (k, f) => (e) => {
      S.set[k] = f(e.target);
      save();
    };
    $('#strict').onclick = () => {
      if (!strict()) Object.assign(S.set, { strict: true, off: '', since: dayKey(), mark: dayKey(), owed: 0, goal: Math.max(MUST, S.set.goal) });
      else S.set.off = S.set.off ? '' : addDays(dayKey(), 1);
      save();
      settings();
    };
    $('#goal').onchange = put('goal', (x) => {
      // Past days keep the goal they had: carry today's debt over and count on from here.
      if (strict()) {
        S.set.owed = quota().owed;
        S.set.mark = dayKey();
      }
      S.set.picked = true;
      return Number(x.value);
    });
    $('#voice').onchange = put('voice', (x) => x.value);
    $('#rate').onchange = put('rate', (x) => Number(x.value));
    $('#auto').onchange = put('auto', (x) => x.checked);
    $$('[data-topic]').forEach((x) => (x.onchange = put('topics', () => $$('[data-topic]').filter((y) => y.checked).map((y) => y.dataset.topic))));
    $('#export').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
      a.download = `tieng-anh-${dayKey()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    $('#import').onclick = () => $('#file').click();
    $('#file').onchange = async (e) => {
      const f = e.target.files[0];
      let got = null;
      try {
        got = clean(JSON.parse(await f.text()));
      } catch {}
      e.target.value = '';
      if (!got) return toast('Tệp này không phải bản sao lưu của trang.');
      if (!confirm(`Thay tiến độ hiện tại bằng bản sao lưu có ${Object.keys(got.cards).length} từ và ${Object.keys(got.log).length} ngày học?`)) return;
      S = got;
      save();
      settings();
      toast('Đã khôi phục.');
    };
    $('#wipe').onclick = () => {
      if (!confirm('Xóa toàn bộ tiến độ và từ bạn đã thêm?')) return;
      S = blank();
      save();
      location.hash = '#today';
    };
  }

  function lockScreen() {
    const p = plan();
    const by = Object.fromEntries(p.map((x) => [x.id, x]));
    const n = quota().wait + by.new.n;
    finish('Phần này đang khóa', n ? `Bạn còn ${n} từ phải thuộc hôm nay. Gõ đúng hết thì phần này mở.` : 'Bạn còn từ cũ chưa ôn. Ôn xong thì phần này mở.');
  }

  // --- Routing --------------------------------------------------------------------------------------
  const PAGES = { today, words, lessons, progress, settings };
  const STEPS = {
    review,
    new: learn,
    lesson() {
      const x = lessonOf(pickLesson(GRAMMAR, READING, S.done));
      return x.k === 'g' ? grammar(x.id, '#today') : reading(x.id, '#today');
    },
    listen: listenStep,
    speak: speakStep,
    test,
  };
  function render() {
    cleanup?.();
    cleanup = null;
    keys = null;
    synth?.cancel();
    $('#toast').hidden = true;
    const [page, id] = location.hash.slice(1).split('/');
    const study = { do: STEPS[id], grammar: () => grammar(id, '#lessons'), reading: () => reading(id, '#lessons'), interview: () => {
      const item = INTERVIEW.find((x) => x.id === id);
      if (!item) return (location.hash = '#lessons');
      interview(item, { at: 0, of: 1, back: '#lessons' }, () => (location.hash = '#lessons'));
    } }[page];
    document.body.classList.toggle('studying', !!study);
    const name = PAGES[page] ? page : 'today';
    $$('.nav a').forEach((a) => (a.hash === `#${name}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    const extra = page === 'do' ? !CORE.includes(id) : true;
    if (study && extra && locked()) lockScreen();
    else if (study) study();
    else {
      app.focus({ preventScroll: true });
      PAGES[name]();
      scrollTo(0, 0);
    }
  }

  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-say]');
    if (s) say(s.dataset.say, s.dataset.slow);
    const l = e.target.closest('[data-look]');
    if (l) {
      const w = byId().get(l.dataset.look);
      say(w.w);
      toast(`<b lang="en">${esc(w.w)}</b> <span style="opacity:.8">${esc(w.ipa)}</span><br>${esc(w.vi)}`, 6000);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!keys || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (/^[1-4]$/.test(e.key)) {
      e.preventDefault();
      keys(Number(e.key));
    }
  });
  addEventListener('hashchange', render);
  // Another tab saved something, or the page was left open past midnight.
  addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    S = load();
    if (!document.body.classList.contains('studying')) render();
  });
  let shown = dayKey();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || shown === dayKey()) return;
    shown = dayKey();
    if (!document.body.classList.contains('studying')) render();
  });
  // Voices arrive late in Chrome; the settings page needs the list.
  synth?.addEventListener?.('voiceschanged', () => (location.hash === '#settings' ? settings() : checkVoices()));

  save(); // strict mode counts from the first visit, even if nothing gets done that day
  render();
}
