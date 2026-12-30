/* Study page: the text with the chosen translations under each couplet (centre), Search + Dictionary (left), Notes (right).
   Needs data/sources.js, data/study.js, data/versions.js, js/common.js. */

const W = STUDY.words;
const stanzaById = new Map(STUDY.stanzas.map(st => [st.id, st]));
const stanza = id => stanzaById.get(id);
const digits = (n, set) => String(n).replace(/\d/g, d => set[d]);
const NUMERALS = { g: "੦੧੨੩੪੫੬੭੮੯", f: "۰۱۲۳۴۵۶۷۸۹" };

/* ---------- dictionary entries ---------- */
// An edition spelling (base: key) inherits meaning and hover text from the entry it spells; edit.js leaves them out again on save.
for (const w of Object.values(W)) if (w.base && W[w.base]) { w.m ??= W[w.base].m; w.h ??= W[w.base].h; }

// Written form of each entry, per script: its own g/f, else its first occurrence in the text, else its parts joined.
const FORMS = {};
for (const field of ["p", "w"]) STUDY.stanzas.forEach(st => st.lines.forEach(line => {
  for (let i = 0, e; i < line.length; i = e) {
    const key = line[i][field];
    for (e = i + 1; key && e < line.length && line[e][field] === key; e++);
    if (key && W[key] && !FORMS[key]) FORMS[key] = ["g", "f"].reduce((o, s) => (o[s] = line.slice(i, e).map(t => t[s]).filter(Boolean).join(" "), o), {});
  }
}));
const formDone = new Set();
function formsOf(key) {
  const w = W[key] || {}, fo = FORMS[key] ||= { g: "", f: "" };
  if (formDone.has(key)) return fo;
  formDone.add(key);
  if (w.parts && !fo.g && !fo.f) for (const p of w.parts) if (p.key) {
    const c = { g: partForm(p, "g"), f: partForm(p, "f") };
    fo.g += (fo.g ? " " : "") + c.g; fo.f += (fo.f ? " " : "") + c.f;
  }
  if (w.g) fo.g = w.g;
  if (w.f) fo.f = w.f;
  return fo;
}
// A part may show its own spelling ({key, g, f}): e.g. the iẓāfat written ਇ in one word and ਏ in another.
function partForm(p, s) { return p[s] || formsOf(p.key)[s]; }
Object.keys(W).forEach(formsOf);

// Exact spelling -> entry, for edition lines given as plain text (see data/versions.js).
const bySpelling = { g: new Map(), f: new Map() };
for (const key in W) for (const s of ["g", "f"]) {
  const t = FORMS[key][s].normalize("NFC");
  if (t) bySpelling[s].set(t, [...(bySpelling[s].get(t) || []), key]);
}
const STANDALONE = { g: { "ਚੂੰ": "chun", "ਓ": "o" }, f: { "و": "o", "چون": "chun", "است": "ast", "آخر": "akhar" } };  // spellings with several entries
function entryBySpelling(text, script) {
  const t = text.normalize("NFC"), keys = bySpelling[script].get(t) || [];
  return keys.length === 1 ? keys[0] : keys.includes(STANDALONE[script][t]) ? STANDALONE[script][t] : null;
}

/* ---------- editions: one shape for the standard text and the others ----------
   edition = {id, src, script, label, note, couplets: [{n, std, lines: [[{key, toks: [{t, k}]}]]}]}
   k = "line:token" in the Gurmukhi text used to anchor this couplet's notes. */
function stdUnits(line, li) {                         // phrase run (same p), else word run (same w)
  const units = [];
  for (let i = 0, e; i < line.length; i = e) {
    const p = line[i].p, w = line[i].w;
    for (e = i + 1; e < line.length && (p ? line[e].p === p : line[e].w === w && !line[e].p); e++);
    units.push({ key: p || w, toks: line.slice(i, e).map((t, j) => ({ t: t.g, k: li + ":" + (i + j) })) });
  }
  return units;
}
const editionUnits = (line, script) => typeof line === "string"
  ? line.split(/\s+/).filter(Boolean).map(t => ({ key: entryBySpelling(t, script), toks: [{ t }] }))
  : line.map(([key, ...toks]) => ({ key: key || null, toks: toks.map(x => typeof x === "string" ? { t: x } : { t: x[0], k: x[1] }) }));
