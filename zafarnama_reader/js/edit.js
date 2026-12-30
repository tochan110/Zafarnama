/* Edit mode, for development only: shown when the page is opened from this computer (file:// or localhost).
   Edit (top right) makes translations, Notes and Dictionary text editable; the original text is never editable.
   "+ note" adds a note to the open stanza (Notes) or the open entry (Dictionary). Save (or Cmd/Ctrl+S, or Finish editing)
   writes data/study.js back to the Zafarnama folder in Chrome / Edge (asks for the folder the first time; "Folder…" picks
   another). Other browsers (Safari, Firefox) can't write to a folder, so Save downloads study.js to put in data/ by hand.
   Needs js/study.js loaded first. */

if (location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
let editing = false, dirty = false, dirHandle = null;

/* ---------- controls ---------- */
const button = (id, text, cls) => Object.assign(document.createElement("button"), { id, textContent: text, className: cls || "" });
const bar = Object.assign(document.createElement("div"), { id: "ed-bar" });
const canWrite = typeof window.showDirectoryPicker === "function";
const saveBtn = button("ed-save", canWrite ? "Save" : "Download study.js"), folderBtn = button("ed-folder", "Folder…");
saveBtn.title = canWrite ? "Write data/study.js in the Zafarnama folder (Cmd/Ctrl+S)" : "This browser can't write to a folder: downloads study.js to replace data/study.js";
folderBtn.title = "Choose the Zafarnama folder to save into";
bar.append(Object.assign(document.createElement("span"), { id: "ed-status" }), saveBtn, ...(canWrite ? [folderBtn] : []), button("ed-btn", "Edit"));
$("#nav").append(bar);
const status = t => { $("#ed-status").textContent = t || ""; showSave(); };
function showSave() { saveBtn.hidden = !(editing || dirty); folderBtn.hidden = !editing; saveBtn.disabled = !dirty; bar.classList.toggle("unsaved", dirty); }
const addNote = button("ed-add-note", "+ note", "ed-only"), addWordNote = button("ed-add-wnote", "+ note", "ed-only");
$("#right .ptitle").append(addNote);
$("#word .ptitle").append(addWordNote);

function applyEditMode() {
  document.body.classList.toggle("editing", editing);
  document.querySelectorAll(".ed").forEach(e => { e.contentEditable = editing ? "true" : "false"; });
  addNote.disabled = state.active == null;
  addWordNote.disabled = !state.word;
}
afterRender = applyEditMode;

$("#ed-btn").onclick = async () => {
  editing = !editing;
  $("#ed-btn").textContent = editing ? "Finish editing" : "Edit";
  if (editing) { status(""); applyEditMode(); return; }
  document.activeElement?.blur?.();
  rerender();
  if (dirty) await saveFile(); else status("No changes");
};
saveBtn.onclick = () => { document.activeElement?.blur?.(); saveFile(); };
folderBtn.onclick = async () => {
  try { await folder(true); status("Saving to: " + dirHandle.name); }
  catch (err) { status(err && err.name === "AbortError" ? "" : "Could not open the folder picker here (" + (err && err.name) + ")"); }
};
addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s" && (editing || dirty)) { e.preventDefault(); document.activeElement?.blur?.(); saveFile(); }
});

