# Zafarnama: translation resources (personal reference)

Downloaded 12 Nov 2026 for personal study. **Not for publishing.** Check the copyright status of each file before anything from it goes on the site.

Filename suffixes:
- no suffix: public domain
- `_COPYRIGHT`: clearly under copyright
- `_UNK_COPYRIGHT`: copyright status unclear

| File | What it is | Status |
|---|---|---|
| `Macauliffe_1909_Zafarnama.txt` | Max Arthur Macauliffe, *The Sikh Religion*, vol. 5 (Oxford, 1909), complete Zafarnama section (English) with the narrative before it. Raw OCR from the University of Toronto scan, archive.org/details/thesikhreligioni05macauoft. OCR errors not corrected. | Public domain |
| `BaniDB_Zafarnama_translations_UNK_COPYRIGHT.txt` | BaniDB API, shabad 12797, line by line: Gurmukhi text plus every translation BaniDB holds (Punjabi `ss` and `bdb`, English `bdb` (157 of 226 lines), Spanish `sn`). BaniDB doesn't name the Punjabi translator. ?? It may be Jaggi (Shabad OS cites Jaggi for Dasam Granth). | Unclear (Punjabi: probably Jaggi ??; English: probably Kohli ??) |
| `BaniDB_Zafarnama_raw_UNK_COPYRIGHT.json` | The same, as the raw API response. | Unclear |
| `SearchGurbani_Zafarnama_English_COPYRIGHT.txt` | SearchGurbani.com, shabad 13397: Gurmukhi, transliteration, English translation, plus the Punjabi teeka, which is the same text as BaniDB's `ss`. The English translator isn't named on the page. ?? Sikh Samridhi uses the same English text. Site states "All rights reserved". | Copyright |
| `SearchGurbani_Zafarnama_raw_COPYRIGHT.json` | The same, as the raw API response. | Copyright |
| `ShabadOS_Zafarnama_Kohli_Jaggi_COPYRIGHT.txt` | Shabad OS Database (npm `@shabados/database` 5.0.0-next.0), section "Zafarnama": Gurmukhi (Das Granthi, SGPC) with Shabad OS's two credited translations, Kohli (English, 226 lines) and Jaggi (Punjabi, 225 lines). | Copyright |
| `SikhiWiki_Full_Zafarnama_UNK_COPYRIGHT.txt` | SikhiWiki "Full Zafarnama": Gurmukhi, romanisation, English. No translator named; no licence shown on the page. | Unclear |
| `SikhsOrg_Zafarnama_English_COPYRIGHT.txt` | Sikhs.org translation page (English). Page states "Copyright © 2011 Sikhs.org. All Rights Reserved." No translator named. | Copyright |
| `Jaggi_Sri_Dasam_Granth_complete_COPYRIGHT.pdf` | Rattan Singh Jaggi, *Sri Dasam Granth* (Gobind Sadan, New Delhi), the PDF that Shabad OS cites. 7.8 MB, complete Dasam Granth. ?? Check whether this PDF includes the Punjabi teeka or only the text. | Copyright (Jaggi d. 2025) |
| `processed_versions/Harpreet_Singh_Zafarnama_Gurmukhi_Farsi.md` | Harpreet Singh, "The Ẓafarnāma: Toward a Critical Edition", *JSPS* 31 (2024): edited Gurmukhi and Persian base text, extracted from the PDF. | Copyright |
| `processed_versions/APNA_Farsi_with_English.md`, `APNA_English.md` | Navtej Sarna, *Zafarnama* (Penguin, 2011), Persian text and English verse, OCR from the APNA PDF. | Copyright |
| `processed_versions/RBSI_Gurmukhi_with_English.md`, `RBSI_Farsi_with_English.md`, `RBSI_English.md` | Surinderjit Singh, *Guru Gobind Singh's Zafarnamah* (Singh Brothers, 2003 ??), Gurmukhi, Persian (provisional) and English verse, OCR from the Rare Book Society of India scan. | Probably copyright |
| *(online, not downloaded)* sridasam.org pages 1389–1394 | Kulbir S. Thind, Sri Dasam Granth in Gurmukhi and Devanagari. The Zafarnama text matches BaniDB exactly apart from spelling marks (checked line by line, 20 Nov 2026). No longer used on the site (Dec 2026): the standard text is BaniDB. | Unclear |

## Who translated what (checked 12 Nov 2026)

