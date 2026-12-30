/* Live search across the study text, the other editions and the translations. Needs js/study.js. */

const scriptOf = t => /[਀-੿]/.test(t) ? "g" : /[؀-ۿݐ-ݿ]/.test(t) ? "f" : "en";
const plain = t => String(t || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ");
const normSearch = t => plain(t).normalize("NFKC").toLocaleLowerCase()
  .replace(/[ً-ٰٟۖ-ۭ‌‍]/g, "")
  .replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[أإآ]/g, "ا")
  .replace(/\s+/g, " ").trim();

/* every searchable passage, built once (and again after an edit) */
let index = null;
function searchIndex() {
  if (index) return index;
  index = [];
  const add = (standardId, number, script, lines, source, versionId = null, kind = "text") => {
    lines = lines.map(plain).filter(Boolean);
    index.push({ standardId, number, script, lines, source, versionId, kind, text: normSearch(lines.join(" ")) });
  };
  STUDY.stanzas.forEach(st => {
    add(st.id, st.id, "g", st.lines.map(line => line.map(t => t.g).filter(Boolean).join(" ")), "BANIDB", "std");
    add(st.id, st.id, "f", st.lines.map(line => line.map(t => t.f).filter(Boolean).join(" ")), AI);
    (st.translations || []).forEach(t => add(st.id, st.id, scriptOf(t.lines.join(" ")), t.lines, t.src[0], null, "translation"));
  });
  EDITIONS.filter(e => e.id !== "std").forEach(ed => ed.couplets.forEach(c =>
    add(c.std, c.n, ed.script, c.lines.map(line => lineWords(line).join(" ")), ed.src, ed.id)));
  return index;
}

function searchMatches(query) {
  const script = scriptOf(query), needle = normSearch(query);
  return needle ? searchIndex().filter(e => e.script === script && e.text.includes(needle))
    .sort((a, b) => (a.standardId || a.number) - (b.standardId || b.number) || a.number - b.number) : [];
}

function openSearchMatch(entry) {
  if (entry.versionId && state.ver !== entry.versionId) setVersion(entry.versionId);
  if (entry.kind === "translation" && !state.tr.includes(entry.source)) {
    state.tr.push(entry.source);
    renderTranslationSettings(); renderMeanings(); save();
  }
  const row = id => document.querySelector("#text .stanza[" + id + "]");
  let r = entry.versionId ? row('data-number="' + entry.number + '"') : row('data-id="' + entry.standardId + '"');
  if (!r && entry.standardId != null) { setVersion("std"); r = row('data-id="' + entry.standardId + '"'); }
  const id = rowNoteId(r) ?? entry.standardId;
  if (id != null) openStanza(id);
  else {
    state.active = null;
    $("#notes").replaceChildren();
    highlight(); save();
    if (r) r.classList.add("search-target");
  }
  if (r) r.scrollIntoView({ block: "center", behavior: "smooth" });
}

function renderSearchResults(resetScroll = false) {
  const query = $("#stanza-search").value.trim(), box = $("#search-results");
  $("#search-panel").classList.toggle("has-query", !!query);
  if (resetScroll) box.scrollTop = 0;
  if (!query) { box.replaceChildren(); $("#search-status").textContent = ""; return; }
  const matches = searchMatches(query);
  $("#search-status").textContent = matches.length + (matches.length === 1 ? " matching result" : " matching results");
  box.innerHTML = matches.length ? "" : '<div class="search-empty">No matching stanzas</div>';
  box.append(...matches.map(entry => {
    const b = Object.assign(document.createElement("button"), { type: "button", className: "search-result " + entry.script, onclick: () => openSearchMatch(entry) });
    const meta = META[entry.source] || [entry.source];
    b.append(
      Object.assign(document.createElement("span"), { className: "search-text", lang: { g: "pa", f: "fa" }[entry.script] || "en", textContent: entry.lines.join("\n") }),
      Object.assign(document.createElement("span"), { className: "search-number", textContent: entry.number }),
      Object.assign(document.createElement("span"), { className: "search-meta", textContent: meta.slice(0, 3).filter(Boolean).join(" · ") }));
    return b;
  }));
}

$("#stanza-search").addEventListener("input", () => renderSearchResults(true));
document.addEventListener("input", e => {             // an edit changes the text: rebuild the index
  if (e.target.closest?.(".ed")) { index = null; if ($("#stanza-search").value.trim()) renderSearchResults(); }
});
