import urllib.request
import re
import html as html_lib

raw = urllib.request.urlopen('http://localhost:3000/services').read().decode('utf-8')
html = html_lib.unescape(raw)

categories = [
    'All',
    'Retina & Vitreous',
    'Cornea & Refractive Surgery',
    'Cataract & Glaucoma',
    'Pediatric & General Eye Care',
    'Uveitis & Ocular Inflammation',
]

print('=== CATEGORY COUNTS ON /services ===')
for cat in categories:
    m = re.search(rf'<button[^>]*><span>{re.escape(cat)}</span><span[^>]*>(\d+)</span></button>', html)
    print(cat, '->', m.group(1) if m else 'NOT FOUND')

print('Has Surgical Retina label:', 'Surgical Retina' in html)
print('Has Medical Retina label:', 'Medical Retina' in html)
print('Has Pediatric Retina label:', 'Pediatric Retina' in html)
print('Has Ocular Immunology:', 'Ocular Immunology' in html)
print('Has Dry Eye & Red Eye Care:', 'Dry Eye & Red Eye Care' in html)
print('Has Pediatric Amblyopia (Lazy Eye):', 'Pediatric Amblyopia (Lazy Eye)' in html)

for slug in ['dry-eye-care', 'pediatric-amblyopia', 'dry-eye-and-pediatric', 'rop-screening', 'uveitis-care']:
    status = urllib.request.urlopen(f'http://localhost:3000/services/{slug}').status
    print(f'/services/{slug} -> {status}')
