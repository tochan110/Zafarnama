/* Sources page: numbered list; #src-N in the URL highlights that entry. */

$("#source-list").innerHTML = SRC_KEYS.map(id =>
  '<li id="src-' + srcNum(id) + '"><span class="n">' + srcNum(id) + ".</span><span>" + SOURCES.sources[id] + "</span></li>").join("");

function hitFromHash() {
  document.querySelectorAll("#source-list li.hit").forEach(li => li.classList.remove("hit"));
  const li = location.hash && document.getElementById(location.hash.slice(1));
  if (li) { li.classList.add("hit"); li.scrollIntoView({ block: "center" }); }
}
window.addEventListener("hashchange", hitFromHash);
hitFromHash();
