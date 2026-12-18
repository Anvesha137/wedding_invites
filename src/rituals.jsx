import React,{useRef,useState} from 'react';
import {eventTemplates,wedding,downloadCalendar,mapsLink} from './wedding-config';

// The same five invitations can be explored as a map, a programme, a deck or a book.
const directions=[
 ['summit','Across the mountains','Follow the trail','ridge','trail'],
 ['lotus','The sacred courtyard','Enter the temple','sanctum','petals'],
 ['rooftop','Under the city lights','Release a lantern','lantern','film'],
 ['durbar','The palace diary','Open the palace','doors','book'],
 ['waltz','A dance in five acts','Begin the dance','fan','fan'],
 ['garland','Flowers & blessings','Light the lamp','garland','steps'],
 ['reflection','Two days together','Follow the light','reflection','days'],
 ['silk','Threads of love','Unfold the silk','silk','ribbon'],
 ['crescent','An evening in bloom','Part the arch','crescent','moon'],
 ['pressed','The garden journal','Turn the page','pages','herbarium'],
 ['fountain','Along the garden path','Enter the gardens','fountain','tiles'],
 ['shore','By the water','Follow the tide','tide','shore'],
 ['island','Island itinerary','Set sail','sail','compass'],
 ['calendar','The wedding weekend','Reveal the date','calendar','calendar'],
 ['meadow','In the hills','Step into spring','meadow','bouquet'],
 ['issue','The celebrations','Open the issue','issue','index'],
 ['voyage','Wish you were here','Unseal the postcard','post','stamps'],
 ['instant','Five little memories','Develop the photo','camera','stack'],
 ['orbit','Written in the stars','Align the stars','orbit','orbit'],
 ['marquee','The evening programme','Raise the curtain','stage','programme'],
 ['decree','By royal invitation','Unroll the invitation','scroll','seal'],
 ['court','A walk through the palace','Unlock the gates','court','windows']
];
export function direction(d){
 const [id,title,action,opening,mode]=directions[Number(d.id)-1];
 return {id,title,action,opening,mode};
}
const motifs=['vine','rhythm','sun','fire','stars'];
const colours=['#385a43','#4b345f','#a55a08','#902f28','#26385a'];
const ordinal=i=>String(i+1).padStart(2,'0');
const palettes=[['#558359','#e2ac3c','#edb5b3'],['#633468','#203a67','#cda465'],['#ffbc00','#fc8131','#fffaf1'],['#a62037','#e3b661','#fdc6af'],['#171729','#97829f','#f6d9b1']]
function photo(d,e){return d.storybook&&!d.realEvents?'/artwork/illustrated/events/'+e.id+'.webp':e.image}

function Motif({index}){
 return <svg className={'ritual-mark '+motifs[index]} viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
 {index===0&&<><path pathLength="1" d="M18 106Q75 88 67 40Q58 10 35 31T43 64Q59 65 55 49Q50 40 46 48"/>{[0,1,2,3,4].map(i=><path key={i} transform={'translate('+(60-i*i*1.5)+' '+(41+i*12)+') rotate('+(i*9)+')'} d="M5 0q8-18 25-16Q24 2 5 0Z"/>)}</>}
 {index===1&&Array.from({length:16},(_,i)=><path key={i} style={{animationDelay:-i*.13+'s'}} d={'M'+(15+6*i)+' 60v-'+(9+Math.abs(29*Math.sin(i)))+'M'+(15+6*i)+' 60v'+(9+Math.abs(29*Math.sin(i)))}/>)}
 {index===2&&<><circle cx="60" cy="60" r="22"/>{Array.from({length:24},(_,i)=><path key={i} d={i%2?'M60 29V9':'M60 31Q47 22 60 12Q73 22 60 31Z'} transform={'rotate('+i*15+' 60 60)'}/>)}</>}
 {index===3&&<><path d="M60 9C75 40 34 44 47 71Q58 62 59 49C90 70 67 91 58 91C15 87 33 48 60 9ZM20 94Q60 111 100 94M30 104H90"/><path d="M76 33Q111 66 77 87Q90 64 76 33Z"/></>}
 {index===4&&[0,1,2,3,4,5,6,7].map(i=><path key={i} transform={'rotate('+45*i+' 60 60)'} d="M60 8L65 41L60 51L55 41Z"/>)}
 </svg>
}

