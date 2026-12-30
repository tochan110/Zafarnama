# Zafarnama Study: Research & Design Strategy

Living reference for building `zafarnama_study.html`. Updated as feedback comes in. Follow these rules when adding stanzas or changing the page.

---

## 0. Governing philosophy

**Everything in the study must serve understanding of the text.** Each note, gloss and comment has to help a reader grasp what a line means, what it is doing, or why it is said this way here, in this letter, to this addressee.

- **Meaning over apparatus.** No side notes on Persian grammar, spelling, transliteration or textual mechanics unless they change or deepen the meaning.
- **Source disagreement is only worth noting when it opens a dimension of meaning.** For example, whether the negatives in stanza 4 describe God or the recipient changes the sense of the couplet. Spelling variants that don't affect meaning are left out.
- **When readings differ, say why** if the reason is known or can reasonably be suggested. Otherwise just state what each reading means.
- **Interesting and relevant beats verified and trivial.** An unverified point that genuinely illuminates the text may be included. Mark it *(unverified; source needed)* and cite it as Claude, so it can be sourced in a later research pass. Points that are neither relevant nor illuminating are cut even if they are verified.
- **Every claim of intent or design** ("deliberate", "pointed", "chosen to") needs a source. If there isn't one, rephrase it as an observation or mark it unverified.
- **Don't assume background knowledge.** If a note refers to a work, person, event or concept (the Shāhnāma, the Bismillah, the Mūl Mantar, a Qurʾanic verse), say in a few words what it is and why it matters here. The reader should not need to open the source to follow the note.
- **Don't narrate the sources.** No "Sarna notes…", "SearchGurbani reads…", "One reviewer…". The citation number already shows who said it. The only exception is an **interpretation** that belongs to a particular person, where naming them matters (e.g. "Fenech reads the letter as…"). In that case name them rather than saying "one reviewer".
- **No redundancy across panels.** Context does not repeat what the Meaning cards already show, and Dictionary does not repeat Context.

---

## 1. Layout

- Plain HTML, plain styling. Layout matters more than decoration.
- Three columns, all resizable by dragging the dividers:
  - **Left:** *Meaning* (top) and *Dictionary* (bottom), split vertically, split resizable.
  - **Centre:** the Zafarnama text, centred. Gurmukhi by default, with a Gurmukhi / فارسی switch at the top right of the centre column.
  - **Right:** *Context*.
- Each panel scrolls inside itself.
- Each panel has a small title: **Meaning**, **Dictionary**, **Context**. No other titles, subtitles, headers or explanatory text anywhere.
- A fixed top bar with three tabs: **Study** (the three columns), **Poetic Analysis** and **Sources** (the numbered source list). Each tab is its own page; the bar is plain links between them. The other editions of the text are chosen in the Study page's settings, not on a separate page.
- **Always dark.** One dark theme, no light mode and no theme switch. Colours live as variables at the top of `css/style.css`; change them there, never inline.

### Files
```
index.html            Study tab
poetics.html          Poetic Analysis tab
sources.html          Sources tab (sources.html#src-N highlights source N)
css/style.css         shared stylesheet (dark; colour variables at the top)
css/shab.css          Study page layout
js/common.js          shared: $, esc, source numbering and labels, cite(), srcLinks(), storage helper, column resizing
js/study.js           Study page: editions, rendering, tooltips, Notes, Dictionary, settings
js/search.js          Study page search
js/edit.js            Study page edit mode (local copies only: file:// or localhost; not on the deployed site)
js/poetics.js         Poetic Analysis page
js/sources.js         Sources page
data/sources.js       SOURCES = {sources, sourceShort, sourceMeta, sourceAlias}
data/study.js         STUDY = {head, words, stanzas}: the standard text, dictionary, notes, translations
data/versions.js      VERSIONS = [...]: the other editions, one per line
data/meter.js         METER: scansion for Poetic Analysis (tools/scan.py)
```
- Each data file starts with a comment describing its fields; read it before editing by hand. One record per line, so git diffs stay readable.
- Leaving out `src` means Claude's own work (`["CLAUDE"]`), shown as **AI**. Edition spellings (entries with `base`) take `m` and `h` from the entry they spell unless they set their own.
- Data files are `.js` assigning one global, not `.json`, so the pages open straight from disk (`file://` cannot fetch JSON).
- Clicking a citation number opens the Sources page at that source. The Study page remembers the open stanza, word and script for the tab, so Back returns to the same place.

### Editions of the text
- The standard text is the SGPC text as given by BaniDB (shabad 12797), in `data/study.js`. Every other Gurmukhi or Persian edition is one line in `data/versions.js` and appears in the Study page's Main text list, Gurmukhi first, then Persian.
- **To add an edition:** add its source to the end of `SOURCES.sources` and a `sourceMeta` entry (`[title, author, year]`) in `data/sources.js`, then add one line to `data/versions.js`. A line of text may be a plain string (each word then opens the dictionary entry with exactly that spelling, if there is one) or a list of units linked to dictionary keys. **To remove one:** delete its line.
- Texts are copied **verbatim**, including the source's own typos and OCR errors, so the record stays faithful.
- **Show Gurmukhi and Persian together** (Main text settings) puts, under each couplet of the chosen text, the same couplet in the text last chosen for the other language. **Show all main texts** stacks every edition (Gurmukhi first, then Persian), each labelled by language and source. Only one of the two can be on. Translations and notes stay once per couplet, and hovering a Persian word shows its breakdown in Persian.
- **Highlight differences** colours words that differ from other editions in the same script, in deeper reds the more editions disagree. Spelling-only differences are ignored.