const EDITIONS = [{ id: "std", src: "BANIDB", script: "g",
    couplets: STUDY.stanzas.map(st => ({ n: st.id, std: st.id, lines: st.lines.map(stdUnits) })) }]
  .concat(VERSIONS.map(v => ({ ...v,
    couplets: v.couplets.map(([n, std, lines]) => ({ n, std, lines: lines.map(l => editionUnits(l, v.script)) })) })))
  .sort((a, b) => (a.script === "f") - (b.script === "f"));          // Gurmukhi first, then Persian
const lineWords = line => line.flatMap(u => u.toks.map(x => x.t));
EDITIONS.forEach(ed => {
  ed.label = srcLabel(ed.src);
  ed.byStd = new Map();                               // standard stanza -> this edition's couplet
  ed.couplets.forEach(c => {
    c.noteId = c.std;
    if (c.std) {
      if (!ed.byStd.has(c.std)) ed.byStd.set(c.std, c);
      return;
    }
    const id = ed.src + "-" + c.n, notes = STUDY.editionNotes?.[id];
    if (!notes) return;
    c.noteId = id;
    if (ed.script === "g") stanzaById.set(id, { id, notes, lines: c.lines.map(line => lineWords(line).map(g => ({ g }))) });
  });
});
const editionOf = id => EDITIONS.find(e => e.id === id) || EDITIONS[0];
const rowNoteId = row => row?.dataset.id ? Number(row.dataset.id) || row.dataset.id : null;

/* ---------- state ---------- */
const TRANSLATORS = sortSrc(STUDY.stanzas.flatMap(st => (st.translations || []).map(t => t.src[0])));
const state = { script: "g", ver: "std", show: "one", diff: false, tr: ["MAC", "KOHLI", "SARNA"], word: null, active: null };
let wordStack = [];                                   // trail of entries opened via breakdown links
const save = () => store.set("study", { ver: state.ver, show: state.show, disagree: state.diff, tr: state.tr, word: state.word, active: state.active, wordStack });

/* ---------- edition differences ----------
   For each word, how many of the other editions in the same script differ from it at that point (shown as deeper reds).
   Letters are compared without spaces, since editions split words differently. Counts are kept on the couplet (the texts don't change). */
