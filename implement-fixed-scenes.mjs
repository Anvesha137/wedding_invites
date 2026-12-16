import fs from 'node:fs';
let s=fs.readFileSync('src/designs.js','utf8');s+=`
// Public catalogue names, implemented with our own artwork and source.
const referenceCollection=[
 ['Mountain','/artwork/fixed/blue-canvas.webp','#073e51','#d5bd75','stars','mountain','Mussoorie'],
 ['Ayodhya','/artwork/fixed/temple-valley.webp','#726278','#fff1ca','stars','temple','Ayodhya'],
 ['City','/artwork/fixed/blue-canvas.webp','#326b83','#fff4cc','lanterns','lantern','Jaipur'],
 ['City 2','/artwork/themes/jaipur.webp','#a77c56','#fff1c9','none','palace','Jaipur'],
 ['City 3','/artwork/fixed/rose-sky.webp','#c982a7','#fff3cc','petals','rose','Jaipur'],
 ['Meenaya','/artwork/fixed/blue-canvas.webp','#326b83','#fff1d3','lanterns','lantern','Chennai'],
 ['Laavan','/artwork/fixed/saffron-sky.webp','#d58d85','#fff4dd','lanterns','sunset','Amritsar'],
 ['Meenaya 2','/artwork/fixed/rose-sky.webp','#c982a7','#fff3cc','petals','rose','Chennai'],
 ['Raabta 2','/artwork/fixed/rose-sky.webp','#c982a7','#fff3cc','petals','rose','Hyderabad'],
 ['Whimsical','/artwork/illustrated/watercolour.webp','#f6e7e7','#674756','petals','framed','Pune'],
 ['Raabta','/artwork/illustrated/mughal.webp','#dfe6ce','#344e40','stars','framed','Agra'],
 ['Beach','/artwork/illustrated/postcard.webp','#f3cfad','#634c40','none','framed','Goa'],
 ['Thalassa','/artwork/illustrated/toile.webp','#e9ebdd','#32557a','none','framed','Pondicherry'],
 ['Save the date (City 2)','/artwork/themes/jaipur.webp','#a77c56','#fff1c9','none','palace','Jaipur']
];
referenceCollection.forEach((r,i)=>{const d=designs[i];d.legacySlug=d.slug;d.name=r[0];d.slug=r[0].toLowerCase().replace(/[()]/g,'').replaceAll(' ','-');d.image=r[1];d.thumbnail=r[1].replace('.webp','-preview.webp');d.bg=r[2];d.ink=r[3];d.sceneInk=r[3];d.accent=r[3];d.ornament=r[4];d.sceneStyle=r[5];d.city=r[6];d.reference=true;d.mood='A continuous '+r[5]+' scene with layered invitation details';d.line='Together with our families, we invite you to celebrate.';if(i===0)d.overlay='/artwork/fixed/mountain-frame.webp';});
`;
fs.writeFileSync('src/designs.js',s);
s=fs.readFileSync('src/experience.jsx','utf8');s=s.replace("import {ImmersiveScene} from './immersive';","import {ImmersiveScene} from './immersive';\nimport {FixedScene} from './fixed-scene';");s=s.replace('storybook composition-${d.composition}','storybook pinned-invitation scene-style-${d.sceneStyle||\'framed\'} composition-${d.composition}');s=s.replace('<ImmersiveScene design={d} enabled={motion} active={opened}/>','{d.storybook?<FixedScene design={d}/>:<ImmersiveScene design={d} enabled={motion} active={opened}/>}');
s=s.replace('<Heading label="17—18 FEBRUARY 2027 · FIVE REASONS TO CELEBRATE">A little joy.<br/><em>A whole lot of shaadi.</em></Heading>','<Heading label="OUR WEDDING CELEBRATIONS">{d.reference?<>On the following<br/><em>events</em></>:<>A little joy.<br/><em>A whole lot of shaadi.</em></>}</Heading>');fs.writeFileSync('src/experience.jsx',s);
s=fs.readFileSync('src/narrative.jsx','utf8');s=s.replace("export function SceneOrnaments({kind='lanterns'}){return", "export function SceneOrnaments({kind='lanterns'}){if(kind==='none')return null;return");
// The scene now lives once, fixed outside the scrolling content. The hero only contains text.
const a=s.indexOf(' const stage=useRef(null);'),b=s.indexOf(' return <section',a);s=s.slice(0,a)+s.slice(b);s=s.replace('ref={stage} className="narrative-journey"','className="narrative-journey"');s=s.replace('<img className="narrative-painting" src={d.image} alt={d.mood} fetchpriority="high"/><div className="narrative-shade"/><SceneOrnaments kind={d.ornament}/>','');s=s.replace("import React,{useEffect,useRef} from 'react';","import React from 'react';");fs.writeFileSync('src/narrative.jsx',s);
s=fs.readFileSync('src/main.jsx','utf8');s=s.replace("const theme = designs.find(d => d.slug === new URLSearchParams(location.search).get('theme'))","const requestedTheme = new URLSearchParams(location.search).get('theme')\nconst theme = designs.find(d => d.slug === requestedTheme || d.legacySlug === requestedTheme)");s+=`\nimport './fixed-scene.css'\n`;fs.writeFileSync('src/main.jsx',s);
s=fs.readFileSync('src/weddings.jsx','utf8');s=s.replace('storybook-preview\':\'\'} theme-', 'storybook-preview\':\'\'} preview-style-${d.sceneStyle||\'framed\'} theme-');s=s.replace('<strong>Aarav & Meera</strong>', '<>{d.overlay&&<img className="preview-scene-overlay" src={d.overlay} alt=""/>}{d.ornament===\'lanterns\'&&<div className="preview-lanterns" aria-hidden="true">{[0,1,2,3,4].map(i=><i key={i} style={{\'--n\':i}}/>)}</div>}</><strong>Aarav & Meera</strong>');fs.writeFileSync('src/weddings.jsx',s);
