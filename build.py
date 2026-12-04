#!/usr/bin/env python3
"""
RAW ZONE – build.py
===================
Two jobs, no external dependencies:

  1. COMPILE  scss/main.scss  ->  css/main.css
     A small SCSS compiler covering what this project uses (variables, nesting, "&",
     @media, @keyframes). If you have Dart Sass installed you can use it instead:
         sass scss/main.scss css/main.css

  2. BUNDLE   everything into ONE self-contained file:  dist/rawzone-final.html
     (CSS, JavaScript, logo and every /img picture are embedded, so the file can be
     uploaded anywhere or opened offline.)

Usage:  python3 build.py
"""
import base64
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(ROOT, *a)


# ----------------------------------------------------------------------------
# 1. Mini SCSS compiler
# ----------------------------------------------------------------------------
def split_top(s, sep=","):
    """Split on `sep` ignoring separators inside brackets."""
    out, depth, cur = [], 0, ""
    for ch in s:
        depth += (ch in "([") - (ch in ")]")
        if ch == sep and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    return out + [cur]


def parse(body, parents):
    """Flatten nested rules. `parents` is the list of parent selectors."""
    out, decls, nested, cur, i = [], [], [], "", 0
    while i < len(body):
        ch = body[i]
        if ch == ";":
            if cur.strip():
                decls.append(cur.strip())
            cur = ""
        elif ch == "{":
            depth, j = 1, i + 1
            while depth:
                depth += (body[j] == "{") - (body[j] == "}")
                j += 1
            inner, sel = body[i + 1:j - 1], cur.strip()
            if sel.startswith("@"):                     # @media / @keyframes: keep as is
                nested.append(sel + "{" + "".join(parse(inner, [])) + "}")
            else:
                sels = [x.strip() for x in split_top(sel) if x.strip()]
                full = [(s.replace("&", p) if "&" in s else (p + " " + s).strip())
                        for p in (parents or [""]) for s in sels]
                nested += parse(inner, full)
            cur, i = "", j - 1
        else:
            cur += ch
        i += 1
    if cur.strip():
        decls.append(cur.strip())
    if decls and parents:
        out.append(",".join(parents) + "{" + ";".join(decls) + "}")
    return out + nested


def compile_scss(src):
    """Strip comments, substitute $variables, flatten nesting."""
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    src = re.sub(r"(?m)^\s*//.*$", "", src)
    variables = {}

    def grab(m):
        variables[m.group(1)] = m.group(2).strip()
        return ""

    src = re.sub(r"\$([\w-]+)\s*:\s*([^;{}]+);", grab, src)
    for name in sorted(variables, key=len, reverse=True):   # longest first ($red-hi before $red)
        src = re.sub(r"\$" + re.escape(name) + r"(?![\w-])", lambda m, n=name: variables[n], src)
    return "\n".join(parse(src, []))


# ----------------------------------------------------------------------------
# 2. Bundler
# ----------------------------------------------------------------------------
def data_uri(path, mime):
    with open(path, "rb") as f:
        return "data:%s;base64,%s" % (mime, base64.b64encode(f.read()).decode())


def main():
    css = compile_scss(open(P("scss", "main.scss"), encoding="utf-8").read())
    assert "$" not in css and "&" not in css and css.count("{") == css.count("}"), "CSS check failed"
    open(P("css", "main.css"), "w", encoding="utf-8").write(css)

    html = open(P("index.html"), encoding="utf-8").read()
    html = html.replace('<link rel="stylesheet" href="css/main.css">', "<style>\n" + css + "\n</style>")
    html = html.replace("assets/logo-light.png", data_uri(P("assets", "logo-light.png"), "image/png"))

    for script in ("js/data.js", "js/main.js"):
        code = open(P(*script.split("/")), encoding="utf-8").read()
        if script.endswith("data.js"):                      # embed every picture referenced as img/xxx.jpg
            code = re.sub(r"img/[\w.-]+\.jpg",
                          lambda m: data_uri(P(*m.group(0).split("/")), "image/jpeg") if os.path.exists(P(*m.group(0).split("/"))) else m.group(0),
                          code)
        html = html.replace('<script src="%s"></script>' % script, "<script>\n" + code + "\n</script>")

    os.makedirs(P("dist"), exist_ok=True)
    open(P("dist", "rawzone-final.html"), "w", encoding="utf-8").write(html)
    print("css %d bytes | bundle %.2f MB -> dist/rawzone-final.html" % (len(css), len(html) / 1e6))


if __name__ == "__main__":
    main()
