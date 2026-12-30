/* Variations page: one sub-tab per version, Gurmukhi versions on the left half of the tab bar, Persian on the right.
   Couplets are matched to the standard by their std field (editions number and order couplets differently).
   Differences are highlighted against the standard: Gurmukhi against VARIANTS[0] (BaniDB),
   Persian against the first Persian version (Harpreet Singh's critical edition).
   Needs data/sources.js, data/variants.js, js/common.js. */

let currentVariant = store.get("variant") || VARIANTS[0].id;
if (!VARIANTS.some(v => v.id === currentVariant)) currentVariant = VARIANTS[0].id;
const REF = { g: VARIANTS.find(v => v.script === "g"), f: VARIANTS.find(v => v.script === "f") };

// ignore spelling-only differences.
// Gurmukhi: nasal marks, nukta, addak, hyphens, verse numbers, a final linking vowel (ਿ ੁ ੇ)
const normG = t => t.replace(/[ਂੰ਼ੱ\-,]/g, "").replace(/॥[੦-੯]*॥?[੦-੯]*॥?/g, "").replace(/[॥।]/g, "").trim().replace(/[ਿੁੇ]$/, "").replace(/ੋ$/, "ਓ").replace(/ਯ/g, "ਇ");
// Persian: vowel marks, zero-width joiners, punctuation, Arabic/Urdu letter variants
const normF = t => t.replace(/[ً-ْٰ‌‍،.,:]/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک")
  .replace(/[ہۀة]/g, "ه").replace(/ھ/g, "ه").replace(/ں/g, "ن").replace(/ے/g, "ی").replace(/[أإ]/g, "ا").trim();
const NORM = { g: normG, f: normF };

// Compare letters, not words: editions split and join words differently (ਬਖ਼ਸ਼ੋ / ਬਖ਼ਸ਼ ਓ, رضابخش / رضا بخش),
// so both lines are normalised word by word, joined without spaces, and matched letter by letter (longest common subsequence).
// A word is highlighted when any of its letters is not matched, or when the standard has letters missing at its end.
function lineHTML(line, ref, norm) {
  if (ref == null) return line;
  const t = line.split(/(\s+)/), words = t.filter((x, i) => i % 2 === 0);
  const A = [], owner = [];
  words.forEach((w, wi) => { for (const ch of norm(w)) { A.push(ch); owner.push(wi); } });
  const B = [...ref.split(/\s+/).map(norm).join("")], n = A.length, m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const bad = new Array(words.length).fill(false); let i = 0, j = 0;
  while (i < n) {
    if (j < m && A[i] === B[j]) { i++; j++; }
    else if (j < m && dp[i][j + 1] > dp[i + 1][j]) { if (i > 0) bad[owner[i - 1]] = true; j++; }   // letter missing here: mark the word before
    else { bad[owner[i]] = true; i++; }
  }
  let w = 0;
  return t.map((x, k) => k % 2 ? x : (bad[w++] ? '<span class="dv">' + x + "</span>" : x)).join("");
}

function renderVariant() {
  const v = VARIANTS.find(x => x.id === currentVariant), ref = REF[v.script], norm = NORM[v.script];
  store.set("variant", v.id);
  document.querySelectorAll("#var-tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === v.id));
  $("#var-src").innerHTML = srcLinks([v.src]) + (v.note ? '<div class="vnote">' + v.note + "</div>" : "");
  const comparable = ref && v.id !== ref.id;
  const showDiff = $("#var-diff").checked && comparable;
  $("#var-difflabel").textContent = "highlight differences from " + (v.script === "f" ? "Harpreet Singh's Persian" : "the standard text");
  $("#var-diff").parentElement.style.visibility = comparable ? "visible" : "hidden";
  const refBy = {}; if (ref) ref.couplets.forEach(c => { if (c.std) refBy[c.std] = c; });
  const f = v.script === "f";

  $("#var-text").innerHTML =
    (v.head || []).map(h => '<div class="vh' + (f ? " f" : "") + '">' + h + "</div>").join("") +
    v.couplets.map(c => {
      const rc = showDiff && c.std ? refBy[c.std] : null;
      const a = lineHTML(c.a, rc ? rc.a : null, norm), b = lineHTML(c.b, rc ? rc.b : null, norm);
      const differs = rc && (a + b).includes('class="dv"');
      const hasNum = /[੦-੯]/.test(c.b);
      const tag = c.std == null ? "not in the standard text" : c.std !== c.n ? "standard " + c.std : "";
      const mark = (!hasNum || tag) ? '<div class="vn">' + (hasNum ? "" : c.n) + (tag ? (hasNum ? "" : " · ") + tag : "") + "</div>" : "";
      return '<div class="vc' + (f ? " f" : "") + (c.std == null ? " extra" : "") + '"' + (differs ? ' title="' + esc(rc.a + " / " + rc.b) + '"' : "") + ">" +
        '<span class="l">' + a + '</span><span class="l">' + b + "</span>" + mark + "</div>";
    }).join("");
  $("#var-text").scrollTop = 0;
}

const tabBtn = v => '<button data-v="' + v.id + '">' + v.label + "</button>";
$("#var-tabs").innerHTML =
  '<div class="vt-half vt-g"><span class="vt-lab">ਗੁਰਮੁਖੀ</span>' + VARIANTS.filter(v => v.script === "g").map(tabBtn).join("") + "</div>" +
  '<div class="vt-half vt-f"><span class="vt-lab">فارسی</span>' + VARIANTS.filter(v => v.script === "f").map(tabBtn).join("") + "</div>";
document.querySelectorAll("#var-tabs button").forEach(b => b.onclick = () => { currentVariant = b.dataset.v; renderVariant(); });
$("#var-diff").onchange = renderVariant;
renderVariant();
