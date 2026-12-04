"""Refresh the approved Wikimedia image catalog without changing image choices.

Run from the project root: python scripts/fetch_photos.py
The source names, authors and licenses are retained in assets/photos.js.
"""
import json,pathlib,urllib.request,urllib.parse,time
root=pathlib.Path(__file__).resolve().parents[1]
catalog=json.loads((root/'assets/photos.js').read_text(encoding='utf8').removeprefix('window.PHOTOS = ').removesuffix(';'))
for key,image in catalog.items():
    target=root/image['src']
    if target.exists():
        print(key,'already local')
        continue
    url='https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(image['file'])+'?width=1200'
    request=urllib.request.Request(url,headers={'User-Agent':'JapanHoneymoonPlanner/1.0'})
    try:
        data=urllib.request.urlopen(request,timeout=45).read()
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_bytes(data)
        print(key,'downloaded')
    except Exception as error:
        print(key,'could not download:',error)
    time.sleep(2)
