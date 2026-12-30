"""Scan each Zafarnama line (Gurmukhi, BaniDB text) against mutaqarib: u - - | u - - | u - - | u -
Gurmukhi leaves many vowels ambiguous (a bare consonant may carry 'a' or nothing), so each word gets
several readings; the cheapest combination that fits the metre wins. Output is a working scansion (??)."""
import json, itertools, re, subprocess, sys

CONS = set(chr(c) for c in range(0x0A15, 0x0A3A)) | set('ਖ਼ਗ਼ਜ਼ੜਫ਼ਲ਼ਸ਼')
IND = {'ਅ': 'a', 'ਆ': 'A', 'ਇ': 'i', 'ਈ': 'I', 'ਉ': 'u', 'ਊ': 'U', 'ਏ': 'E', 'ਐ': 'E', 'ਓ': 'O', 'ਔ': 'O'}
MAT = {'ਾ': 'A', 'ਿ': 'i', 'ੀ': 'I', 'ੁ': 'u', 'ੂ': 'U', 'ੇ': 'E', 'ੈ': 'E', 'ੋ': 'O', 'ੌ': 'O'}
LONG = set('AIUEO')
NUK, HAL, BINDI, TIPPI, ADDAK = '਼', '੍', 'ਂ', 'ੰ', 'ੱ'
TEMPLATE = 'SLLSLLSLLSL'


def aksharas(w):
    """split a word into units: dict(c=consonant or None, v=vowel letter/'' , s,e char span, nas, gem, hal)"""
    out, i = [], 0
    while i < len(w):
        ch = w[i]; u = {'s': i, 'c': None, 'v': '', 'nas': False, 'gem': False, 'hal': False}
        if ch == ADDAK:
            i += 1; u['gem'] = True; ch = w[i] if i < len(w) else ''
        if ch in CONS:
            u['c'] = ch; i += 1
            if i < len(w) and w[i] == NUK: i += 1
            if i < len(w) and w[i] == HAL: u['hal'] = True; i += 1
            elif i < len(w) and w[i] in MAT: u['v'] = MAT[w[i]]; i += 1
        elif ch in IND:
            u['v'] = IND[ch]; u['ind'] = True; i += 1
        else:
            i += 1; u['skip'] = True
        while i < len(w) and w[i] in (BINDI, TIPPI): u['nas'] = True; i += 1
        u['e'] = i
        out.append(u)
    return [u for u in out if not u.get('skip')]


def word_options(w, first_in_line):
    """readings of one word: list of (cost, phonemes). phoneme = (kind, s, e, long) kind C/V/G(glottal onset)/X(silent)"""
    aks = aksharas(w); n = len(aks)
    per = []   # per akshara: list of (cost, [phonemes])
    for k, u in enumerate(aks):
        last = k == n - 1
        s, e = u['s'], u['e']
        opts = []
        if u.get('ind'):
            v = u['v']; vl = v in LONG
            nas = [('C', e - 1, e, False)] if u['nas'] and not vl else []
            if k == 0:
                opts.append((0, [('G', s, s, False), ('V', s, e if not nas else e - 1, vl)] + nas))
                if not first_in_line:
                    opts.append((0.5, [('V', s, e if not nas else e - 1, vl)] + nas))           # linked to the word before
                    if v == 'a' and n > 1:
                        opts.append((1.5, [('X', s, e, False)]))                                 # a- elided after a vowel (ast)
            else:
                ve = e if not nas else e - 1
                if last and v in 'EO':
                    opts.append((0, [('V', s, ve, True)] + nas)); opts.append((0, [('V', s, ve, False)] + nas))
                elif last and v in 'iu':
                    opts.append((0, [('V', s, ve, False)] + nas)); opts.append((1, [('X', s, e, False)]))
                elif last and v == 'I':
                    opts.append((0, [('V', s, ve, True)] + nas)); opts.append((1, [('V', s, ve, False)] + nas))
                else:
                    opts.append((0, [('V', s, ve, vl)] + nas))
                if v in 'iuIU' and not last:
                    opts.append((0.2, [('C', s, e, False)]))                                      # glide: ਕਉਲ qaul, ਸਾਇਲ
        else:
            c = [('C', s, s + 1, False)]
            if k and aks[k-1]['hal'] and u['c'] == 'ਵ': c = [('X', s, s + 1, False)]                # ਖ਼੍ਵਾ khwā = khā
            if u['gem']: c = [('C', s, s, False)] + [('C', s, s + 1, False)]
            if u['hal']:
                opts.append((0, c))
                opts.append((0.3, c + [('V', s, s, False)]))                                   # epenthetic a (ਪ੍ਰਸਤ parast)
            elif u['v']:
                v = u['v']; vl = v in LONG
                ve = e - (1 if u['nas'] else 0)
                nas = [('C', ve, e, False)] if u['nas'] and not vl else ([('X', ve, e, False)] if u['nas'] else [])
                if last and v in 'iu':
                    opts.append((0, c + [('V', s + 1, ve, False)] + nas))
                    opts.append((0.5, c + [('V', s + 1, ve, True)] + nas))                         # izafat / -u counted long
                    opts.append((1, c + [('X', s + 1, e, False)]))                                 # scribal final vowel, silent
                elif last and v in 'EO':
                    opts.append((0, c + [('V', s + 1, ve, True)] + nas))
                    opts.append((0, c + [('V', s + 1, ve, False)] + nas))                          # izafat / -o 'and' short
                elif last and v in 'IU':
                    opts.append((0, c + [('V', s + 1, ve, True)] + nas))
                    opts.append((1, c + [('V', s + 1, ve, False)] + nas))
                else:
                    opts.append((0, c + [('V', s + 1, ve, vl)] + nas))
                    if v in 'iu' and not u['nas']:
                        opts.append((0.6, c + [('X', s + 1, e, False)]))                           # ਰਹਿ = rah: vowel sign not pronounced
            elif u['nas']:   # bare consonant + tippi/bindi: C a n
                opts.append((0, c + [('V', s + 1, s + 1, False), ('C', s + 1, e, False)]))
            else:   # bare consonant
                if n == 1:
                    opts.append((0, c + [('V', e, e, False)]))
                    opts.append((1, c + [('V', e, e, True)]))
                    if not first_in_line: opts.append((1.5, c))
                elif last:
                    if u['c'] == 'ਹ':
                        opts.append((0, [('X', s, e, False)]))                                     # silent final h (hamah = hama)
                        opts.append((0.5, c))
                    else:
                        opts.append((0, c))
                else:
                    nxt = aks[k + 1]
                    must_a = k == 0 and nxt['c'] and not nxt.get('ind')
                    opts.append((0, c + [('V', e, e, False)]))
                    if not must_a:
                        opts.append((0.2, c))
                    if u['nas']:
                        pass
        per.append(opts)
    res = []
    for combo in itertools.product(*per):
        cost = sum(o[0] for o in combo); ph = [p for o in combo for p in o[1]]
        res.append((cost, ph))
    res.sort(key=lambda x: x[0])
    return res[:40]