/* ---------- writing edits into STUDY (data-path = where in STUDY the text lives) ---------- */
const walk = path => path.split(".").map(k => /^\d+$/.test(k) ? +k : k);
function change(path, fn) {
  const ks = walk(path), last = ks.pop();
  fn(ks.reduce((o, k) => o[k], STUDY), last);
  dirty = true; status("Unsaved changes");
}
const setPath = (path, value) => change(path, (o, k) => { o[k] = value; });
const removePath = path => change(path, (o, k) => o.splice(k, 1));
// keep only text and simple emphasis: pasted styling, spans and lists are dropped
const clean = html => html.replace(/<(?!\/?(i|b|em|strong)>)[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
function rerender() {
  renderText();
  if (state.active != null) openStanza(state.active);
  if (state.word) openWord(state.word);                // wordStack is kept, so the ↑ trail survives
}

document.addEventListener("input", e => {
  const el = e.target.closest?.(".ed");
  if (editing && el && el.dataset.path) setPath(el.dataset.path, clean(el.innerHTML));
});
document.addEventListener("paste", e => {            // paste as plain text, never styled HTML
  if (!editing || !e.target.closest?.(".ed")) return;
  e.preventDefault();
  document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
});
document.addEventListener("change", e => {
  if (!editing) return;
  const el = e.target;
  if (el.classList.contains("ed-src")) {              // source keys: "CLAUDE, MAC"
    const keys = el.value.split(/[,\s]+/).filter(Boolean), bad = keys.filter(k => !SOURCES.sources[k] && !ALIAS[k]);
    setPath(el.dataset.path, keys);
    if (bad.length) status("Unknown source key: " + bad.join(", "));
  } else if (el.classList.contains("ed-at")) {        // note anchors: "1:words; 2:words"
    setPath(el.dataset.path, el.value.split(";").map(x => x.trim()).filter(Boolean));
  } else return;
  setTimeout(rerender, 0);                             // change fires on blur: re-render after it
});
document.addEventListener("click", e => {
  const del = e.target.closest?.(".ed-del");
  if (editing && del) { removePath(del.dataset.path); rerender(); }
});
document.addEventListener("keydown", e => {            // Enter ends single-line fields
  const el = e.target.closest?.(".ed");
  if (editing && el && e.key === "Enter" && !el.closest("#notes, .wnotes")) { e.preventDefault(); el.blur(); }
});
function addTo(list, item, reopen, selector) {
  list.push(item); dirty = true; status("Unsaved changes");
  reopen();
  const eds = document.querySelectorAll(selector), last = eds[eds.length - 1];
  if (last) { last.focus(); last.scrollIntoView({ block: "nearest" }); }
}
addNote.onclick = () => { const st = stanza(state.active); if (st) addTo(st.notes ||= [], { text: "", src: [], at: [] }, () => openStanza(state.active), "#notes .ed"); };
addWordNote.onclick = () => { const w = W[state.word]; if (w) addTo(w.d ||= [], { text: "", src: [] }, () => openWord(state.word), "#word-body .wd .ed"); };

/* ---------- saving data/study.js: one entry or stanza per line, in the file's own format ---------- */
// Leave out what the data format fills in: src ["CLAUDE"], empty d, and m / h an edition spelling shares with its base.
function slim(key, value) {
  if (key === "src" && "text" in this && value && value.length === 1 && value[0] === AI) return undefined;   // m, d, notes
  if (key === "wbsrc" && value && value.length === 1 && value[0] === AI) return undefined;
  if (key === "d" && Array.isArray(value) && !value.length) return undefined;
  if ((key === "m" || key === "h") && this.base && W[this.base] && value === W[this.base][key]) return undefined;
  return value;
}
const J = v => JSON.stringify(v, slim);
const serialize = header => header + "const STUDY = {\n\"head\": " + J(STUDY.head) + ",\n\"words\": {\n" +
  Object.entries(W).map(([k, w]) => JSON.stringify(k) + ": " + J(w)).join(",\n") +
  "\n},\n\"stanzas\": [\n" + STUDY.stanzas.map(J).join(",\n") + "\n],\n\"editionNotes\": " + J(STUDY.editionNotes || {}) + "\n};\n";
const FALLBACK_HEADER = "/* Study data: see the format notes at the top of the original data/study.js. */\n";

function idb(mode, fn) {                              // remembers the chosen folder between visits
  return new Promise((res, rej) => {
    const r = indexedDB.open("zafarnama-edit", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kv");
    r.onerror = () => rej(r.error);
    r.onsuccess = () => {
      try { const q = fn(r.result.transaction("kv", mode).objectStore("kv")); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }
      catch (e) { rej(e); }
    };
  });
}
async function folder(pick) {
  if (pick) dirHandle = null;
  else if (!dirHandle) { try { dirHandle = await idb("readonly", s => s.get("dir")); } catch (e) {} }
  if (dirHandle) {
    let p = await dirHandle.queryPermission({ mode: "readwrite" });
    if (p !== "granted") p = await dirHandle.requestPermission({ mode: "readwrite" });
    if (p !== "granted") dirHandle = null;
  }
  if (!dirHandle) {
    dirHandle = await window.showDirectoryPicker({ id: "zafarnama", mode: "readwrite" });
    try { await idb("readwrite", s => s.put(dirHandle, "dir")); } catch (e) {}
  }
  return dirHandle;
}
async function saveFile() {
  if (!dirty) { status("No changes to save"); return; }
  if (canWrite) {
    try {
      status("Choose the Zafarnama folder to save…");
      const dir = await folder();
      await dir.getFileHandle("index.html");                     // check it is the right folder
      const fh = await (await dir.getDirectoryHandle("data")).getFileHandle("study.js");
      const old = await (await fh.getFile()).text();             // keep the file's own header comment
      const i = old.indexOf("const STUDY");
      const w = await fh.createWritable(); await w.write(serialize(i > 0 ? old.slice(0, i) : FALLBACK_HEADER)); await w.close();
      dirty = false; status("Saved to data/study.js"); return;
    } catch (err) {
      if (err && err.name === "AbortError") { status("Not saved (no folder chosen)"); return; }
      if (err && err.name === "NotFoundError") { dirHandle = null; try { await idb("readwrite", s => s.delete("dir")); } catch (e) {} status("That folder has no data/study.js. Pick the Zafarnama folder."); return; }
      console.warn("save to folder failed", err);
    }
  }
  try {                                                // fallback: download, then replace data/study.js by hand
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([serialize(FALLBACK_HEADER)], { type: "text/javascript" })), download: "study.js" });
    document.body.append(a); a.click(); a.remove();
    dirty = false; status("Downloaded study.js (in Downloads): move it into the Zafarnama data folder, replacing data/study.js. For direct saving, open index.html in Chrome or Edge.");
  } catch (e) { status("Saving is not possible in this view. Open index.html from the folder in Chrome or Edge."); }
}
addEventListener("beforeunload", e => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });

applyEditMode(); showSave();
}
