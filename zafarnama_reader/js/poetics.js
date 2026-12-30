/* Poetic Analysis tab: the text with optional syllable colouring and division (data/meter.js). */

const GUR = "੦੧੨੩੪੫੬੭੮੯";
const gurNum = n => String(n).replace(/\d/g, d => GUR[d]);
const opt = Object.assign({ color: false, divide: false }, store.get("poetics") || {});

/* one line -> html. Numbers (॥ ॥) are never coloured or divided. */
function lineHTML(r) {
  const t = r.t, seg = r.seg;
  if (!seg) {   // doesn't scan as printed: plain text
    return wordsOf(r).join(" ") + ' <span class="noscan" title="No reading of this line as printed fits the metre">??</span>';
  }
  const cls = w => opt.color ? ' class="syl-' + w + '"' : "";
  if (opt.divide) {
    return seg.map((s, k) => '<span' + cls(s[2]) + ">" + t.slice(s[0], s[1]) + "</span>" +
      (k === seg.length - 1 ? "" : k % 3 === 2 ? '<span class="foot">|</span>' : '<span class="dash">-</span>')).join("");
  }
  // keep the words and spaces; colour each letter by the beat it belongs to
  const starts = [0].concat(r.wb), out = [];
  starts.forEach((ws, wi) => {
    const we = wi + 1 < starts.length ? starts[wi + 1] : t.length;
    let html = "";
    seg.forEach(s => {
      const a = Math.max(s[0], ws), b = Math.min(s[1], we);
      if (a < b) html += "<span" + cls(s[2]) + ">" + t.slice(a, b) + "</span>";
    });
    out.push(html);
  });
  return out.join(" ");
}
const wordsOf = r => { const st = [0].concat(r.wb, [r.t.length]); return st.slice(0, -1).map((a, i) => r.t.slice(a, st[i + 1])); };

function render() {
  const box = $("#text"), y = box.scrollTop;
  box.innerHTML = Object.keys(METER).map(id => {
    const lines = METER[id];
    return '<div class="stanza"><div class="body g" lang="pa">' + lines.map((r, i) =>
      '<span class="line">' + lineHTML(r) + ' <span class="num">' + (i === lines.length - 1 ? "॥" + gurNum(id) + "॥" : "॥") + "</span></span>").join("") +
      "</div></div>";
  }).join("");
  box.classList.toggle("divided", opt.divide);
  box.scrollTop = y;
}

["color", "divide"].forEach(k => {
  const el = $("#opt-" + k);
  el.checked = opt[k];
  el.onchange = () => { opt[k] = el.checked; store.set("poetics", opt); render(); };
});
render();