## 2. Interaction

- **Click anywhere in a stanza's box** → opens that stanza's *Meaning* and *Context* together. No per-stanza icons or buttons.
- **Click a word or phrase unit** → opens only its *Dictionary* entry (Meaning and Context stay as they are).
- Pasting into an edit field always inserts plain text (styling from the page is dropped).
- **Edit** (top right of the Study page; only on a local copy, opened from disk or localhost, and expected to be retired) makes Meaning lines, Context notes and Dictionary fields (POS line, hover meaning, meanings, details, breakdown meanings) editable; the centre text is never editable. In edit mode Context has **+ note** for the open stanza, Meaning has **+ note** for the open stanza (gray bullets under the boxes), and Dictionary has **+ note** for the open entry (added as a detail under it); each note has a source-keys field (e.g. `CLAUDE, MAC`) and a remove button. While editing, the top bar shows **Save** (also Cmd/Ctrl+S), **Folder…** and **Finish editing**; unsaved changes turn the status and Save button clay. In Chrome or Edge, Save writes `data/study.js` straight into the Zafarnama folder (asks for the folder the first time; Folder… picks another). Safari and Firefox can't write to a folder, so there the button reads **Download study.js** and the downloaded file replaces `data/study.js` by hand. Finish editing also saves.
- **Hover a word or phrase unit** → an HTML tooltip appears immediately, always above the word, with the unit's direct meaning on top. For phrase units the breakdown below is drawn as a **tree**: each part sits directly under the part it breaks down, with the word (in the current script) above its meaning, and parts divided by borders, not "|". Part glosses (`h`) should be short enough for that layout.
- Every occurrence of the selected unit is highlighted. It stays highlighted while you drill into its parts.

## 3. Typography

- Interface text (tabs, panel titles, controls) in **Arial**; all panel title bars share one height (`--bar`).
- English content in **Cormorant** (Google Fonts), falling back to Georgia. Cormorant runs small, so English sizes are set ~2px larger than usual.
- Gurmukhi in **Tiro Gurmukhi** (loaded from Google Fonts), including Gurmukhi quoted inside notes.
- Persian script in **Noto Naskh Arabic** (Google Fonts) everywhere, right-to-left; no Nastaliq.

## 4. Sourcing system

- **`??` = needs validation.** Put `??` on any meaning, reading or claim that is Claude's guess or otherwise unconfirmed (e.g. `is, and ??`). It replaces the older "(unverified; source needed)" wording for new work.
- **Claude is not a numbered source** and is not in the Sources list. Claude's contributions are cited as **AI** (hover: not from a published source; verify). In the data the key is still `CLAUDE`.
- **One universal number per source**, the same in every panel. The number comes from the source's position in `SOURCES.sources` (`data/sources.js`). Add new sources at the end so existing numbers don't change.
- A source appears **only once** in the Sources tab. If several pages of one source are cited (e.g. Rekhta dictionary entries), the source is listed once, linking to its home page, and each specific page is a `sourceAlias` entry that shares the parent's number.
- **Citations in Context and Dictionary:** a superscript number `[n]`. The number is a link. Hovering shows the source name. Clicking jumps to the source in the Sources tab, or opens the specific page for an alias such as a Rekhta entry.
- **Citations in Meaning:** each translation is a **light-gray card**, with the source at the foot of the card as **author and title only** (e.g. "Max Arthur Macauliffe, The Sikh Religion"). That name is the link; full details are in the Sources tab.
- Sources that are no longer cited are removed from the list.

## 5. Content rules per panel

### Meaning (sentence-level translation)
- One card per translation.
- Source translations first, then Claude's literal translation last.
- Quote public-domain translations verbatim (e.g. Macauliffe 1909).
- For personal study, Meaning also shows every distinct translation in `resources/`, one card each: Kohli (English, 2003), the Sikhs.org translation (translator unknown ??), the SikhiWiki explanation (translator unknown ??) and Jaggi (Punjabi, 2007). Each card is credited to the original author, work and year, not the website it was copied from. Where copies of the same translation differ, use the one with correct spelling and punctuation. These are under copyright or of unclear status (see Sources): **check before publishing**, and do not republish the online artifact with them.

