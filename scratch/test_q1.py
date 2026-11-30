import urllib.request
html = urllib.request.urlopen('http://localhost:3000/article/computer-vision-syndrome-digital-eye-strain-prevention').read().decode('utf-8')
idx = html.find('id="what-is-computer-vision-syndrome-cvs"')
print(html[idx-100:idx+250])
