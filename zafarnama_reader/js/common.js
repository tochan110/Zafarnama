/* Shared by every page: helpers, source numbering and citation links, resizable columns.
   Needs data/sources.js loaded first. */

const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/"/g, "&quot;");

/* ---------- sources ---------- */
const AI = "CLAUDE";                                          // shared key for AI contributions
const SRC_KEYS = Object.keys(SOURCES.sources).filter(k => k !== AI);   // order = universal number
const ALIAS = SOURCES.sourceAlias || {};
const META = SOURCES.sourceMeta || {};
const srcNum = id => SRC_KEYS.indexOf(ALIAS[id] ? ALIAS[id].to : id) + 1;
const srcHref = id => (/sources\.html$/.test(location.pathname) ? "" : "sources.html") + "#src-" + srcNum(id);
const srcOf = x => x.src || [AI];                             // the default for unsourced editorial material
const srcLabel = id => META[id] ? META[id][3] || META[id][1] + " " + META[id][2] : id;   // "author year"

/* plain author + title, for tooltips and lists */
function srcPlain(id) {
  if (ALIAS[id]) return esc(ALIAS[id].name);
  if (SOURCES.sourceShort && SOURCES.sourceShort[id]) return esc(SOURCES.sourceShort[id]);
  const d = document.createElement("div");
  d.innerHTML = SOURCES.sources[id] || id;
  d.querySelectorAll("a").forEach(a => a.remove());
  return esc(d.textContent.replace(/\s*[,.:]?\s*$/, "").replace(/\s+/g, " ").trim());
}

const sortSrc = ids => [...new Set(ids || [])].sort((x, y) => (x === AI) - (y === AI) || srcNum(x) - srcNum(y));
const AI_LINK = '<span class="cite ai" title="AI editorial contribution">AI</span>';
const srcLink = (id, text, title) => id === AI ? AI_LINK : ALIAS[id]
  ? '<a class="cite ext" href="' + ALIAS[id].url + '" target="_blank"' + title + ">" + text + "</a>"
  : '<a class="cite" href="' + srcHref(id) + '"' + title + ">" + text + "</a>";

/* superscript number links: [1, 8] */
const cite = ids => ids && ids.length
  ? "<sup>[" + sortSrc(ids).map(id => srcLink(id, srcNum(id), ' title="' + srcPlain(id) + '"')).join(", ") + "]</sup>" : "";

/* full "N. Author, Title" links */
const srcLinks = ids => sortSrc(ids).map(id => srcLink(id, srcNum(id) + ". " + srcPlain(id), "")).join("<br>");

/* ---------- small persistence helper (per tab); storage can fail on file:// in some browsers ---------- */
const store = {
  get(k) { try { return JSON.parse(sessionStorage.getItem("zf:" + k)); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem("zf:" + k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- resizable columns: drag a .gutter-x to resize the column before (data-target="prev") or after it ---------- */
document.querySelectorAll(".gutter-x").forEach(g => g.addEventListener("pointerdown", e => {
  e.preventDefault();
  const prev = g.dataset.target === "prev", target = prev ? g.previousElementSibling : g.nextElementSibling;
  const limit = g.parentElement.getBoundingClientRect().width - 400;
  const start = e.clientX, startSize = target.getBoundingClientRect().width;
  g.setPointerCapture(e.pointerId);
  g.classList.add("dragging"); document.body.classList.add("resizing");
  const move = ev => { target.style.width = Math.max(140, Math.min(limit, startSize + (prev ? 1 : -1) * (ev.clientX - start))) + "px"; };
  const up = () => {
    g.classList.remove("dragging"); document.body.classList.remove("resizing");
    g.removeEventListener("pointermove", move); g.removeEventListener("pointerup", up);
  };
  g.addEventListener("pointermove", move);
  g.addEventListener("pointerup", up);
}));