def syllabify(ph):
    """phonemes (line, char positions global) -> list of syllables: dict(start, coda, long, codas=[phonemes])"""
    vidx = [i for i, p in enumerate(ph) if p[0] == 'V']
    if not vidx: return None
    syl = []
    for j, vi in enumerate(vidx):
        prev = vidx[j - 1] if j else -1
        between = [i for i in range(prev + 1, vi) if ph[i][0] in 'CG']
        if j == 0: onset = between
        else:
            onset = between[-1:]   # last consonant starts the syllable
            syl[-1]['coda'] = between[:-1]
        syl.append({'onset': onset, 'v': vi, 'coda': []})
    syl[-1]['coda'] = [i for i in range(vidx[-1] + 1, len(ph)) if ph[i][0] in 'C']
    return syl


def weights(ph, syl):
    """beats: list of (weight, start_phoneme_index). overlong = L + S (the S beat starts at the last coda consonant)."""
    beats = []
    return _beats(ph, syl, set())


def _beats(ph, syl, short):
    beats = []
    for k, sy in enumerate(syl):
        start = (sy['onset'] or [sy['v']])[0]
        vl = ph[sy['v']][3] and k not in short; cod = sy['coda']; lastsyl = k == len(syl) - 1
        if not vl and not cod: beats.append(('S', start))
        elif lastsyl or (vl and not cod) or (not vl and len(cod) == 1): beats.append(('L', start))
        else:
            beats.append(('L', start)); beats.append(('S', cod[-1]))
    return beats


def fits(beats):
    if len(beats) != 11: return False
    return all(b[0] == t for b, t in zip(beats[:10], TEMPLATE[:10]))


def scan_line(words):
    offs, pos = [], 0
    for w in words: offs.append(pos); pos += len(w)
    text = ''.join(words)
    wopts = [[(c, [(p[0], p[1] + offs[i], p[2] + offs[i], p[3]) for p in ph]) for c, ph in word_options(w, i == 0)] for i, w in enumerate(words)]
    best = None
    for combo in itertools.product(*wopts):
        cost = sum(c for c, _ in combo)
        if best and cost >= best[0]: continue
        ph = [p for _, x in combo for p in x]
        syl = syllabify(ph)
        if not syl: continue
        b = weights(ph, syl)
        if fits(b): best = (cost, ph, b); continue
        hi = [k for k in range(len(syl) - 1) if ph[syl[k]['v']][3] and not syl[k]['coda'] and not syl[k + 1]['onset']]
        for r in range(1, min(2, len(hi)) + 1):
            for sub in itertools.combinations(hi, r):
                if best and cost + 0.3 * r >= best[0]: continue
                b = _beats(ph, syl, set(sub))
                if fits(b): best = (cost + 0.3 * r, ph, b)
    if not best: return {'t': text, 'wb': offs[1:], 'seg': None}
    cost, ph, b = best
    starts = [ph[i][1] for _, i in b] + [len(text)]
    starts[0] = 0
    seg = [[starts[k], starts[k + 1], b[k][0]] for k in range(11)]
    return {'t': text, 'wb': offs[1:], 'seg': seg, 'cost': cost}


if __name__ == '__main__':
    js = open(sys.argv[1], encoding='utf-8').read()
    data = json.loads(subprocess.run(['node', '-e', "global.window=global;eval(require('fs').readFileSync(process.argv[1],'utf8').replace('const STUDY','global.STUDY'));process.stdout.write(JSON.stringify(STUDY.stanzas.map(s=>s.lines.map(l=>l.map(t=>t.g)))))", sys.argv[1]], capture_output=True, text=True).stdout)
    out, fail = {}, []
    for si, lines in enumerate(data):
        out[si + 1] = []
        for li, words in enumerate(lines):
            r = scan_line(words); out[si + 1].append(r)
            if r['seg'] is None: fail.append((si + 1, li + 1, ' '.join(words)))
    json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False)
    print('lines', sum(len(v) for v in out.values()), 'no fit', len(fail))
    for f in fail[:40]: print(f)
