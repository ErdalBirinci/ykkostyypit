import io, re

def rd(p): return io.open(p, encoding='utf-8').read()
def wr(p, s): io.open(p, 'w', encoding='utf-8', newline='').write(s)

html = rd('index.html')
css = rd('styles.css')
app = rd('app.js')
feat = rd('features.js')
feat2 = rd('features2.js')
adm = rd('admin.js')

html2, n = re.subn(r'<style>.*?</style>', lambda m: '<style>\n' + css + '\n</style>', html, count=1, flags=re.DOTALL)
assert n == 1, 'style'
html = html2
html2, n = re.subn(r'<script>\r?\n(?=const EVENTS|window\.DEFAULT_GALLERY).*?\r?\n</script>\r?\n', lambda m: '<script>\n' + app + '\n</script>\n', html, count=1, flags=re.DOTALL)
assert n == 1, 'app'
html = html2
tagf = '<script id="features">'
assert tagf in html, 'feat tag'
i = html.find(tagf)
k = html.find('</script>', i)
assert k != -1
html = html[:i] + tagf + '\n' + feat + '\n' + html[k:]
taga = '<script id="adminPanel">'
assert taga in html, 'adm tag'
a1 = html.find(taga)
a2 = html.find('</script>', a1)
assert a2 != -1
html = html[:a1] + taga + '\n' + adm + '\n' + html[a2:]
tag2 = '<script id="features2">'
if tag2 in html:
    i = html.find(tag2)
    k = html.find('</script>', i)
    assert k != -1
    html = html[:i] + tag2 + '\n' + feat2 + '\n' + html[k:]
else:
    a1 = html.find(taga)
    a2 = html.find('</script>', a1)
    assert a2 != -1
    e = a2 + len('</script>')
    html = html[:e] + '\n' + tag2 + '\n' + feat2 + '\n</script>' + html[e:]

wr('index.html', html)
print('index.html rebuilt OK, len=', len(html))
