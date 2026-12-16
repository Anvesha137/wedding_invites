import fs from 'node:fs';
let s=fs.readFileSync('src/designs.js','utf8');s+=`\nconst sceneInks={warli:'#643b24',phulkari:'#742649',alpana:'#7b2826',jaipur:'#fff1d2',temple:'#34463a',kashmir:'#f7e4b3'};for(const d of designs)d.sceneInk=sceneInks[d.art]||d.ink;\n`;fs.writeFileSync('src/designs.js',s);
for(const path of ['src/experience.jsx','src/weddings.jsx']){s=fs.readFileSync(path,'utf8');s=s.replaceAll("'--ink':d.ink","'--ink':d.ink,'--scene-ink':d.sceneInk||d.ink");fs.writeFileSync(path,s)}
for(const path of ['src/opening-scenes.jsx','src/narrative.jsx']){s=fs.readFileSync(path,'utf8').replaceAll('fetchPriority=','fetchpriority=');fs.writeFileSync(path,s)}
s=fs.readFileSync('verify.mjs','utf8');s=s.replace('assert.ok(html.includes(event.image));',"assert.ok(html.includes(`src=\"${design.storybook?'/artwork/illustrated/events/'+event.id+'.webp':event.image}\"`));");s=s.replace("assert.deepEqual([...presentation(design).sections].sort(),[...required].sort());",`assert.deepEqual([...presentation(design).sections].sort(),[...required].sort());
 assert.ok(html.includes(design.image));
 if(design.storybook)assert.ok(html.includes('narrative-stage'));
 for(const path of [design.image,design.thumbnail])assert.equal(readFileSync('public'+path).toString('ascii',8,12),'WEBP');`);fs.writeFileSync('verify.mjs',s);
s=fs.readFileSync('verify-responsive.mjs','utf8');s=s.replace("'layout-'+presentation(design).layout]","'layout-'+presentation(design).layout,...(design.storybook?['storybook','composition-'+design.composition]:[])]");s=s.replace("assert.equal(columns(design,width),'repeat(2,minmax(0,1fr))'","assert.equal(columns(design,width),design.storybook?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))'");fs.writeFileSync('verify-responsive.mjs',s);
