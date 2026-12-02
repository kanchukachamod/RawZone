"""Mini SCSS compiler (variables + nesting + & + @media) and single-file bundler.
With Dart Sass installed you can instead run: sass scss/main.scss css/main.css"""
import re, base64
def split_top(s, sep=','):
    out, d, cur = [], 0, ''
    for ch in s:
        if ch in '([': d += 1
        if ch in ')]': d -= 1
        if ch == sep and d == 0: out.append(cur); cur = ''
        else: cur += ch
    return out + [cur]
def parse(body, parents):
    out, decls, nested, cur, i, n = [], [], [], '', 0, len(body)
    while i < n:
        ch = body[i]
        if ch == ';': 
            if cur.strip(): decls.append(cur.strip())
            cur = ''
        elif ch == '{':
            d, j = 1, i + 1
            while d:
                d += (body[j] == '{') - (body[j] == '}'); j += 1
            inner, sel = body[i+1:j-1], cur.strip()
            if sel.startswith('@'):
                nested.append(sel + '{' + (inner.strip() if sel.startswith('@font-face') else ''.join(parse(inner, []))) + '}')
            else:
                ss = [x.strip() for x in split_top(sel) if x.strip()]
                full = [(s.replace('&', p) if '&' in s else (p + ' ' + s).strip()) for p in (parents or ['']) for s in ss]
                nested += parse(inner, full)
            cur, i = '', j - 1
        else: cur += ch
        i += 1
    if cur.strip(): decls.append(cur.strip())
    if decls and parents: out.append(','.join(parents) + '{' + ';'.join(decls) + '}')
    return out + nested
def scss(src):
    src = re.sub(r'/\*.*?\*/', '', src, flags=re.S); src = re.sub(r'(?m)^\s*//.*$', '', src)
    v = {}
    def f(m): v[m.group(1)] = m.group(2).strip(); return ''
    src = re.sub(r'\$([\w-]+)\s*:\s*([^;{}]+);', f, src)
    for k in sorted(v, key=len, reverse=True): src = re.sub(r'\$' + re.escape(k) + r'(?![\w-])', lambda m: v[k], src)
    return '\n'.join(parse(src, []))
css = scss(open('scss/main.scss').read()); open('css/main.css', 'w').write(css)
assert '$' not in css and '&' not in css and css.count('{') == css.count('}'), 'css check failed'
h = open('index.html').read()
import os
for fn, mime, fmt in (('fonts/Newake-Regular.woff2', 'font/woff2', 'woff2'), ('fonts/Newake-Regular.otf', 'font/otf', 'opentype')):
    if os.path.exists(fn):  # inline the licensed font if present
        d = 'data:%s;base64,' % mime + base64.b64encode(open(fn, 'rb').read()).decode()
        css = css.replace('url(' + fn[6:].join(['fonts/', '']) + ')', 'url(' + d + ')')
if not os.path.exists('fonts/Newake-Regular.woff2') and not os.path.exists('fonts/Newake-Regular.otf'):
    css = re.sub(r'@font-face\{[^}]*\}', '', css)  # no licensed file yet: drop the rule
h = h.replace('<link rel="stylesheet" href="css/main.css">', '<style>\n' + css + '\n</style>')
logo = 'data:image/png;base64,' + base64.b64encode(open('assets/logo-light.png', 'rb').read()).decode()
h = h.replace('assets/logo-light.png', logo)
for f in ('js/data.js', 'js/main.js'):
    h = h.replace('<script src="%s"></script>' % f, '<script>\n' + open(f).read() + '\n</script>')
open('/mnt/user-data/outputs/rawzone-final.html', 'w').write(h)
print('css', len(css), 'html', len(h))
