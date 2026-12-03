import html
import os
import re
import sys

from PIL import Image

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SITE = 'https://xn--y9aamws5a2fcbv.xn--y9a3aq'
MARK = '<meta name="generator" content="tools/pages.py">'
SECTIONS = ['projects', 'arts-and-crafts', 'thinking-out-loud']


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def is_made(path):
    return os.path.exists(path) and MARK in read(path)


def cover_jpg(cover):
    src = os.path.join('projects', cover)
    name = os.path.splitext(os.path.basename(cover))[0] + '.jpg'
    out = 'projects/covers/share/' + name
    if not os.path.exists(out):
        os.makedirs(os.path.dirname(out), exist_ok=True)
        Image.open(src).convert('RGB').save(out, quality=88)
    return out


def facts(page, key):
    entry = re.search(r"\n +key: '%s',(.*?)\n    \}" % re.escape(key), page, re.S)
    if not entry:
        return {}
    found = {}
    for k in ['name', 'blurb', 'cover']:
        m = re.search(r"\n +%s: '((?:[^'\\]|\\.)*)'" % k, entry.group(1))
        if m:
            found[k] = re.sub(r'\\(.)', r'\1', m.group(1))
    return found


nav = read('nav.js')
wanted, covers = {}, set()
for sec in SECTIONS:
    page = read(sec + '/index.html')
    intro = re.search(r'<div class="content" id="content">.*?<p class="page-title">.*?</p>\s*<p>(.*?)</p>', page, re.S).group(1)
    for label, key in re.findall(r"label: '([^']+)', href: '/%s/([^/'#]+)/'" % re.escape(sec), nav):
        f = facts(page, key) if sec == 'projects' else {}
        title = f.get('name', label)
        about = f.get('blurb') or intro
        if f.get('cover'):
            img = cover_jpg(f['cover'])
            covers.add(img)
        else:
            img = None
        tags = [
            MARK,
            '<meta name="description" content="%s">' % html.escape(about),
            '<meta property="og:type" content="website">',
            '<meta property="og:title" content="%s">' % html.escape(title),
            '<meta property="og:description" content="%s">' % html.escape(about),
            '<meta property="og:url" content="%s/%s/%s/">' % (SITE, sec, key),
        ]
        if img:
            tags.append('<meta property="og:image" content="%s/%s">' % (SITE, img))
        head = '<title>%s - karmirarev</title>\n  ' % html.escape(title) + '\n  '.join(tags)
        out, n = re.subn(r'<title>.*?</title>', lambda m: head, page, count=1)
        assert n == 1
        wanted['%s/%s/index.html' % (sec, key)] = out

for path in wanted:
    if os.path.exists(path) and not is_made(path):
        sys.exit(path + ' was made by hand, not touching it')

for path, text in wanted.items():
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if not os.path.exists(path) or read(path) != text:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(text)
        print('made', path)

for sec in SECTIONS:
    for name in os.listdir(sec):
        path = '%s/%s/index.html' % (sec, name)
        if path not in wanted and is_made(path):
            os.remove(path)
            print('removed', path)
            if not os.listdir(os.path.dirname(path)):
                os.rmdir(os.path.dirname(path))
for name in os.listdir('projects/covers/share'):
    path = 'projects/covers/share/' + name
    if path not in covers:
        os.remove(path)
        print('removed', path)