- **English used by SearchGurbani, Sikh Samridhi, BaniDB (`en.bdb`) and SikhiWiki's separate page "Zafarnama (English translation)":** all four carry the same English text. It's very likely **Dr Surindar Singh Kohli**, *Sri Dasam Granth Sahib* (Sikh National Heritage Trust, Birmingham, 2003; also Munshiram Manoharlal). Evidence: Shabad OS lists Kohli as its only English Dasam Granth translation (asset DSKO). ?? The text hasn't been checked against the printed book. Kohli died in 2003, so it is under copyright.
- **Punjabi used by BaniDB (`pu.ss`, `pu.bdb`) and SearchGurbani ("teeka"):** the same text on both sites. It's very likely **Dr Rattan Singh Jaggi**, *Sri Dasam Granth* (Gobind Sadan, 2007). Evidence: Shabad OS lists Jaggi as its only Punjabi Dasam Granth translation (asset RSJD). ?? Not yet checked against the Jaggi PDF. BaniDB's own source table only covers the Guru Granth Sahib: there, `ss` means Prof. Sahib Singh's *Darpan*, so the label `ss` does not mean Sahib Singh for the Zafarnama.
- **BaniDB as a whole:** its README credits "BaniDB Volunteers and Partners" (Khalis Foundation) for its own translations. For the Dasam Granth it lists only text sources, not translation sources.
- **SikhiWiki "Full Zafarnama":** a separate explanatory English translation ("Waheguru is perfection personified…"). No translator named. The page history is behind a bot check I can't pass. The same English (and the same introduction) appears in an uncredited Scribd document "Zafarnama With Meanings" and on advocatetanmoy.com. Author unknown. ??
- **Sikhs.org:** an English translation in a "Thou/O Lord" style ("O Master of miracles…"). No translator named. The site was founded by Sandeep Singh Brar (1994), but the page doesn't say he translated it. Author unknown. ??

## Shabad OS comparison (12 Nov 2026)

Shabad OS credits its translations by name, so I compared its Kohli and Jaggi texts with the files above. Your saved BaniDB JSON and SearchGurbani English are byte-for-byte the same as a fresh download (SHA-256 match), so the comparison covers your files.

- **SearchGurbani English = Kohli.** Compared couplet by couplet (SearchGurbani puts the whole couplet on the second line; Shabad OS splits it across both lines): 105 of 111 couplets are identical and 4 differ only in punctuation. The rest are typos on SearchGurbani's side (c14 "turth", c101 "tuuthful", c107 "pplace", an extra "O" in c80, a small character difference in c4) plus a different wording of the first title line. **Confirmed: Kohli.**
- **BaniDB English = Kohli, edited.** 90 couplets are identical and 6 differ only in punctuation. Typos are fixed in both directions (e.g. Shabad OS "Quarn", "prtector"). BaniDB has reworded about 10 couplets: c13, 18, 19 ("ten lakh" → "1,000,000"), 22, 24–28. So BaniDB's English is Kohli's translation revised by BaniDB volunteers, not Kohli verbatim.
- **SearchGurbani Punjabi teeka = Jaggi.** 224 of 226 lines are identical. Shabad OS has no gloss for the opening ੴ line, and SearchGurbani adds "ਸ੍ਰੀ" to line 2. **Confirmed: Jaggi.**
- **BaniDB Punjabi (`ss` and `bdb`, which are identical to each other) = Jaggi with character glitches.** 109 lines are identical. The other 117 differ by one to five characters each: a missing bindi (ਂ) in about 60 lines, a stray kanna (ਾ), or ਰ inserted into ਨ੍ਹ / ੜ੍ਹ. The wording is Jaggi's throughout. The differences look like a font-conversion error on BaniDB's side, not a different translation. **Confirmed: Jaggi (with BaniDB encoding errors).**
- **Lead:** the Shabad OS README cites Piara Singh Padam, *Zafarnama* (6th ed., Singh Brothers, 2013; archive.org/details/ZafarnamaTePanjHorNamae) as a source for the Zafarnama: another Punjabi edition and translation to look at.

## Not downloaded

- **Hindi:** no full Hindi translation is online that I could find. Jaggi's Hindi teeka exists in print only, as far as I know.
- **Randhir Singh, *Shabadarath Dasam Granth Sahib*** (Punjabi University, 1973–97): print only.
- **Harnam Singh Shan, *Gobind Bani Zafarnama Patshahi 10 (Steek)*** (2002): only a catalogue entry on South Asia Commons.
- **Makin, Shackle, Sarna, Fenech:** print only (copyright).
- **sridasam.org** translation pages (linked from SikhiWiki): gone (404).
- **The Macauliffe scan at nvli.in** (the link in the Sources tab): couldn't reach the server. The archive.org copy above is the same book.