### Dictionary (word level)
- Word in Gurmukhi and Persian, then the **POS tag: grammatical type + (origin language) only**, e.g. `noun (Arabic)`, `agent stem + conjunction (Persian)`, `compound adjective (Arabic + Persian)`, `noun phrase`. No roots, source verbs, romanisation or notes in the tag: a verb stem is `verb stem (Persian)`, and “present stem of bakhshīdan, to give” goes in the entry's meaning text, never in the tag. Shown as a small gray tag.
- **Meanings** (bold): plain glosses. An attached conjunction is shown as `+ and` (e.g. `devoted to + and`).
- **Dictionary notes** (gray bullets): short, and only when they help understand the word in this text, such as its literal meaning, why it is spelled as it is, or a reading that differs. No metre speculation or comparisons for their own sake. An unconfirmed point is a short `??` note (e.g. `?? why ਸ਼ in ਗੋਸ਼ਤ; verify with sources`).
- **Grouping:** group every compound and fixed phrase: compound nouns and adjectives, iẓāfat phrases, and compound verbs (noun/adjective + light verb, e.g. ਹਮਲਹ ਕਰਦੰਦ, ਜ਼ਖ਼ਮ ਖ਼ੁਰਦ). Nest a phrase inside a larger one when it has its own meaning (ਗੁਲੇ ਲਾਲਹ inside ਗੁਲੇ ਲਾਲਹ ਰੰਗ). A compound verb split by other words (ਕਸਮ … ਖ਼ੁਰਮ, 18) cannot be grouped; its sense goes in the meaning.
- **Literal meaning or word-level translation in bold**, with its source. No "Meaning" label.
- Then free text underneath, with no label, **only if it adds something new to understanding the word in this text**: connotation, resonance, usage that bears on the line. Don't restate the meaning, list how translators rendered it, or note spellings. Many entries need no free text at all. **Anything about the stanza or the letter (variant readings, connections to the Guru's situation, rhetorical role) belongs in Notes, not Dictionary, and Dictionary never points to Notes ("see the notes…").**
- Source glosses first, then Claude's additions.
- No "Stanzas / occurrences" section.

### Word units and breakdowns
- **Group words into one phrase unit when the meaning cannot be broken apart**: iẓāfat phrases (ਕਮਾਲੇ ਕਰਾਮਾਤ, ਐਸ਼ੁ ਅਰਸ਼), agent compounds written as two words (ਰਜ਼ਾ ਬਖ਼ਸ਼, ਅਮਾਂ ਬਖ਼ਸ਼ੋ, ਰੋਜ਼ੀ ਦਿਹੋ, ਖ਼ੂਬੀ ਦਿਹੋ), paired expressions (ਜ਼ਾਹਰ ਜ਼ਹੂਰ, ਹਾਜ਼ਿਰ ਹਜ਼ੂਰ), and object + verb (ਅਤਾ ਮੇ ਦਿਹਦ). A phrase unit is one clickable unit in the text, shown with a dotted underline.
- Words that keep their own meaning stay separate (e.g. ਨ ਸਾਜ਼ੋ = "no" + "gear").
- Every entry has a **hover meaning** (`h`): short and direct.
- **Breakdown list: phrase units only.** A phrase entry lists its words, each clickable to its own entry. Phrases can nest (ਬਖ਼ਸ਼ਿੰਦਏ [ਐਸ਼ੁ ਅਰਸ਼]). A "↑" link returns to the parent.
- **Word-level breakdown goes directly after the direct (bold) translation** as **one editable text line** (`wb`), parts joined by " + " with each part's meaning in brackets, cited once (`wbsrc`): e.g. `ਰਿਹਾ رها (free) + ਕੁਨ کن (doer)`. It is never in the POS line and never in the phrase breakdown list.

### Context (notes)
- **Every note must be about that particular stanza, or at least grounded in it.** No general historical notes about the Zafarnama as a whole (date and place of composition, delivery, the five-part structure, verse counts, manuscript history). Letter-wide facts appear only when a specific word or line of the stanza calls for them, and then tied to that word or line.
- Bulleted list. **No category tags** (historical, religious, etc.). Notes can mix topics.
- Order: notes from sources first (summarised in my own words with a citation, quoting only public-domain text verbatim), then Claude's notes.
- Don't restate the translation (Meaning shows it). Explain what the stanza means and does: its resonances, its role in the letter's argument, the situation it speaks to.
- Good stanza-grounded topics: what a word or image means given the writer's situation and addressee; theological resonance (Qurʾanic and Sufi echoes, parallels in Sikh bani, each explained); readings that genuinely diverge in meaning, and why; the poetic form, when it bears on meaning (explain the reference).

## 6. Claude's contributions

- Cited as source **"Claude"**. The Sources tab notes that these are not from a published source and should be verified.
- Interpretations and speculation are labelled as such in the text ("This is Claude's reading", "Speculative: …").
- **Study text = the BaniDB SGPC text, token for token** (all 111 couplets). sridasam.org (Kulbir S. Thind) is no longer used or cited. Do not mix in spellings from other versions.
- **The Persian-script text is Claude's transcription aligned to that standard text**: one Persian form for every Gurmukhi token, following the standard reading even where another version reads differently (e.g. ਰਿਹਾਕੋ is رهاکو, not رهاکن). It is not taken from a Persian manuscript or edition. Verify it against a printed Persian text (e.g. Sarna 2011, Fenech 2013).
- Stanzas without research yet have empty Meaning and Context and plain (unclickable) words.

