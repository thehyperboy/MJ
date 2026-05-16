import urllib.request, re
urls=[
 'https://commons.wikimedia.org/wiki/File:Michael_Jackson_1988.jpg',
 'https://commons.wikimedia.org/wiki/File:Michael_Jackson_-_High_Res_version_(4518178333).jpg',
 'https://commons.wikimedia.org/wiki/File:Michaeljacksonphoto_drewcohen.JPG'
]
hdr={'User-Agent':'Mozilla/5.0'}
for url in urls:
    print('URL:', url)
    req=urllib.request.Request(url, headers=hdr)
    data=urllib.request.urlopen(req, timeout=20).read().decode('utf-8','ignore')
    m=re.search(r'original file.*?href="([^"]+)"', data, re.I|re.S)
    if m:
        print(' ORIGINAL:', m.group(1))
    s=re.search(r'([0-9,]+)\s*[×x]\s*([0-9,]+)', data)
    if s:
        print(' DIM:', s.group(0))
    print('---')
