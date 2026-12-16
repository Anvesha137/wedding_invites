import React from 'react';
import {direction} from './rituals';
import {wedding,ceremonyDate} from './wedding-config';
import {GaneshBlessing} from './invitation-details';

const cuts={
 ridge:[5,'y'],lantern:[7,'x'],doors:[2,'x'],fan:[6,'x'],garland:[3,'y'],reflection:[2,'y'],silk:[10,'x'],
 crescent:[2,'x'],pages:[1,'x'],fountain:[4,'x'],tide:[6,'y'],sail:[3,'x'],calendar:[1,'y'],meadow:[5,'x'],
 issue:[2,'y'],post:[3,'y'],camera:[8,'y'],orbit:[9,'x'],stage:[12,'x']
};
export function Threshold({design:d}){
 const {opening}=direction(d);
 if(!cuts[opening])return null;
 const [count,axis]=cuts[opening];
 return <div className={'threshold cut-'+axis} aria-hidden="true" style={{'--pieces':count}}>
 {Array.from({length:count},(_,i)=><div className="facet" key={i} style={{
 '--part':i,'--delay':(i*.065)+'s','--sign':i<count/2?-1:1,'--odd':i%2?1:-1,'--offset':(i-(count-1)/2)
 }}><img src={d.image} alt=""/></div>)}
 </div>
}
const chapterLabels={blessing:'The invitation',celebrate:'Our celebrations',countdown:'Save the date',story:'Our story',couple:'Meet the couple',gallery:'Our photographs'};
export function Arrival({design:d,heroRef,first}){
 const {opening}=direction(d);
 return <section id="welcome" ref={heroRef} tabIndex={-1} className={'arrival narrative-stage arrival-'+opening}>
 <figure><img src={d.image} alt={d.mood}/><figcaption>{d.city} &nbsp; · &nbsp; {ceremonyDate({year:'numeric'})}</figcaption></figure>
 <div className="arrival-print">
 <GaneshBlessing compact/>
 <p>{d.label}</p>
 <h1>{wedding.names[0]} <em>&amp;</em> {wedding.names[1]}</h1>
 <time dateTime={wedding.date}>{ceremonyDate()}</time>
 <div className="arrival-links"><a href={'#'+first}>{chapterLabels[first]} ↓</a><a href="#celebrate">Explore events ↗</a></div>
 </div></section>
}