## 7. Research workflow (per batch of stanzas)

1. **Text.** Already in place from BaniDB. Look up the other versions in the Variations tab and note in Context any difference that changes the meaning, explaining why.
2. **Translations.** Macauliffe 1909, which is public domain and quoted verbatim. Note how the modern translations read the line, summarised.
3. **Lexicon.** Rekhta Dictionary for glosses (short quotes, cited as aliases of the single Rekhta source). Steingass and the Mahan Kosh are the preferred next sources; they could not be queried from this session.
4. **Context.** Only what bears on the stanza (see §5).
5. **Claude layer.** Literal translation, word notes and stanza-grounded analysis, all marked.
6. **Check.** Every word token resolves to a dictionary entry, every citation resolves to a source, no uncited sources remain, and the page renders without errors in both scripts.

## 8. Copyright

- Verbatim quotation only from public-domain works, plus short dictionary glosses.
- Modern copyrighted translations and studies are paraphrased with a citation in Context. Full modern translations appear only in the Meaning cards, for personal study, and must be cleared before publishing.

## 9. Open items

- Verify the Farsi-script text against a printed Persian edition.
- Add Steingass and Mahan Kosh entries for words currently glossed only by Claude.
- Persian tokens where the standard Gurmukhi is unusual and the transcription is a best guess (check first against a Persian edition):
  - 1b ਰਿਹਾਕੋ رهاکو
  - 8b ਗ਼ਰੀਬੁਲ ਪ੍ਰਸਤੋ ਗ਼ਨੀਮੁਲ غریب الپرست و غنیم الگداز
  - 14b ਕਿਜ਼ਬਗੋਸ਼ਤ کذب‌گوست
  - 20a ਅਮਾਦੰਦ آمدند
  - 25b ਨਜ਼ੋ نزو
  - 33b ਬਜ਼ਾ بزان
  - 57b ਹੁਮਾ همان
  - 58a ਕਾਗੜ کانگڑ
  - 70a ਮਸੌ مشو
  - 85b ਖ਼ਰਾਸ خراس
  - 100a ਕੋਰਊ کور او
- 5a ਜ਼ਬਰਸਤ: zabar ast ("is supreme") vs zabardast ("all-powerful"); find a source for either reading.
- **Base text:** use the BaniDB text of the SGPC Dasam Granth. Check disputed readings against the Anandpur Birh facsimiles (G. S. Mann) and the critical edition when available.
- Re-verify the SikhiWiki copies in the Variations tab against the live page.
- Candidate further versions: a printed Persian-script edition (Fenech 2013, Sarna 2011), and the Anandpur Birh facsimile.

---

## Feedback log