const normDiff = {
  g: t => t.normalize("NFD").replace(/[ਂੰ਼ੱ\-,.।॥੦-੯]/g, "").trim().replace(/[ਿੁੇ]$/, "").replace(/ੋ$/, "ਓ").replace(/ਯ/g, "ਇ"),
  f: t => t.replace(/[ً-ْٰ‌‍،.,:]/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک")
    .replace(/[ہۀة]/g, "ه").replace(/ھ/g, "ه").replace(/ں/g, "ن").replace(/ے/g, "ی").replace(/[أإآ]/g, "ا").trim()
};
function diffMask(words, ref, norm) {                 // longest common subsequence of letters; true = this word differs
  const A = [], owner = [];
  words.forEach((w, wi) => { for (const ch of norm(w)) { A.push(ch); owner.push(wi); } });
  const B = [...ref.map(norm).join("")], n = A.length, m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const bad = new Array(words.length).fill(false);
  for (let i = 0, j = 0; i < n;) {
    if (j < m && A[i] === B[j]) { i++; j++; }
    else if (j < m && dp[i][j + 1] > dp[i + 1][j]) { if (i > 0) bad[owner[i - 1]] = true; j++; }
    else { bad[owner[i]] = true; i++; }
  }
  return bad;
}
function disagreement(ed, c, li) {
  c.diff ||= [];
  if (!c.diff[li]) {
    const words = lineWords(c.lines[li]), n = new Array(words.length).fill(0);
    if (c.std) EDITIONS.filter(o => o.script === ed.script && o !== ed).forEach(o => {
      const oc = o.byStd.get(c.std);
      if (oc && oc.lines[li]) diffMask(words, lineWords(oc.lines[li]), normDiff[ed.script]).forEach((b, i) => { if (b) n[i]++; });
    });
    c.diff[li] = n;
  }
  return c.diff[li];
}

/* ---------- centre text ---------- */
const ICONS = {
  source: '<path d="M12 5.5c-2.2-1.3-5.2-1.6-8-1v13c2.8-.6 5.8-.3 8 1 2.2-1.3 5.2-1.6 8-1v-13c-2.8-.6-5.8-.3-8 1Z"/><path d="M12 5.5v13"/>',
  translations: '<path d="M4 5.5h12v9H9l-5 4v-13Z"/><path d="M9 9h5M9 12h3M17 9h3v9h-5l-2 2v-3"/>',
  notes: '<path d="M6 3.5h9l3 3v14H6zM15 3.5v3h3M9 11h6M9 14h6M9 17h4"/>'
};
const control = (kind, label, attrs) => '<button type="button" class="text-control text-control-' + kind + '" aria-label="' + label +
  '" title="' + label + '" ' + attrs + '><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[kind] + "</svg></button>";
const CONTROLS = control("source", "Main text language and source", 'data-dialog="text-settings-dialog" data-preview="preview-text" aria-haspopup="dialog" aria-controls="text-settings-dialog"') +
  control("translations", "Choose translations", 'data-dialog="translation-settings-dialog" data-preview="preview-translations" aria-haspopup="dialog" aria-controls="translation-settings-dialog"');

function lineHTML(ed, c, line, li) {
  const bad = state.diff ? disagreement(ed, c, li) : [];
  let i = 0;                                          // token position in the line (bad[] is indexed by it)
  const tok = x => { const d = bad[i++]; return '<span class="tk' + (d ? " d" + Math.min(d, 3) : "") + '"' +
    (x.k && c.noteId ? ' data-k="' + c.noteId + ":" + x.k + '"' : "") + ">" + x.t + "</span>"; };
  const units = line.map(u => (u.key && W[u.key] ? '<span class="w' + (u.toks.length > 1 ? " ph" : "") + '" data-w="' + u.key + '">' : '<span class="um">') +
    u.toks.map(tok).join('<span class="sp"> </span>') + '</span><span class="sp"> </span>').join("");
  const last = li === c.lines.length - 1, num = digits(c.n, NUMERALS[ed.script]);
  return '<span class="line">' + units + '<span class="num">' + (ed.script === "g" ? (last ? "॥" + num + "॥" : "॥") : last ? "(" + num + ")" : "") + "</span></span>";
}

// Which main texts are shown: the chosen one; or it with the chosen text in the other script ("pair"); or every text ("all").
function shownEditions(ed) {
  if (state.show === "all") return [ed, ...EDITIONS.filter(o => o !== ed)];
  if (state.show === "pair") { const o = editionOf(lastVersionByScript[ed.script === "g" ? "f" : "g"]); return o.script !== ed.script ? [ed, o] : [ed]; }
  return [ed];
}
function bodyHTML(ed, c, labelled) {
  const f = ed.script === "f";
  return (labelled ? '<div class="elabel">' + (f ? "فارسی" : "ਗੁਰਮੁਖੀ") + " · " + ed.label + "</div>" : "") +
    '<div class="body ' + ed.script + '" dir="' + (f ? "rtl" : "ltr") + '" lang="' + (f ? "fa" : "pa") + '">' +
      c.lines.map((line, li) => lineHTML(ed, c, line, li)).join("") +
      (c.std !== c.n ? '<div class="vtag">' + (c.std ? "standard " + c.std : "not in the standard text") + "</div>" : "") + "</div>";
}
function coupletHTML(ed, c, others = []) {
  const more = c.std ? others.map(o => [o, o.byStd.get(c.std)]).filter(([, oc]) => oc) : [];
  return '<div class="stanza' + (c.std ? "" : " extra") + (others.length ? " multi" : "") + '"' + (c.noteId ? ' data-id="' + c.noteId + '"' : "") + ' data-number="' + c.n + '">' +
    bodyHTML(ed, c, others.length > 0) + more.map(([o, oc]) => bodyHTML(o, oc, true)).join("") +
    (c.std ? meaningHTML(c.std) : "") + CONTROLS +
    (c.noteId ? control("notes", "Show notes for stanza " + c.n, 'data-notes="' + c.noteId + '"') : "") + "</div>";
}

/* re-render without losing the reader's place: the couplet at the top of the view stays there */
function keepPlace(fn) {
  const box = $("#text"), r = box.getBoundingClientRect();
  const row = document.elementFromPoint(r.left + r.width / 2, r.top + 8)?.closest("#text .stanza");
  const sel = row && (row.dataset.id ? '[data-id="' + row.dataset.id + '"]' : '[data-number="' + row.dataset.number + '"]');
  const offset = row ? row.getBoundingClientRect().top - r.top : 0, y = box.scrollTop;
  fn();
  const again = sel && box.querySelector("#text .stanza" + sel);
  if (again) box.scrollTop += again.getBoundingClientRect().top - r.top - offset; else box.scrollTop = y;
}

function renderText() {
  const ed = editionOf(state.ver), eds = shownEditions(ed), others = eds.slice(1);
  const scripts = [...new Set(eds.map(e => e.script))];
  keepPlace(() => $("#text").innerHTML = scripts.map(s => '<div class="head ' + s + '" dir="' + (s === "f" ? "rtl" : "ltr") + '">' +
    (STUDY.head[s] || []).map(x => '<span class="line">' + x + "</span>").join("") + "</div>").join("") +
    ed.couplets.map(c => coupletHTML(ed, c, others)).join(""));
  highlight(); afterRender();
}

/* translations shown under each couplet (chosen in Settings); the source is a numbered link */
function meaningHTML(id) {
  const st = stanza(id), P = "stanzas." + STUDY.stanzas.indexOf(st) + ".translations.";
  const tr = (st.translations || []).map((t, ti) => [t, ti]).filter(([t]) => state.tr.includes(t.src[0]))
    .sort((a, b) => TRANSLATORS.indexOf(a[0].src[0]) - TRANSLATORS.indexOf(b[0].src[0]));
  return tr.length ? '<div class="mean">' + tr.map(([t, ti]) => '<div class="tr' + (/[਀-੿]/.test(t.lines.join("")) ? " g" : "") + '">' +
    t.lines.map((l, li) => '<span class="ed tl" data-path="' + P + ti + ".lines." + li + '">' + l + "</span>").join("") + " " + cite(t.src) + "</div>")
    .join('<hr class="trsep">') + "</div>" : "";
}
function renderMeanings() {                           // after a translation is ticked: only the translation blocks change
  keepPlace(() => document.querySelectorAll("#text .stanza[data-id]:not(.extra)").forEach(row => {
    row.querySelector(".mean")?.remove();
    row.querySelector(".text-control").insertAdjacentHTML("beforebegin", meaningHTML(+row.dataset.id));
  }));
  afterRender();
}

function highlight() {
  document.querySelectorAll("#text .stanza").forEach(r => r.classList.toggle("active", state.active != null && rowNoteId(r) === state.active));
}
let afterRender = () => {};                           // edit mode (js/edit.js) replaces this

/* one set of listeners for the whole text */
const text = $("#text"), center = $("#center");
let tipFor = null;
text.addEventListener("click", e => {
  const w = e.target.closest(".w"), ctl = e.target.closest(".text-control"), row = e.target.closest(".stanza");
  const id = rowNoteId(row);
  if (w) { wordStack = []; openWord(w.dataset.w, id); }
  else if (ctl && ctl.dataset.dialog) { center.classList.remove(ctl.dataset.preview); $("#" + ctl.dataset.dialog).showModal(); }
  else if (id != null) openStanza(id);
});
text.addEventListener("mouseover", e => {
  const w = e.target.closest(".w"), ctl = e.target.closest(".text-control[data-preview]");
  if (w && w !== tipFor) { tipFor = w; showTip(w, w.dataset.w); }
  if (ctl) center.classList.add(ctl.dataset.preview);
});
text.addEventListener("mouseout", e => {
  if (tipFor && !tipFor.contains(e.relatedTarget)) { tipFor = null; hideTip(); }
  const ctl = e.target.closest(".text-control[data-preview]");
  if (ctl && !ctl.contains(e.relatedTarget)) center.classList.remove(ctl.dataset.preview);
});
text.addEventListener("focusin", e => { const c = e.target.closest(".text-control[data-preview]"); if (c) center.classList.add(c.dataset.preview); });
text.addEventListener("focusout", e => { const c = e.target.closest(".text-control[data-preview]"); if (c) center.classList.remove(c.dataset.preview); });
text.addEventListener("scroll", hideTip);

/* ---------- hover tooltip: phrase meaning on top, then one row per level of breakdown ---------- */
const tip = document.body.appendChild(Object.assign(document.createElement("div"), { id: "tip" }));
function tipNode(p, s) {                              // each part sits under the part it breaks down; s = script shown
  const e = W[p.key] || {}, f = s === "f";
  return '<div class="tn"><div class="tn-l"><div class="tn-w ' + s + '"' + (f ? ' dir="rtl"' : "") + ">" + partForm(p, s) + "</div>" +
    '<div class="tn-m">' + (e.h || "") + "</div></div>" +
    (e.parts ? '<div class="tn-k">' + e.parts.map(q => tipNode(q, s)).join("") + "</div>" : "") + "</div>";
}
function showTip(el, key) {
  const e = W[key] || {}, s = el.closest(".body.f") ? "f" : "g";
  tip.innerHTML = '<div class="tip-top">' + (e.h || "") + "</div>" +
    (e.parts ? '<div class="tn-k tip-tree"' + (s === "f" ? ' dir="rtl"' : "") + ">" + e.parts.map(p => tipNode(p, s)).join("") + "</div>" : "");
  tip.style.display = "block";
  const r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
  const left = Math.max(6, Math.min(innerWidth - t.width - 6, r.left + r.width / 2 - t.width / 2));
  Object.assign(tip.style, { left: left + "px", top: Math.max(6, r.top - t.height - 8) + "px" });
  tip.style.setProperty("--arrow", (r.left + r.width / 2 - left) + "px");
}
function hideTip() { tip.style.display = "none"; }

/* ---------- Notes ----------
   note.at = ["1:ਕਮਾਲੇ ਕਰਾਮਾਤ", "2:ਰਹੀਮ"]: line number in the stanza, a colon, then the exact words (consecutive tokens).
   Several entries = several parts; "1:*" = the whole line; "#2" takes the second occurrence in the line.
   Matching is by the words themselves, so if the text changes the anchor fails visibly instead of pointing elsewhere. */
const normAt = x => (x || "").normalize("NFC").trim();
function resolveAt(st, at) {
  const keys = [], bad = [];
  (at || []).forEach(a => {
    const m = /^\s*(\d+)\s*:\s*(.+?)\s*(?:#(\d+))?\s*$/.exec(a), li = m ? +m[1] - 1 : -1, line = st.lines[li];
    if (!line) { bad.push(a); return; }
    if (m[2] === "*") { line.forEach((t, ti) => keys.push(st.id + ":" + li + ":" + ti)); return; }
    const want = m[2].split(/\s+/).map(normAt), nth = +(m[3] || 1);
    let seen = 0, hit = -1;
    for (let ti = 0; ti + want.length <= line.length && hit < 0; ti++)
      if (want.every((w, j) => normAt(line[ti + j].g) === w) && ++seen === nth) hit = ti;
    if (hit < 0) { bad.push(a); console.warn("Note anchor not found in stanza " + st.id + ": " + a); return; }
    want.forEach((w, j) => keys.push(st.id + ":" + li + ":" + (hit + j)));
  });
  return { keys, bad };
}
const srcInput = (P, x, hint) => '<span class="ed-only ed-tools"><input class="ed-src" data-path="' + P + '.src" value="' + esc(srcOf(x).join(", ")) +
  '" placeholder="source keys, e.g. ' + hint + '"><button class="ed-del" data-path="' + P + '">remove</button></span>';

function openStanza(id) {
  const st = stanza(id); if (!st) return;
  state.active = id;
  const P = typeof id === "number" ? "stanzas." + STUDY.stanzas.indexOf(st) + ".notes." : "editionNotes." + id + ".";
  const notes = (st.notes || []).map(n => ({ n, ...resolveAt(st, n.at) }));
  $("#notes").innerHTML = notes.map(({ n, keys, bad }, i) =>
    '<div class="note' + (keys.length ? " has-at" : "") + '" data-i="' + i + '"><span class="ed" data-path="' + P + i + '.text">' + n.text + "</span> " + cite(srcOf(n)) +
    (bad.length ? '<div class="at-bad">Text anchor not found (the text may have changed): ' + bad.map(x => "“" + x + "”").join(", ") + "</div>" : "") +
    '<span class="ed-only ed-tools"><input class="ed-at" data-path="' + P + i + '.at" value="' + esc((n.at || []).join("; ")) +
    '" placeholder="text it refers to, e.g. 1:ਕਮਾਲੇ ਕਰਾਮਾਤ; 2:ਰਹੀਮ"></span>' + srcInput(P + i, n, "CLAUDE, MAC") + "</div>").join("");
  colorScriptRuns($("#notes"));
  $("#notes").querySelectorAll(".note.has-at").forEach(el => {      // hover a note: highlight the words it refers to
    el.onmouseenter = () => {
      notes[+el.dataset.i].keys.forEach(k => document.querySelectorAll('.tk[data-k="' + k + '"]').forEach(t => t.classList.add("nh")));
      document.querySelectorAll('.stanza[data-id="' + id + '"] .line').forEach(line => {   // and the spaces between them
        const seq = line.querySelectorAll(".tk, .sp");
        seq.forEach((x, j) => { if (x.classList.contains("sp") && seq[j - 1]?.classList.contains("nh") && seq[j + 1]?.classList.contains("nh")) x.classList.add("nh"); });
      });
    };
    el.onmouseleave = () => document.querySelectorAll(".nh").forEach(t => t.classList.remove("nh"));
  });
  $("#notes").parentElement.scrollTop = 0;
  highlight(); save(); afterRender();
}

/* Gurmukhi and Persian runs inside mixed-language notes and dictionary text get their own font and colour. */
function colorScriptRuns(root) {
  const runs = /([਀-੿]+|[؀-ۿݐ-ݿ]+(?:[‌‍][؀-ۿݐ-ݿ]+)*)/g;
  const script = /[਀-੿؀-ۿݐ-ݿ]/;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  for (let node; (node = walker.nextNode());) if (script.test(node.nodeValue)) nodes.push(node);
  nodes.forEach(node => node.replaceWith(...node.nodeValue.split(runs).filter(Boolean).map(piece => {
    if (!script.test(piece)) return piece;
    const g = /[਀-੿]/.test(piece);
    return Object.assign(document.createElement("span"), { className: "script-clay " + (g ? "g" : "f"), lang: g ? "pa" : "fa", textContent: piece });
  })));
}

/* ---------- Dictionary ---------- */
const partHTML = p => p.key ? '<li><a class="part" data-k="' + p.key + '"><span class="pg">' + partForm(p, "g") + '</span> <span class="pf" dir="rtl">' + partForm(p, "f") + "</span></a> " + (W[p.key].h || "") + "</li>"
  : !p.g && !p.t ? '<li class="pnote">' + p.m + " " + cite(p.src) + "</li>"
  : '<li><span class="pg">' + p.g + '</span> <span class="pf" dir="rtl">' + p.f + "</span> " + p.m + " " + cite(p.src) + "</li>";

function openWord(key, fromStanza) {
  const w = W[key]; if (!w) return;
  if (fromStanza != null && fromStanza !== state.active) openStanza(fromStanza);
  state.word = key;
  const fo = formsOf(key), P = "words." + key, parent = wordStack[wordStack.length - 1];
  $("#word-body").innerHTML =
    (parent ? '<div class="up"><a class="back">↑ ' + formsOf(parent).g + "</a></div>" : "") +
    '<div class="whead">' + (fo.g ? '<span class="wg">' + fo.g + "</span>" : "") + (fo.f ? '<span class="wf" dir="rtl" lang="fa">' + fo.f + "</span>" : "") + "</div>" +
    '<div class="wt"><span class="tag ed" data-path="' + P + '.gr">' + (w.gr || "") + "</span></div>" +
    '<p class="ed-only wh">hover: <span class="ed" data-path="' + P + '.h">' + (w.h || "") + "</span></p>" +
    (w.m || []).map((x, i) => '<p class="wm"><span class="ed" data-path="' + P + ".m." + i + '.text">' + x.text + "</span> " + cite(srcOf(x)) +
      ' <button class="ed-only ed-del ed-del-sm" data-path="' + P + ".m." + i + '" title="remove this definition">remove</button></p>').join("") +
    (w.wb ? '<p class="wb"><span class="ed" data-path="' + P + '.wb">' + w.wb + "</span> " + cite(w.wbsrc || [AI]) + "</p>" : "") +
    (w.parts && w.parts.length ? '<ul class="parts">' + w.parts.map(partHTML).join("") + "</ul>" : "") +
    (w.d && w.d.length ? '<ul class="wnotes">' + w.d.map((x, i) => '<li class="wd"><span class="ed" data-path="' + P + ".d." + i + '.text">' + x.text + "</span> " +
      cite(srcOf(x)) + srcInput(P + ".d." + i, x, "CLAUDE, R_AMAN") + "</li>").join("") + "</ul>" : "");
  colorScriptRuns($("#word-body"));
  $("#word-body").parentElement.scrollTop = 0;
  highlight(); save(); afterRender();
}
$("#word-body").addEventListener("click", e => {
  const part = e.target.closest("a.part"), back = e.target.closest("a.back");
  if (part) { wordStack.push(state.word); openWord(part.dataset.k); }
  else if (back) openWord(wordStack.pop());
});

/* ---------- Settings popups: main text and translations ---------- */
const lastVersionByScript = { g: "std", f: EDITIONS.find(t => t.script === "f")?.id };
function renderTextSettings() {
  const ed = editionOf(state.ver);
  $("#text-settings").innerHTML =
    '<div class="settings-label">Language</div>' +
    '<div class="language-options" role="group" aria-label="Main text language">' +
      '<button type="button" data-script="g" aria-pressed="' + (state.script === "g") + '">ਗੁਰਮੁਖੀ</button>' +
      '<button type="button" data-script="f" aria-pressed="' + (state.script === "f") + '">فارسی</button></div>' +
    '<label class="settings-label" for="versel">Source</label>' +
    '<select id="versel">' + EDITIONS.filter(t => t.script === state.script).map(t => '<option value="' + t.id + '">' + t.label + "</option>").join("") + "</select>" +
    '<div id="vsrc">' + srcLinks([ed.src]) + "</div>" +
    '<div id="vnote"></div>' +
    '<label class="opt"><input type="checkbox" id="vpair"' + (state.show === "pair" ? " checked" : "") + '> show Gurmukhi and Persian together</label>' +
    '<div class="pkey" id="vpairwith"' + (state.show === "pair" ? "" : ' style="display:none"') + '>paired with ' + editionOf(lastVersionByScript[state.script === "g" ? "f" : "g"]).label +
      " (the source last chosen in the other language)</div>" +
    '<label class="opt"><input type="checkbox" id="vall"' + (state.show === "all" ? " checked" : "") + "> show all main texts</label>" +
    '<label class="opt"><input type="checkbox" id="vdiff"' + (state.diff ? " checked" : "") + "> highlight differences</label>" +
    '<div class="dkey"' + (state.diff ? "" : ' style="display:none"') + '>red: how many of the other editions in the same script differ there ' +
      '<span class="tk d1">1</span> <span class="tk d2">2</span> <span class="tk d3">3+</span></div>';
  $("#text-settings").querySelectorAll("[data-script]").forEach(b => b.onclick = () => {
    setVersion(lastVersionByScript[b.dataset.script]);
    $("#text-settings [data-script='" + b.dataset.script + "']").focus();
  });
  $("#vnote").textContent = ed.note || "";
  $("#versel").value = state.ver;
  $("#versel").onchange = e => { setVersion(e.target.value); $("#versel").focus(); };
  const setShow = v => { state.show = v; renderTextSettings(); renderText(); save(); };
  $("#vpair").onchange = e => setShow(e.target.checked ? "pair" : "one");
  $("#vall").onchange = e => setShow(e.target.checked ? "all" : "one");
  $("#vdiff").onchange = e => { state.diff = e.target.checked; $(".dkey").style.display = state.diff ? "" : "none"; renderText(); save(); };
}
function renderTranslationSettings() {
  $("#translation-settings").innerHTML = TRANSLATORS.map(k =>
    '<label class="opt"><input type="checkbox" name="tr" value="' + k + '"' + (state.tr.includes(k) ? " checked" : "") + "> " + srcPlain(k) + " " + cite([k]) + "</label>").join("");
  $("#translation-settings").onchange = () => {
    state.tr = [...$("#translation-settings").querySelectorAll("input:checked")].map(x => x.value);
    renderMeanings(); save();
  };
}
function setVersion(id) {
  const ed = editionOf(id);
  state.ver = ed.id; state.script = ed.script; lastVersionByScript[ed.script] = ed.id;
  if (state.active != null && !ed.couplets.some(c => c.noteId === state.active)) {
    state.active = null;
    $("#notes").replaceChildren();
  }
  renderTextSettings(); renderText(); save();
}
document.querySelectorAll(".settings-dialog").forEach(d => {
  d.querySelector(".dialog-close").onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); };
});

/* ---------- start: restore where the reader left off (e.g. after visiting Sources) ---------- */
const saved = store.get("study");
if (saved) { state.diff = !!saved.disagree; if (["one", "pair", "all"].includes(saved.show)) state.show = saved.show; if (saved.tr) state.tr = saved.tr; }
renderTranslationSettings();
setVersion(saved && saved.ver || "std");
if (saved && saved.active != null) openStanza(saved.active);
if (saved && saved.word) { wordStack = saved.wordStack || []; openWord(saved.word); }
