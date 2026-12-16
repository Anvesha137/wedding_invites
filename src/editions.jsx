import React from 'react';
import {wedding,ceremonyDate} from './wedding-config';
import {GaneshBlessing} from './invitation-details';

export function EditionTitle({design:d,preview=false}){
 const [a,b]=wedding.names,stamp=ceremonyDate({day:'2-digit',month:'short',year:'numeric'});
 const Title=preview?'strong':'h1';
 const names=<Title className="edition-names" id={preview?undefined:'invitation-title'}><span>{a}</span><i>{d.join}</i><span>{b}</span></Title>;
 const date=<time className="edition-date" dateTime={wedding.date}>{stamp}</time>;
 const blessing=preview?<img loading="lazy" className="edition-icon" src="/artwork/ganesh-blessing.webp" alt="Lord Ganesha"/>:<GaneshBlessing compact/>;
 const place=<span className="edition-place">{d.city}</span>;
 const line=<span className="edition-rule" aria-hidden="true">✦</span>;
 const monogram=<span className="edition-monogram" aria-hidden="true">{a[0]}{b[0]}</span>;
 const label=<span className="edition-label">{d.label}</span>;
 const parts={a:names,b:blessing,c:date,d:place,e:line,f:monogram,g:label};
 return <div className="edition-type">{[...d.typeset].map(k=><React.Fragment key={k}>{parts[k]}</React.Fragment>)}</div>
}

export function EditionPreview({design:d}){
 return <div className={'edition-preview edition-'+d.id} style={{'--paper-tone':d.bg,'--print':d.sceneInk,'--foil':d.accent}}>
  <img className="edition-art" src={d.thumbnail} loading="lazy" alt={d.mood}/>
  <EditionTitle design={d} preview/>
 </div>
}

export function EditionCover({design:d}){
 return <div className="edition-cover opening-scene" aria-hidden="true">
   <div className="edition-wash" style={{backgroundImage:'url('+d.image+')'}}/>
   <div className="edition-panel"><img className="edition-art" src={d.image} alt="" fetchpriority="high"/></div>
   <div className="edition-dust">{Array.from({length:14},(_,i)=><i key={i} style={{left:(i*37%98)+'%',animationDelay:-i*1.37+'s'}}/>)}</div>
 </div>
}
