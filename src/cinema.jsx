import React,{useEffect,useRef,useState} from 'react';
import {ceremonyDate} from './wedding-config';
import {cinemaProfile,cameraState} from './cinema-config';

export function useCinema(root,enabled,opened){
 useEffect(()=>{
  const el=root.current;if(!el)return;let frame=0,x=0,y=0;const cards=[...el.querySelectorAll('.ritual-card,.album-photo,.person-card,.arrival figure,.story-timeline article')];
  function update(){frame=0;const c=enabled&&opened?cameraState(scrollY,innerHeight,x,y):cameraState(0,1);
   for(const [key,value] of Object.entries(c))el.style.setProperty('--camera-'+key,String(value));
   if(!enabled||!opened)return;
   const rects=cards.map(card=>card.getBoundingClientRect());
   rects.forEach((rect,i)=>{
     if(!rect.height||rect.bottom < -120||rect.top>innerHeight+120)return;
     const progress=(rect.top+rect.height/2-innerHeight/2)/((innerHeight+rect.height)/2);
     cards[i].style.setProperty('--local-depth', Math.max(-1,Math.min(1,progress)).toFixed(3));
     if(rect.top<innerHeight*.97)cards[i].classList.add('in-frame');
   });
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const watch=enabled&&opened&&typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;
  if(watch)cards.forEach(card=>watch.observe(card));
  const pointer=e=>{if(e.pointerType!=='mouse')return;x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;schedule()};
  const reset=()=>{x=0;y=0;schedule()};update();
  if(enabled&&opened){addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pointermove',pointer,{passive:true});document.documentElement.addEventListener('pointerleave',reset);}
  return()=>{watch?.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);removeEventListener('pointermove',pointer);document.documentElement.removeEventListener('pointerleave',reset)};
 },[root,enabled,opened]);
}

export function CinemaAtmosphere({design:d}){const p=cinemaProfile(d);return <div className={`cinema-atmosphere atmosphere-${p.atmosphere}`} aria-hidden="true"><div className="cinema-aura"/><div className="cinema-halo"/>{Array.from({length:18},(_,i)=><i className="cinema-mote" key={i} style={{'--n':i,'--x':`${(i*43+7)%100}%`,'--delay':`${-i*1.7}s`,'--duration':`${12+i%6*3}s`,'--size':`${5+i%4*4}px`}}/>)}<svg className="cinema-flight" viewBox="0 0 140 60"><path className="flight-wing" d="M70 38Q37 5 8 22Q35 22 70 38M70 38Q103 5 132 22Q105 22 70 38"/></svg><div className="cinema-foreground"><span/><span/></div></div>}

export function CinemaPortal({design:d}){const p=cinemaProfile(d);return <div className={`cinema-portal portal-${p.entrance}`} aria-hidden="true" style={{'--portal-image':`url("${d.image}")`}}><div className="portal-light"/><div className="portal-architecture">{[0,1,2].map(i=><div key={i} className="portal-arch" style={{'--i':i}}/>)}</div><div className="portal-leaf portal-leaf-left"/><div className="portal-leaf portal-leaf-right"/><div className="portal-iris"/><div className="portal-thread"/></div>}

export function CinematicDate({design:d}){const p=cinemaProfile(d);const [revealed,setRevealed]=useState(false);const button=useRef(null);const descriptions={moon:'Move the moon',doors:'Open the golden doors',lantern:'Release the lantern',bloom:'Let our story bloom',ribbon:'Untie the ribbon',envelope:'Open our letter',curtain:'Raise the curtain',tide:'Part the waves'};return <div className={`cinema-date date-${p.date} ${revealed?'is-unsealed':''}`}>
 <div className="cinema-date-stage"><div className="cinema-date-message" aria-hidden={!revealed}><span>SAVE OUR DATE</span><strong>{ceremonyDate()}</strong><em>A beautiful beginning.</em></div><div className="date-cover" aria-hidden="true"><i/><i/><span>{descriptions[p.date]}</span></div><div className="date-sparkles" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i} style={{'--n':i}}/>)}</div></div>
 <button ref={button} type="button" aria-expanded={revealed} onClick={()=>setRevealed(v=>!v)}>{revealed?'Replay the reveal ↻':'Tap to reveal the date ✧'}</button><span className="cinema-date-announcement" role="status">{revealed?`Save the date: ${ceremonyDate()}`:''}</span>
 </div>}
