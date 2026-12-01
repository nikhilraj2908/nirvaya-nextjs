import urllib.request
import re

for path in ['/', '/about', '/article', '/research', '/services']:
    html = urllib.request.urlopen('http://localhost:3000' + path).read().decode('utf-8')
    matches = re.findall(r'<a[^>]*aria-current="page"[^>]*>.*?</a>', html, re.S)
    print(path, '-> active links:', [re.sub(r'<[^>]+>', '', m).strip() for m in matches])
    for m in matches:
        print('   classes:', re.search(r'class="([^"]*)"', m).group(1))
