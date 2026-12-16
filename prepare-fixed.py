import json
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw
root=Path(__file__).parent
rows=json.loads((root/'source-artwork/fixed-manifest.json').read_text())
dest=root/'public/artwork/fixed'
dest.mkdir(parents=True,exist_ok=True)
sheet=Image.new('RGB',(1000,340),'#ddd5c8')
for i,row in enumerate(rows):
    im=Image.open(row['path']).convert('RGBA' if row['name']=='mountain-frame' else 'RGB')
    im.thumbnail((1100,1650))
    im.save(dest/(row['name']+'.webp'),quality=88,method=6)
    if row['name']=='mountain-frame':
        assert im.getchannel('A').getextrema()[0]==0
    im.thumbnail((480,720))
    im.save(dest/(row['name']+'-preview.webp'),quality=82,method=6)
    tile=ImageOps.contain(im,(200,300))
    sheet.paste(tile,(i*200,0),tile if tile.mode=='RGBA' else None)
    ImageDraw.Draw(sheet).text((i*200+5,310),row['name'],fill='black')
(dest/'PROMPTS.json').write_text(json.dumps([{k:v for k,v in row.items() if k!='path'} for row in rows],indent=2))
sheet.save(root/'source-artwork/fixed-review.jpg')
print('Saved five scenes, thumbnails and prompt provenance; overlay transparency verified.')
