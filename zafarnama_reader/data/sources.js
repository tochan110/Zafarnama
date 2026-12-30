/* Sources. Order of keys in SOURCES.sources = universal citation number; add new sources at the END.
   sourceShort : author + title (Meaning cards, hover)
   sourceMeta  : [title, author, year, label?] for texts and translations: search results show "title · author · year",
                 the Main text list shows label, or "author year" when there is no label
   sourceAlias : specific pages of a source (share its number) */
const SOURCES = {
  "sources": {
    "MAC": "Max Arthur Macauliffe, <i>The Sikh Religion: Its Gurus, Sacred Writings and Authors</i>, vol. 5 (Oxford: Clarendon Press, 1909), \"Zafarnama (The Guru's Epistle to Aurangzeb)\", p. 201 ff. Public domain. <a href=\"https://digicoll.lib.berkeley.edu/record/285811/files/991039052959706532_C081014764.pdf#page=209\" target=\"_blank\">scan</a>",
    "SG": "SearchGurbani.com, Sri Dasam Granth Sahib, Zafarnama (Gurmukhi text, transliteration, English translation). <a href=\"https://www.searchgurbani.com/dasam-granth/shabad/13397/line/2\" target=\"_blank\">link</a>",
    "SW": "SikhiWiki, \"Full Zafarnama\" (Gurmukhi text, romanisation, English explanation). <a href=\"https://www.sikhiwiki.org/index.php/Full_Zafarnama\" target=\"_blank\">link</a>",
    "ESK": "Harbans Singh (ed.), <i>The Encyclopaedia of Sikhism</i> (Punjabi University, Patiala). <a href=\"https://eos.learnpunjabi.org/ZAFARNAMAH.html\" target=\"_blank\">Jīt Singh Sītal, “Zafarnāmah”</a>. Other entries are linked at the passages cited.",
    "FEN": "Louis E. Fenech, <i>The Sikh Ẓafar-nāmah of Guru Gobind Singh: A Discursive Blade in the Heart of the Mughal Empire</i> (Oxford University Press, 2013), especially chapter 3 on the poem’s literary models. <a href=\"https://academic.oup.com/book/12104\" target=\"_blank\">Oxford edition</a>",
    "SARNA": "Navtej Sarna (tr.), <i>Zafarnama</i> (New Delhi: Penguin, 2011): Persian text and English verse translation; also the publisher's description and translator's note. Persian and English taken from the copy hosted by APNA (Academy of the Punjab in North America), extracted by OCR: errors possible ??. <a href=\"https://apnaorg.com/books/english/zafarnama/zafarnama.pdf\" target=\"_blank\">APNA PDF</a>, <a href=\"https://www.goodreads.com/book/show/6308262\" target=\"_blank\">description</a>, <a href=\"https://www.exoticindia.com/book/details/zafarnama-guru-gobind-singh-persian-text-transliteration-and-translation-nac157\" target=\"_blank\">translator's note</a>. <b>Copyright:</b> in copyright; permission needed before publishing.",
    "IMM": "Indian Masterminds, book review: \"Zafarnama: Guru Gobind Singh's moral victory over Aurangzeb\". <a href=\"https://indianmasterminds.com/book-reviews/zafarnama-guru-gobind-singh-moral-victory-over-aurangzeb-188028/\" target=\"_blank\">link</a>",
    "REKHTA": "Rekhta Dictionary (Urdu–Hindi–English). <a href=\"https://www.rekhtadictionary.com\" target=\"_blank\">rekhtadictionary.com</a>",
    "CLAUDE": "AI contributions include original editorial observations, glosses and a Gurmukhi-based Persian transcription. The transcription is attributed to Claude.",
    "BANIDB": "BaniDB (Khalis Foundation), Dasam Bani, shabad 12797 \"Zafarnamah\" (standard Dasam Granth text, pages 1389 ff.). <a href=\"https://api.banidb.com/v2/shabads/12797\" target=\"_blank\">data</a>",
    "SS": "Sikh Samridhi, Sri Dasam Granth, pages 1389–1396 (Gurmukhi text). <a href=\"https://sikhsamridhi.com/en/literature/dasam-granth/1389\" target=\"_blank\">link</a>",
    "KOHLI": "Surindar Singh Kohli (tr.), <i>Sri Dasam Granth Sahib</i> (Birmingham: Sikh National Heritage Trust, 2003; also Munshiram Manoharlal), English translation. Text taken from SearchGurbani.com, where it is uncredited; matched line by line against Shabad OS, which credits Kohli (asset DSKO). Four typos corrected from Shabad OS and BaniDB readings (couplets 14, 80, 101, 107); verse numbers removed. <b>Copyright:</b> in copyright (Kohli d. 2003); permission needed before publishing.",
    "SORG": "Translator unknown ??, English verse translation of the Zafarnama, published on Sikhs.org (page dated 2011; site founded by Sandeep Singh Brar, who is not named as translator). Couplet numbers removed. <b>Copyright:</b> the site claims all rights reserved; author unknown.",
    "SWT": "Translator unknown ??, English explanatory translation of the Zafarnama, published on SikhiWiki \"Full Zafarnama\" (page last edited 2019); the same text appears uncredited in \"Zafarnama With Meanings\" on Scribd. <b>Copyright:</b> unclear.",
    "JAGGI": "Rattan Singh Jaggi, <i>Sri Dasam Granth</i> (New Delhi: Gobind Sadan, 2007), Punjabi commentary (teeka). Text taken from SearchGurbani.com, where it is uncredited; matched line by line against Shabad OS, which credits Jaggi (asset RSJD). Verse numbers removed. ?? Year: the Gobind Sadan PDF is dated 2007; the commentary may first appear in Jaggi and Jaggi, <i>Shri Dasam-Granth Sahib: Text-Editing and Commentary</i> (1999). <b>Copyright:</b> in copyright (Jaggi d. 2025); permission needed before publishing.",
    "HSINGH": "Harpreet Singh, \"The Ẓafarnāma: Toward a Critical Edition\", <i>Journal of Sikh and Punjab Studies</i> 31 (2024): 275 ff. Edited Gurmukhi and Persian base text, established from eleven manuscripts. The article describes a larger study of thirty-eight witnesses. Extracted from the PDF (Gurmukhi by OCR): errors possible ??. <a href=\"https://giss.org/jsps_vol_31/12-singh.pdf\" target=\"_blank\">PDF</a>. <b>Copyright:</b> in copyright; permission needed before publishing.",
    "SURJ": "Surinderjit Singh (tr.), <i>Guru Gobind Singh's Zafarnamah: Transliteration and Poetical Rendering in English</i> (Amritsar: Singh Brothers, ?? 2003): Gurmukhi and Persian text with English verse translation. ?? Year: not printed in the scanned copy; 2003 is from one catalogue listing. Text from the Rare Book Society of India scan, by OCR; the Persian is a provisional reading. This edition lacks standard couplets 62–63 and adds two (Timur, Babar, Humayun, Akbar; Sikandar, Sher Shah) after standard 107. <a href=\"https://www.rarebooksocietyofindia.org/book_archive/196174216674_10154207347961675.pdf\" target=\"_blank\">scan</a>. <b>Copyright:</b> probably in copyright; permission needed before publishing.",
    "QURAN": "Qur’an, Arabic text and parallel English translations. Quranic Arabic Corpus, University of Leeds. <a href=\"https://corpus.quran.com/translation.jsp?chapter=16&amp;verse=91\" target=\"_blank\">Sūrat al-Naḥl, verse 91</a>",
    "SGGS": "<i>Sri Guru Granth Sahib</i>, Gurmukhi text with parallel translations, SriGranth.org. <a href=\"https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&amp;Param=62\" target=\"_blank\">Ang 62</a> and <a href=\"https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&amp;Param=286\" target=\"_blank\">ang 286</a>",
    "HISTORY": "J. S. Grewal and Irfan Habib (eds.), <i>Sikh History from Persian Sources</i> (Tulika for the Indian History Congress, 2001). Includes Irfan Habib’s translation of documents from Inayatullah Khan’s <i>Aḥkām-i ʿĀlamgīrī</i>. <a href=\"https://apnaorg.com/books/english/sikh-history-from-persian-sources/sikh-history-from-persian-sources.pdf#page=110\" target=\"_blank\">Documents II–IV, pp. 97–99</a>",
    "GREWAL_BOOK": "J. S. Grewal, “Zafarnāma: Declaration of Moral Victory,” in <i>Sikh Ideology, Polity and Social Order</i> (Manohar, 2007), pp. 96–100. <a href=\"https://apnaorg.com/books/english/2025-Jan/17-History-Sikh%20Ideology%2C%20Polity%20and%20Social%20Order-J%20S%20Grewal/History-Sikh%20Ideology%2C%20Polity%20and%20Social%20Order-J%20S%20Grewal.pdf#page=88\" target=\"_blank\">Chapter</a>",
    "BUSTAN": "Saʿdi of Shiraz, <i>Būstān</i>, book 1, section 33 (counsel on war and peace). <a href=\"https://ganjoor.net/saadi/boostan/bab1/sh33\" target=\"_blank\">Persian text on Ganjoor</a>",
    "ADMIN": "Indira Gandhi National Open University, “Mughal Administration: Central, Provincial and Local,” EHI-04, unit 14, particularly sections 14.3.4 and 14.4.2–3. <a href=\"https://egyankosh.ac.in/handle/123456789/20236\" target=\"_blank\">University repository</a>",
    "HUMA": "Carlo Saccone, “Humā,” <i>Encyclopaedia of Islam, THREE</i> (Brill). <a href=\"https://doi.org/10.1163/1573-3912_ei3_COM_30551\" target=\"_blank\">Article</a>",
    "LAWFORMS": "University of Exeter, <i>Lawforms: Digitised Legal Documents from the Indo-Persian World</i>. “Document Features,” especially the seal, endorsements and clerical notes on a 1692 farmān of Aurangzeb. <a href=\"https://lawforms.exeter.ac.uk/docfeatures.html\" target=\"_blank\">Annotated examples</a>",
    "NECKLACE": "Franklin Lewis and Sunil Sharma (eds.), <i>The Necklace of the Pleiades</i> (Amsterdam University Press, 2010). <a href=\"https://www.cambridge.org/core/books/abs/necklace-of-the-pleiades/introduction/27926B5604E68ED76DC5976779E72E59\" target=\"_blank\">Introduction, pp. 1–6</a>. <a href=\"https://www.cambridge.org/core/books/abs/necklace-of-the-pleiades/my-heart-is-the-ball-your-lock-the-polostick-development-of-the-ball-and-polostick-metaphors-in-classical-persian-poetry/012C6B1B85FB7DC38AE2B787492486DF\" target=\"_blank\">Asghar Seyed-Gohrab on the polo image, p. 188</a>",
    "BASMALA": "Philippe Gignoux and Hamid Algar, “Besmellāh,” <i>Encyclopaedia Iranica</i>, vol. IV, fasc. 2 (1989), pp. 172–174. <a href=\"https://www.iranicaonline.org/articles/besmellah-islamic-formula-meaning-in-the-name-of-god-more-fully-besmellah-al-rahman-al-rahim-in-the-name-of-god-t/\" target=\"_blank\">Article</a>"
  },
  "sourceShort": {
    "MAC": "Max Arthur Macauliffe, The Sikh Religion (1909)",
    "SG": "SearchGurbani, Sri Dasam Granth Sahib",
    "SW": "SikhiWiki, Full Zafarnama",
    "ESK": "Harbans Singh (ed.), The Encyclopaedia of Sikhism",
    "FEN": "Louis E. Fenech, The Sikh Ẓafar-nāmah of Guru Gobind Singh",
    "SARNA": "Navtej Sarna, Zafarnama (2011)",
    "IMM": "Indian Masterminds, review of Sarna's Zafarnama",
    "REKHTA": "Rekhta Dictionary",
    "CLAUDE": "AI editorial contribution",
    "BANIDB": "BaniDB, Dasam Bani: Zafarnamah",
    "SS": "Sikh Samridhi, Sri Dasam Granth",
    "KOHLI": "Surindar Singh Kohli, Sri Dasam Granth Sahib (2003)",
    "SORG": "Translator unknown ??, English translation (by 2011)",
    "SWT": "Translator unknown ??, English explanation (by 2019)",
    "JAGGI": "Rattan Singh Jaggi, Sri Dasam Granth (2007)",
    "HSINGH": "Harpreet Singh, The Ẓafarnāma: Toward a Critical Edition (2024)",
    "SURJ": "Surinderjit Singh, Guru Gobind Singh's Zafarnamah (2003 ??)",
    "QURAN": "Qur’an, Quranic Arabic Corpus",
    "SGGS": "Sri Guru Granth Sahib",
    "HISTORY": "Grewal and Habib (eds.), Sikh History from Persian Sources",
    "GREWAL_BOOK": "J. S. Grewal, Zafarnāma: Declaration of Moral Victory",
    "BUSTAN": "Saʿdi, Būstān, book 1, section 33",
    "ADMIN": "IGNOU, Mughal Administration, §§14.3.4 and 14.4.2–3",
    "HUMA": "Carlo Saccone, Humā, Encyclopaedia of Islam",
    "LAWFORMS": "University of Exeter, Lawforms, Document Features",
    "NECKLACE": "Lewis and Sharma (eds.), The Necklace of the Pleiades",
    "BASMALA": "Gignoux and Algar, Besmellāh"
  },
  "sourceMeta": {
    "CLAUDE": ["Gurmukhi-based transcription", "Claude", "n.d."],
    "BANIDB": ["Sri Dasam Granth (SGPC text)", "BaniDB", "n.d.", "BaniDB"],
    "HSINGH": ["Critical edition", "Harpreet Singh", "2024"],
    "SURJ":   ["Zafarnamah", "Surinderjit Singh", "2003 ??"],
    "MAC":    ["The Sikh Religion", "Max Arthur Macauliffe", "1909"],
    "KOHLI":  ["Sri Dasam Granth Sahib", "Surindar Singh Kohli", "2003"],
    "SORG":   ["Sikhs.org", "Translator unknown", "2011?"],
    "SWT":    ["SikhiWiki", "Translator unknown", "2019?"],
    "JAGGI":  ["Sri Dasam Granth", "Rattan Singh Jaggi", "2007?"],
    "SARNA":  ["Zafarnama", "Navtej Sarna", "2011"]
  },
  "sourceAlias": {
    "R_KARAMAT": {
      "to": "REKHTA",
      "url": "https://www.rekhtadictionary.com/meaning-of-karaamaat",
      "name": "Rekhta Dictionary, \"karaamaat\" / \"karaamat\""
    },
    "R_RAZIQ": {
      "to": "REKHTA",
      "url": "https://rekhtadictionary.com/meaning-of-raaziq?lang=ur",
      "name": "Rekhta Dictionary, \"raaziq\""
    },
    "R_AMAN": {
      "to": "REKHTA",
      "url": "https://rdict-dev.rekhta.org/meaning-of-amaan-1",
      "name": "Rekhta Dictionary, \"amaan\" and \"amaan naama\""
    },
    "R_DASTGIR": {
      "to": "REKHTA",
      "url": "https://rekhtadictionary.com/meaning-of-dast-giir",
      "name": "Rekhta Dictionary, \"dast-giir\""
    },
    "R_DILPAZIR": {
      "to": "REKHTA",
      "url": "https://rdict-dev.rekhta.org/meaning-of-dil-paziir?lang=hi",
      "name": "Rekhta Dictionary, \"dil-paziir\""
    },
    "R_RAHNUMUN": {
      "to": "REKHTA",
      "url": "https://rekhtadictionary.com/meaning-of-rah-numuun",
      "name": "Rekhta Dictionary, \"rah-numuun\" (cross-referenced to \"raahnumaa\")"
    },
    "R_BECHUN": {
      "to": "REKHTA",
      "url": "https://www.rekhtadictionary.com/meaning-of-be-chuun-o-be-chiguun",
      "name": "Rekhta Dictionary, \"be-chuun\" and \"KHaaliq-be-chuun\""
    },
    "R_BENAMUN": {
      "to": "REKHTA",
      "url": "https://rekhtadictionary.com/meaning-of-be-namuun",
      "name": "Rekhta Dictionary, \"be-namuun\""
    },
    "R_SAAZ": {
      "to": "REKHTA",
      "url": "https://www.rekhtadictionary.com/meaning-of-saaz-o-saamaan",
      "name": "Rekhta Dictionary, \"saaz-o-saamaan\""
    },
    "R_AISH": {
      "to": "REKHTA",
      "url": "https://rekhtadictionary.com/dictionary/aish",
      "name": "Rekhta Dictionary, \"'aish\""
    },
    "R_ARSH": {
      "to": "REKHTA",
      "url": "https://www.rekhtadictionary.com/meaning-of-arsh-5",
      "name": "Rekhta Dictionary, \"'arsh\""
    },
    "R_ZABARDAST": {
      "to": "REKHTA",
      "url": "https://rekhtadictionary.com/meaning-of-zabardast?keyword=gh",
      "name": "Rekhta Dictionary, \"zabardast\""
    },
    "R_ZUHUR": {
      "to": "REKHTA",
      "url": "https://rdict-dev.rekhta.org/meaning-of-zuhuur",
      "name": "Rekhta Dictionary, \"zuhuur\" and \"zaahir-zahuur\""
    },
    "Q16_91": {"to": "QURAN", "url": "https://corpus.quran.com/translation.jsp?chapter=16&verse=91", "name": "Qur’an 16:91, Quranic Arabic Corpus"},
    "Q16_92": {"to": "QURAN", "url": "https://corpus.quran.com/translation.jsp?chapter=16&verse=92", "name": "Qur’an 16:92, Quranic Arabic Corpus"},
    "Q4_135": {"to": "QURAN", "url": "https://corpus.quran.com/translation.jsp?chapter=4&verse=135", "name": "Qur’an 4:135, Quranic Arabic Corpus"},
    "SGGS62": {"to": "SGGS", "url": "https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=62", "name": "Guru Nanak, Sirī Rāg, Guru Granth Sahib, ang 62"},
    "SGGS286": {"to": "SGGS", "url": "https://www.srigranth.org/servlet/gurbani.gurbani?Action=Page&Param=286", "name": "Guru Arjan, Sukhmanī, Guru Granth Sahib, ang 286"},
    "HS_INTRO": {"to": "HSINGH", "url": "https://giss.org/jsps_vol_31/12-singh.pdf#page=3", "name": "Harpreet Singh, p. 277, discussion of the witnesses, rank and praise"},
    "HS5": {"to": "HSINGH", "url": "https://giss.org/jsps_vol_31/12-singh.pdf#page=4", "name": "Harpreet Singh, p. 278, verse 5"},
    "HS13": {"to": "HSINGH", "url": "https://giss.org/jsps_vol_31/12-singh.pdf#page=5", "name": "Harpreet Singh, p. 279, heading and verse 13"},
    "HS82": {"to": "HSINGH", "url": "https://giss.org/jsps_vol_31/12-singh.pdf#page=13", "name": "Harpreet Singh, p. 287, verses 82–83"},
    "HS91": {"to": "HSINGH", "url": "https://giss.org/jsps_vol_31/12-singh.pdf#page=14", "name": "Harpreet Singh, p. 288, verse 93 (standard verse 91)"},
    "AHKAM": {"to": "HISTORY", "url": "https://apnaorg.com/books/english/sikh-history-from-persian-sources/sikh-history-from-persian-sources.pdf#page=110", "name": "Aḥkām-i ʿĀlamgīrī, document II, pp. 97–98, translated by Irfan Habib"},
    "AHKAM_ESCORT": {"to": "HISTORY", "url": "https://apnaorg.com/books/english/sikh-history-from-persian-sources/sikh-history-from-persian-sources.pdf#page=111", "name": "Aḥkām-i ʿĀlamgīrī, documents III–IV, pp. 98–99, translated by Irfan Habib"},
    "HABIB_TITLE": {"to": "HISTORY", "url": "https://apnaorg.com/books/english/sikh-history-from-persian-sources/sikh-history-from-persian-sources.pdf#page=56", "name": "Grewal and Habib, introduction, p. 43 n. 64, on Sachchā Pātshāh"},
    "GREWAL": {"to": "GREWAL_BOOK", "url": "https://apnaorg.com/books/english/2025-Jan/17-History-Sikh%20Ideology%2C%20Polity%20and%20Social%20Order-J%20S%20Grewal/History-Sikh%20Ideology%2C%20Polity%20and%20Social%20Order-J%20S%20Grewal.pdf#page=90", "name": "J. S. Grewal, Zafarnāma: Declaration of Moral Victory, p. 98"},
    "GREWAL95": {"to": "GREWAL_BOOK", "url": "https://apnaorg.com/books/english/2025-Jan/17-History-Sikh%20Ideology%2C%20Polity%20and%20Social%20Order-J%20S%20Grewal/History-Sikh%20Ideology%2C%20Polity%20and%20Social%20Order-J%20S%20Grewal.pdf#page=89", "name": "J. S. Grewal, Zafarnāma: Declaration of Moral Victory, p. 97"},
    "ESK_DINA": {"to": "ESK", "url": "https://eos.learnpunjabi.org/DINA.html", "name": "Gurnek Singh, Dīnā, The Encyclopaedia of Sikhism, Punjabi University"},
    "ESK_BRAR": {"to": "ESK", "url": "https://eos.learnpunjabi.org/GOBIND%20SINGH%20GURU%20%281666-1708%29.html", "name": "Gobind Singh, Guru, The Encyclopaedia of Sikhism, Punjabi University"},
    "ESK_DEG": {"to": "ESK", "url": "https://eos.learnpunjabi.org/DEG%20TEGH%20FATEH.html", "name": "Deg Tegh Fateh, The Encyclopaedia of Sikhism, Punjabi University"},
    "ESK_ZAF": {"to": "ESK", "url": "https://eos.learnpunjabi.org/ZAFARNAMAH.html", "name": "Jīt Singh Sītal, Zafarnāmah, The Encyclopaedia of Sikhism, Punjabi University"},
    "ESK_AKAL": {"to": "ESK", "url": "https://eos.learnpunjabi.org/AKAL.html", "name": "Akāl, The Encyclopaedia of Sikhism, Punjabi University"},
    "SURJ_EXTRA": {"to": "SURJ", "url": "https://www.rarebooksocietyofindia.org/book_archive/196174216674_10154207347961675.pdf#page=86", "name": "Surinderjit Singh, couplets 106–107, scan pp. 86–87"},
    "POLO": {"to": "NECKLACE", "url": "https://www.cambridge.org/core/books/abs/necklace-of-the-pleiades/my-heart-is-the-ball-your-lock-the-polostick-development-of-the-ball-and-polostick-metaphors-in-classical-persian-poetry/012C6B1B85FB7DC38AE2B787492486DF", "name": "Asghar Seyed-Gohrab, My Heart Is the Ball, Your Lock the Polo-Stick, p. 188"},
    "PLEIADES": {"to": "NECKLACE", "url": "https://www.cambridge.org/core/books/abs/necklace-of-the-pleiades/introduction/27926B5604E68ED76DC5976779E72E59", "name": "Lewis and Sharma, The Necklace of the Pleiades, introduction, pp. 1–2"}
  }
};
