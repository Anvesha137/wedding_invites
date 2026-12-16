from PIL import Image,ImageDraw
from pathlib import Path
import json,shutil
items=json.loads(Path('source-artwork/illustrated-manifest.json').read_text())
out=Path('public/artwork/illustrated');(out/'events').mkdir(parents=True,exist_ok=True)
for group in range(5):
 sheet=Image.new('RGB',(1250,410),'#f8f2e5');draw=ImageDraw.Draw(sheet)
 for i,item in enumerate(items[group*5:group*5+5]):
  src=Path(item['path']);name=item['name'];shutil.copy2(src,Path('source-artwork')/('illustrated-'+name+'.png'))
  im=Image.open(src).convert('RGB');im.thumbnail((1100,1650));dest=out/'events' if item['type']=='vignette' else out
  im.save(dest/(name+'.webp'),quality=85,method=6)
  if item['type']=='illustrated':
   preview=im.copy();preview.thumbnail((480,720));preview.save(dest/(name+'-preview.webp'),quality=80,method=6)
  thumb=im.copy();thumb.thumbnail((240,370));sheet.paste(thumb,(i*250,0));draw.text((i*250+8,380),name,fill='#222')
 sheet.save('source-artwork/illustrated-review-'+str(group)+'.jpg')
Path('public/artwork/illustrated/PROMPTS.json').write_text(json.dumps([{'name':i['name'],'prompt':i['prompt'],'generator':'built-in imagegen'} for i in items],indent=2))
print('Saved 20 invitation scenes, 20 previews and 5 event illustrations.')