export function Rituals({d}){
 const [active,setActive]=useState(0),[all,setAll]=useState(true);
 const touch=useRef(null),stage=useRef(null);
 const {id,title,mode}=direction(d);
 const choose=i=>{
   setActive((i+5)%5);setAll(false);
   requestAnimationFrame(()=>{
     const node=stage.current;if(!node)return;
     const bounds=node.getBoundingClientRect();
     if(bounds.top < -80 || bounds.top > innerHeight*.42){
       node.scrollIntoView({block:'start',behavior:node.closest('.motion-off')?'instant':'smooth'});
     }
   });
 };
 
 const key=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();choose(active+(e.key==='ArrowRight'?1:-1))}};
 const nav=<div className="ritual-nav" role="group" aria-label="Choose a celebration" onKeyDown={key}>
 {eventTemplates.map((e,i)=><button key={e.id} type="button" aria-label={e.name} aria-pressed={!all&&i===active} onClick={()=>choose(i)}
 style={{'--n':i,'--art':'url('+photo(d,e)+')','--angle':(i-2)*13+'deg','--lift':Math.abs(i-2)*10+'px','--tone':colours[i]}}>
 <span className="nav-art"/><span className="nav-no">{ordinal(i)}</span><span className="nav-name">{e.name}</span><time>{e.time}</time></button>)}
 </div>;
 const pager=<div className="ritual-pager"><button type="button" aria-label="Previous celebration" onClick={()=>choose(active-1)}>←</button><span aria-live="polite" aria-atomic="true"><span className="ritual-reader">{eventTemplates[active].name} </span>{ordinal(active)} &nbsp; / &nbsp; 05</span><button type="button" aria-label="Next celebration" onClick={()=>choose(active+1)}>→</button></div>;
 const list=<div className="ritual-panels" ref={stage} onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0]:null}} onTouchEnd={e=>{
 if(!touch.current||all)return;const x=e.changedTouches[0].clientX-touch.current.clientX,y=e.changedTouches[0].clientY-touch.current.clientY;
 if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.5)choose(active+(x<0?1:-1));touch.current=null;
 }}>
 {eventTemplates.map((e,i)=><article key={e.id} hidden={!all&&active!==i} className={'ritual-card event-'+e.id} id={'ritual-'+e.id} style={{'--n':i,'--tone':colours[i]}}>
 <div className="event-photo"><img src={photo(d,e)} alt={e.imageAlt} loading="lazy"/><div className="ritual-flecks" aria-hidden="true">{Array.from({length:11},(_,j)=><b key={j} style={{'--j':j,left:(j*37%98)+'%'}}/>)}</div></div>
 <div className="ritual-copy">
 <header><Motif index={i}/><div><time dateTime={e.start}>{e.day} · {e.time} IST</time><h3>{e.name}</h3></div></header>
 <p>{e.note}</p>
 <dl><div><dt>Venue</dt><dd>{e.venue}<br/>{wedding.venue.name}, {d.city}</dd></div><div><dt>Dress code</dt><dd>{e.dress}<span className="fabric" aria-hidden="true">{palettes[i].map(c=><i key={c} style={{backgroundColor:c}}/>)}</span></dd></div></dl>
 <div className="ritual-actions"><a href={mapsLink(e.mapsQuery||wedding.venue.mapsQuery||d.city+' India')} target="_blank" rel="noreferrer">Google Maps ↗</a><button onClick={()=>downloadCalendar(e,d)}>Add to Calendar +</button></div>
 </div></article>)}
 </div>;
 const bottom=['film','fan','shore','stack','stamps','seal'].includes(mode);
 return <section id="celebrate" className={'w-section rituals rituals-'+id+' mode-'+mode+(all?' full-programme':'')}>
 <div className="ritual-heading"><div><span>{eventTemplates[0].day} – {eventTemplates.at(-1).day} · {d.city}</span><h2>{title}</h2></div><button type="button" aria-pressed={all} onClick={()=>setAll(v=>!v)}>{all?'Explore one at a time':'View all five'}</button></div>
 {all&&<div className="running-order" aria-label="Jump to a celebration">{eventTemplates.map((e,i)=>
   <a href={'#ritual-'+e.id} key={e.id}><span>{ordinal(i)}</span>{e.name}</a>)}</div>}
 <div className="ritual-layout">{!all&&!bottom&&nav}{list}{!all&&bottom&&nav}{!all&&pager}</div>
 </section>
}
