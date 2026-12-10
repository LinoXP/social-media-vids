"""Spoken-English number fixes before TTS. Years are read the way people say them:
1935 -> nineteen thirty-five, 1905 -> nineteen oh five, 1900 -> nineteen hundred, 2008 -> two thousand eight, 2026 -> twenty twenty-six."""
import re
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def two(n):
    if n < 20: return ONES[n]
    t, o = divmod(n, 10); return TENS[t] + ('-' + ONES[o] if o else '')
def year(y):
    hi, lo = divmod(y, 100)
    if 2000 <= y <= 2009: return 'two thousand' + (' ' + ONES[lo] if lo else '')
    if lo == 0: return two(hi) + ' hundred'
    if lo < 10: return two(hi) + ' oh ' + ONES[lo]
    return two(hi) + ' ' + two(lo)
# a 4-digit number 1100-2099 standing alone (not money, not part of 1,000 / 10.5 / 1935s handled too)
YEAR = re.compile(r"(?<![\d$,.])(1[1-9]\d\d|20\d\d)(?![\d,]\d)(s)?")
def words(n):
    if n < 100: return two(n)
    if n < 1000:
        h, r = divmod(n, 100); return ONES[h] + ' hundred' + (' ' + two(r) if r else '')
    for div, name in ((10**9, 'billion'), (10**6, 'million'), (1000, 'thousand')):
        if n >= div:
            q, r = divmod(n, div); return words(q) + ' ' + name + (' ' + words(r) if r else '')
# money: $61 -> sixty-one dollars, $10 million -> ten million dollars, $1 -> one dollar, $2.50 -> two dollars fifty
MONEY = re.compile(r"\$(\d[\d,]*)(?:\.(\d\d))?(\s+(?:thousand|million|billion))?")
def money(m):
    n = int(m.group(1).replace(',', '')); big = m.group(3) or ''
    out = words(n) + big + (' dollar' if n == 1 and not big else ' dollars')
    if m.group(2) and int(m.group(2)): out += ' ' + words(int(m.group(2)))
    return out
def speak(text):
    text = MONEY.sub(money, text)
    def f(m):
        w = year(int(m.group(1)))
        if m.group(2): w = (w[:-1] + 'ies') if w.endswith('y') else w + 's'
        return w
    return YEAR.sub(f, text)
if __name__ == '__main__':
    for t in ['In 1935, one man', 'by 1946.', 'in 1905 and 1900', 'the 1920s', 'in 2008', 'in 2026', '$1935', '1,935 people', 'July 7th, 1928,', 'It cost $61.', '$10 million in 1920.', 'a $1 bill', '$2.50']:
        print(t, '->', speak(t))