| # | Feedback | Applied |
|---|----------|---------|
| 1 | Three-column plain layout; text centre; Gurmukhi/Farsi switch; notes, sentence and word translation panels; panels scroll and resize; no extra text | Layout §1 |
| 2 | Drop the content/sources divider; sources box light gray | Superseded by #6 |
| 3 | No category tags on notes; notes as bullets | §5 Context |
| 4 | Dictionary: no Stanzas section, no labels; grammar under word; bold literal meaning, then free-text detail | §5 Dictionary |
| 5 | Panel titles: Context, Meaning, Dictionary | §1 |
| 6 | Universal source numbers as links with hover names; fixed nav with Sources tab | §4 |
| 7 | Each source listed once; Rekhta single entry linking home; specific pages linked from panels | §4 |
| 8 | Remove per-stanza icons; click box → Meaning + Context; click word → Dictionary only | §2 |
| 9 | Serif font; Tiro Gurmukhi | §3 |
| 10 | Swap columns: Meaning/Dictionary left, Context right | §1 |
| 11 | Meaning as light-gray cards with full source name at the foot as the link | §4, §5 |
| 12 | Context must be specific to (grounded in) each stanza, not general Zafarnama history | §5 Context |
| 13 | Keep this strategy file and update it with feedback | This file |
| 14 | Group words whose meaning can't be split into phrase units; hover gives direct meaning; click opens Dictionary; layered breakdown of phrases → words → compounds → morphemes | §2, §5 Word units |
| 15 | Governing philosophy: everything must serve understanding of the text. Cut grammar side notes, source comparisons and redundancy; explain references; don't narrate sources; name interpreters; source claims of intent or mark them unverified (unverified but relevant is welcome) | §0 |
| 16 | Dictionary line = part of speech + etymology only, no romanisation | §5 Dictionary |
| 17 | Meaning card source = author + title only | §4 |
| 18 | ~~Word-level breakdowns in the etymology line~~ superseded by #19; breakdown list only for phrase units | §5 Word units |
| 19 | POS line = part of speech + origin only; word-level breakdown sits right after the direct translation | §5 Dictionary, Word units |
| 20 | Stanza-level notes (e.g. the razā/khatā variant) belong in Context; Dictionary holds only word-level meaning and does not cross-reference Context | §5 Dictionary |
| 21 | Variations tab with a sub-tab for each full version of the Zafarnama | §1 Variations |
| 22 | Split into one page per tab with shared CSS/JS and separate data files; always dark mode, no switch | §1 Files |
| 23 | Full text in Study now uses sridasam.org's marked SGPC transcription; Persian script remains aligned by token; unresearched stanzas left blank | §6, §9 |
| 24 | English in Cormorant (Google Fonts) | §3 |
| 25 | Instant HTML tooltip above the word, larger; layered rows for phrases (whole meaning, then one row per level of parts) | §2 |
| 26 | Panel title bars (Meaning, Dictionary, Context, and the centre script bar) use the divider colour as background | §1 |
| 27 | All panel title bars the same height; Arial for interface text (tabs, labels, controls) | §3 |
| 28 | Dictionary groupings and word/phrase meanings for stanzas 6–25 (no Meaning or Context yet); POS line simplified to type + (etymology) for all entries | §5 Dictionary |
| 29 | Tooltip breakdown as an aligned tree: word above meaning for each part, children directly under their parent, borders instead of "\|" | §2 |
| 30 | Edit button on Study page: edit all panel text (not the core text), + note in Context, Finish editing saves data/study.js | §1 Files, §2 |
| 31 | + note in edit mode also for the open Dictionary entry | §2 |
| 32 | Sync check: copy files to the Mac from a fresh, uniquely named folder each time (re-using a path can send a stale copy), then read them back and compare byte for byte | §7 |
| 33 | POS line as gray tag; Claude not a numbered/listed source, cited as "AI"; breakdown as one editable line with meanings in brackets between "+"; Naskh for all Persian | §3, §4, §5 |
| 34 | Dictionary notes (`d`) as gray bullets, below and visually lighter than the bold definitions; in edit mode each definition line has a remove button | §5 Dictionary, §2 |
| 35 | Dictionary header: Gurmukhi and Persian side by side on one line (wrapping only when too long for the panel) | §5 Dictionary |
| 36 | `??` marks anything needing validation. ਅਸਤੁ has its own entry (is, and ??). ਹੁਸਨੁਲ ਜਮਾਲ is one entry, not split into parts: breakdown line ḥusn + al + jamāl, with a note on why the article is written joined to ḥusn | §4, §5 |
| 37 | Same treatment for ਗ਼ਰੀਬੁਲ ਪ੍ਰਸਤੋ, ਗ਼ਨੀਮੁਲ ਗੁਦਾਜ਼, ਨਬੀਉਲ ਕਿਤਾਬ: one entry each, breakdown line with al-, note in the style of Harriet's ਹੁਸਨੁਲ ਜਮਾਲ note. Harriet's own edits are read back from her copy before Claude changes data/study.js | §5, §7 |
| 38 | POS tag = grammatical type + (origin language) only, applied to all entries; conventions from Harriet's edits to stanzas 1–16 written into §5 (meanings with `+ and`, short notes, short `??` flags) | §5 |
| 39 | Dictionary groupings and word/phrase meanings for stanzas 26–45, compounds and compound verbs grouped; edit fields paste plain text | §5, §2 |
| 40 | Meaning for stanzas 1–45: Macauliffe (1909) verbatim, aligned couplet by couplet; Claude's literal translations dropped; an AI `??` card only where another reading changes the sense (4, 5, 18, 23, 24, 43, 45) | §5 Meaning |
| 41 | Meaning boxes hold only unaltered translations by other translators. Everything else (Claude's `??` readings, Harriet's notes) goes in Meaning notes: gray bullets under the boxes, added with + note in edit mode. Claude's seven `??` cards moved into notes | §5 Meaning, §2 |
| 42 | Full texts of every translation that can be scraped go in `resources/` for personal reference, with an index in `resources/README.md`. Suffixes: none = public domain, `_COPYRIGHT` = clearly under copyright, `_UNK_COPYRIGHT` = unclear. Flag copyright before anything from these is published | resources/README.md |
| 43 | Meaning cards for all 111 stanzas: every distinct translation from `resources/` (Kohli, Sikhs.org, SikhiWiki, Jaggi) added alongside Macauliffe. Each is credited to the original author, work and year (unknown translators marked ??). Where copies differ, the correctly spelled one is used: Kohli typos fixed in couplets 14, 80, 101, 107; Jaggi taken from the clean SearchGurbani/Shabad OS copy, not BaniDB's garbled one; BaniDB's revised English is not used because it isn't Kohli's original. Verse numbers dropped. Copyright status is in each Sources entry | §5 Meaning, data/sources.js |
| 44 | New **Poetic Analysis** tab (poetics.html), three columns like Study. Centre: the text. Left: controls; for now two checkboxes: colour syllables (short light blue, long light red) and divide into syllables (no spaces, - between syllables, \| between feet). Verse numbers are never coloured or divided. Right: background on the metre and its use, from the introduction doc. The scansion (data/meter.js) is Claude's working from the Gurmukhi, fitted to ᴗ – – \| ᴗ – – \| ᴗ – – \| ᴗ –, with overlong syllables split long + short: ??. The 13 lines that don't fit as printed are marked ?? | poetics.html, data/meter.js |
| 45 | "Context" panel renamed **Notes**. Each note is a gray block with a side border, not a bullet. Each note names the text it refers to in `at`: `["1:ਕਮਾਲੇ ਕਰਾਮਾਤ", "2:ਰਹੀਮ"]`, i.e. line number, colon, then the exact words. Several entries make several parts; `1:*` is the whole line; `#2` picks a second occurrence. Hovering a note highlights those words in light blue (yellow stays for the selected word). Anchors match the words themselves, so if the core text changes the note shows a red "text anchor not found" warning instead of pointing at the wrong words. Edit mode has a field for it. The 17 existing notes (stanzas 1–5) are anchored | §5 Notes, js/study.js |
| 46 | Word and phrase dictionary finished for stanzas 46–111, so all 111 are keyed (869 entries). Same rules as 1–45: POS = type + (language); iẓāfat phrases, compounds and compound verbs grouped (e.g. ਈਮਾ ਪ੍ਰਸਤੀ, ਕਮਰ ਬਸਤ, ਖ਼ੁਦਾਵੰਦਿ ਦੇਗ਼ੋ). Homographs given their own keys (ਜਾ "place" in 88b/107b, ਮਾਰਾ "to us" ≠ ਮਰਾ, ਦਿਹਦ "gives", ਓ "he"). Short `??` notes on unclear readings (47b ਪਸਤੀ, 50b ਏ, 69b, 75a ਨਗੂੰ, 81a, 89a, 98a, 105b, 107b) and context notes (Kangar, the Brars, Firdausi, deg/tegh, the hill rajas, Akal, the daur/dūr pun). All meanings are Claude's and need checking | §5 Dictionary, data/study.js |
| 47 | Variations: SikhiWiki tabs (Gurmukhi and romanised) dropped; full text stays in `resources/`. Tab bar split: Gurmukhi versions on the left half, Persian on the right. New versions from `resources/processed_versions/`, each labelled author (year): Gurmukhi: Harpreet Singh (2024), Surinderjit Singh (2003 ??); Persian: Harpreet Singh (2024), Navtej Sarna (2011), Surinderjit Singh (2003 ??). Text verbatim, OCR errors included; each tab shows its transcription caveat. Couplets keep the edition's own number and order, matched to the standard by content (`std`): Harpreet Singh reorders 82–83 and 91–93; Surinderjit Singh lacks standard 62–63 and adds two couplets (Timur…Akbar; Sikandar, Sher Shah). Differences are now compared letter by letter, so word splits (ਬਖ਼ਸ਼ੋ / ਬਖ਼ਸ਼ ਓ) don't count; Persian is compared against Harpreet Singh's critical edition. The two English translations (Sarna 2011, Surinderjit Singh) added as Meaning cards: verse numbers and stray OCR lines removed, obvious OCR typos fixed (0→O, a11, Mast€r, …); lines lost in extraction noted with `??` in Meaning notes (13, 14, 94, 96) | variations.html, data/variants.js, §5 Meaning |
| 48 | Variations page dropped (variations.html now redirects to Study; it, js/variations.js and data/variants.js can be deleted). The editions are tabs above the Study text, in one line: ਗੁਰਮੁਖੀ BaniDB, Sikh Samridhi, Harpreet Singh 2024, Surinderjit Singh 2003 ??, then فارسی Harpreet Singh 2024, Navtej Sarna 2011, Surinderjit Singh 2003 ??, Claude (AI) ??. Each edition shows its own couplet order and number (tagged "standard N" where it differs) and opens the matching stanza's Meaning, Notes and Dictionary; note highlights work on every tab. Every word of every edition is mapped to a dictionary entry where possible (data/versions.js): first by matching it letter by letter to the standard line (exact, or a slight spelling variation of the same word, or a joined spelling of a phrase); then, if it isn't in the standard line, by an exact match to any dictionary form. Standalone ਓ is read as "he" at the start of a clause, otherwise "and" ??. Words that match nothing are shown dimmed and have no entry yet; list in `resources/unmapped_words.md` (280 words, many OCR errors). "Highlight differences" moved from Variations to the info line under the tabs | index.html, js/study.js, data/versions.js |
| 49 | The Meaning panel is now **Settings**. Text: one radio per edition (ਗੁਰਮੁਖੀ, then فارسی), each with its source number; replaces the tab bar above the text. The selected edition's transcription caveat and "highlight differences" sit under it. Translations: one checkbox per translator (author, work, year and source number), plus "meaning notes". The checked translations show in the centre directly under each couplet's lines, in source order, each ending in its numbered source link only (no repeated source line); meaning notes follow as gray bullets. Choices are remembered. In edit mode the translations and meaning notes are editable in place; "+ meaning note" is on the Settings title | index.html, js/study.js, §5 Meaning |
| 50 | Every edition opens with the standard title lines (ੴ ਹੁਕਮ ਸਤਿ ॥ ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਹ ॥ ਜ਼ਫ਼ਰਨਾਮਹ ॥ ਸ੍ਰੀ ਮੁਖਵਾਕ ਪਾਤਿਸਾਹੀ ੧੦ ॥; Persian tabs use their Persian form). Harpreet Singh's edition note dropped. Meaning notes merged into Notes (the 15 existing ones are now notes without a text anchor); the meaning-notes setting and "+ meaning note" button are gone, so translations stand alone under the text, separated by a short centred rule. Settings section titles (Text, Translations) are gray title bars like the panel titles | js/study.js, data/study.js |
| 51 | Clicking a word no longer highlights it (the Dictionary shows it). Hovering a note now highlights its words in yellow (the old selected-word colour), and the note's side border turns gold. Settings section titles: black background with border lines, so they don't blend with the gray panel titles | css/style.css |
| 52 | Sikh Samridhi and Claude (AI) dropped from the text options in Settings. Claude's Persian transcription stays in data/study.js, where it supplies the Persian forms in the Dictionary | js/study.js, data/versions.js |
| 53 | Text choice is one dropdown (ਗੁਰਮੁਖੀ and فارسی groups), with the chosen edition's numbered source link and caveat under it. "Highlight differences" (off by default, works on every edition) shades each word red by how many of the other editions in the same script differ from it there: one = light, two = darker (Gurmukhi: BaniDB, Harpreet Singh, Surinderjit Singh; Persian: Harpreet Singh, Sarna, Surinderjit Singh). Editions are compared couplet by couplet through the standard stanza, letter by letter so word splits don't count. A hovered note's yellow wins over the red | js/study.js, css/style.css |
| 54 | Differences are shown by colouring the text red (pale = one other edition differs, bright = two), not by a background highlight | css/style.css |
| 55 | Two more Gurmukhi texts as Settings options. **Kulbir S. Thind (sridasam.org)**: pulled from pages 1389–1394 and checked line by line against the live pages; it is the same SGPC text as BaniDB, differing only in spelling marks (nasal ਂ, ਕ਼ for qāf), so it is shown but not counted in the differences. **SikhiWiki** (back from the old Variations page): its own readings and some typos; 22 words with no dictionary entry (in resources/unmapped_words.md). No further machine-readable Persian text was found online: the archive.org Persian scans need OCR (Tesseract output there is unusable), and Jaggi's Dasam Granth PDF is copy-protected with a legacy font | data/versions.js, data/sources.js |
| 56 | SikhiWiki dropped again from the text options. Kulbir S. Thind (sridasam.org) moved to the bottom of the Gurmukhi group; every word already linked to the dictionary. It stays out of the difference count because its words are identical to BaniDB | data/versions.js |
| 57 | Supersedes the text-choice part of 55–56: sridasam.org supplies the standard Gurmukhi text, including its extra spelling marks. Its separate option was removed; BaniDB remains in Sources. Note anchors were updated to the new spellings. Every mapped word or phrase has a dashed underline, and translations are centred. Hovered note text uses a light clay red background without changing its ink colour | data/study.js, data/versions.js, js/study.js, css/shab.css |
| 58 | Code clean-up before GitHub Pages deployment, all behaviour kept. Removed dead code and styles from the merged Variations page (variants.js, variations.html, js/variations.js, the old redirect and the themes mock-ups are no longer used; delete them by hand). Data slimmed: Claude-only citations are implied when `src` is left out, edition spellings inherit meanings from their base entry, and editions are stored compactly: study.js 897 → 499 KB, versions.js 345 → 220 KB. Edition labels now come from `sourceMeta` (Surinderjit Singh's year shows as 2003 ??). 30 dictionary entries gained the Persian headword the text already supplies. Search moved to js/search.js; edit mode loads only on local copies. Off-screen couplets skip layout, so re-rendering is about 1.4–2.5× faster, and the couplet at the top of the view stays in place when settings change | all js/, css/, data/ |
| 59 | Study page centre: the girih pattern is gone everywhere; the ground is plain dark between the gold rules. The title lines sit on the same plain paper as the couplets, in dark ink (top line in the couplet-number red) | css/shab.css |
| 60 | Dictionary rule: an entry is a base word or its inflected form, never a word fused with another word or a clitic. A phrase breakdown splits such forms into their words, e.g. ਕਮਾਲੇ ਕਰਾਮਾਤ → ਕਮਾਲ + ਏ + ਕਰਾਮਾਤ. New entry `izafat` (ਏ / ـِ, “of”); `kamal` is now the base ਕਮਾਲ. The other fused forms (ਓ “and”, ਅਸਤ “is”, iẓāfat, al-, prepositions, pronouns) are still to do | data/study.js |
| 61 | Stanzas 1–30 of the standard text: every word built from more than one piece now breaks down into its pieces in the hover tree and Dictionary. Fused separate words (ਓ “and”, ਅਸਤ “is”, the iẓāfat “of”, Arabic ਉਲ “of the”, prepositions, pronouns) are split out of phrases, so a phrase lists its words (ਗ਼ਰੀਬੁਲ ਪ੍ਰਸਤੋ → ਗ਼ਰੀਬ + ਉਲ + ਪ੍ਰਸਤ + ਓ). Prefixes, suffixes and endings stay with their word and show as its own breakdown (ਬਖ਼ਸ਼ਿੰਦ → ਬਖ਼ਸ਼ + ਇੰਦ, ਬੇਖ਼ਬਰ → ਬੇ + ਖ਼ਬਰ, indefinite ਕਸੇ → ਕਸ + ਏ). 67 new entries for the stems and endings (all Claude’s, cited as AI). A part can show its own spelling (`{key, g, f}`), so one iẓāfat entry serves ਇ, ਏ and ਉ. Breakdown lines (wb) were replaced by the parts. Two etymologies differ from the old breakdown line: ਪਰਵਰਦਿਗਾਰ = ਪਰਵਰਦ (past stem) + ਗਾਰ; ਲਾਚਾਰਗੀ = ਲਾਚਾਰ + ਗੀ. Open: nayārad (brings / dares ??), ਐਸ਼ੁ read as iẓāfat, ਅਸਤੁ “and” ?? | data/study.js, js/study.js |
| 62 | POS tags of the new stem entries cut back to the category: `verb stem (Persian)`, `article (Arabic)`, `particle (Persian)`. The source verb (“present stem of bakhshīdan, to give, to forgive”) moved into the meaning text. Rule restated in §5 Dictionary | data/study.js |
| 63 | Edit mode got an explicit **Save** button (and Cmd/Ctrl+S) plus **Folder…** to choose where to save; before, saving only happened silently on Finish editing. In browsers without folder access (Safari, Firefox) the button says Download study.js | js/edit.js, css/shab.css |
| 64 | Supersedes 23 and 57: the standard text is BaniDB again and sridasam.org (Kulbir S. Thind) is dropped as a source. 102 of 1,255 words differ, only in spelling marks: BaniDB has no ਕ਼ dot for qāf (ਕਸਮ, ਕੁਰਾਂ), drops the nasal ਂ after final ā (ਯਜ਼ਦਾ, ਜ਼ੁਬਾ, ਜਾ), and has ਸ੍ਰਯਾਹਪੋਸ਼, ਨ੍ਰਯਾਮਦ, ਕਾਗੜ, ਬਿਮਾਦਅਸਤੁ, ਦਰੇਗਾ. Note anchors and “Edition spelling of …” notes follow the new spellings; THIND citations became BANIDB where BaniDB has the same spelling. 18 units whose dictionary entries spell the word the old way were left unlinked (gray) for review | data/*.js, js/study.js, js/search.js |
| 65 | Dictionary spellings brought into line with BaniDB and the 18 gray units relinked: part spellings ਕਉਲ, ਸ੍ਰਯਾਹ, ਆ (in ਜ਼ਾ); breakdown lines ਵਜ਼ਾ, ਅਜ਼ਾ, ਹਰਾ, ਬਰਾ, ਬਜਾ, ਬਿਮਾਦਅਸਤੁ; ਨ੍ਰਯਾਮਦ (with a ?? note on the ਰ). Edition-reading entries that other editions still spell the old way (ਰਾਜ਼ਕ਼, ਕ਼ੁਰਾਂ, ਕ਼ਸਮਿ, ਸ਼ੁਮਾਂ) were kept; the standard words now link to new BaniDB spellings (ਰਾਜ਼ਕ, ਕੁਰਾ, ਕਸਮਿ) or to the base ਸ਼ੁਮਾ, and ਕਉਲੇ to the existing ਕਉਲੇ entry. The Thind-only ਕ਼ਉਲੇ entry was removed | data/study.js |
| 66 | Main text settings: two checkboxes, show Gurmukhi and Persian together (the chosen text plus the last-chosen text in the other language) and show all main texts (every edition under each couplet, labelled). The choice is remembered | js/study.js, css/shab.css |
| 67 | Word breakdowns extended to stanzas 31–111 with the rules of 61: 126 words split, 64 new stem and ending entries (e.g. -ēm “we are”, -am “I am / I have”, -and “they”, -ī “you”, ma- “do not”, -hā plural, -āna, -zār, -var, -bān), 92 phrases relisted word by word. Fixed along the way: phrases where a word carries an iẓāfat that its entry does not (ਖ਼ੁਦਾਵੰਦਿ, ਜ਼ਖ਼ਮਿ, ਯਜ਼ਦਾਨਿ, ਮਰਦਿ, ਮਰਦਾਨਿ, ਕਸਮੇ, ਕਉਲੇ), ਬਰ shown as ਬਾਰ in four phrases, ਕੁਰਾ spellings, and three words linked to an entry with an iẓāfat they lack (81 ਹਜ਼ਰਤ, 81 ਰੋਜ਼, 89 ਸ਼ਾਹਾਨ). Open ??: ਕੈਬਰ, ਨਯਮ, ਆਮਦੇ, ਖ਼ੁਸ਼ਸ਼; ਹਾ ਇ ਹੂ and the past conditionals (ਦੀਦਮੇ, ਬਖ਼ਸ਼ੀਦਮੇ) left whole | data/study.js |
