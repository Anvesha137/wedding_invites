import React from 'react'
import {wedding,ceremonyDate,eventTemplates,downloadCalendar} from './wedding-config'

const compositions = [
 ['horizon','serif','50% 69%'], ['horizon','script','50% 55%'],
 ['nocturne','serif','50% 78%'], ['arch','script','50% 61%'],
 ['portrait','script','50% 74%'], ['arcade','serif','50% 75%'],
 ['horizon','script','50% 72%'], ['arch','serif','50% 79%'],
 ['nocturne','script','50% 65%'], ['portrait','serif','50% 68%'],
 ['arcade','script','50% 74%'], ['coast','script','50% 73%'],
 ['portrait','modern','50% 72%'], ['arcade','modern','50% 70%'],
 ['arch','script','50% 79%'], ['press','modern','50% 74%'],
 ['coast','serif','50% 79%'], ['press','script','50% 73%'],
 ['nocturne','serif','50% 56%'], ['portrait','serif','50% 70%'],
 ['arch','serif','50% 60%'], ['arcade','script','50% 56%']
]
const firstLabel={couple:'Meet the couple',blessing:'Our invitation',story:'Our story',gallery:'Our photographs',countdown:'Save the date',celebrate:'The celebrations',visit:'Your stay',rsvp:'RSVP'}

export function Arrival({design:d,heroRef,first}){
 const [scene,face,crop]=compositions[Number(d.id)-1]
 const image=d.id==='22'?'/artwork/royal-mandap.webp':d.image
 return <section ref={heroRef} tabIndex={-1} id="welcome" className={'frontispiece narrative-stage scene-'+scene+' type-'+face} style={{'--crop-position':crop}}>
  <figure className="front-art">
   <picture>{d.portrait&&<source media="(max-aspect-ratio:1/1)" srcSet={d.portrait}/>}
    <img src={image} alt="" fetchpriority="high"/>
   </picture>
  </figure>
  <div className="front-copy">
   <div className="front-blessing">
    <img src="/artwork/ganesh-blessing.webp" alt="Lord Ganesha" width="88" height="96"/>
    <span lang="hi">॥ श्री गणेशाय नमः ॥</span>
   </div>
   <p className="front-kicker">{d.label||'The wedding of'}</p>
   <h1><span>{wedding.names[0]}</span><em>&amp;</em><span>{wedding.names[1]}</span></h1>
   <div className="front-details">
    <time dateTime={wedding.date}>{ceremonyDate({day:'numeric',month:'long',year:'numeric'})}</time>
    <span aria-hidden="true">✦</span><span>{d.city}</span>
   </div>
  </div>
  <div className="front-foot">
   <a href={'#'+first}>{firstLabel[first]||'Discover more'} <span aria-hidden="true">↓</span></a>
   <button type="button" onClick={()=>downloadCalendar(eventTemplates.find(e=>e.id==='pheras'),d)}>Add to calendar <span aria-hidden="true">+</span></button>
  </div>
 </section>
}
