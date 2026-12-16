import React from 'react';

function Bell({side}) {
  return <svg className={'mandir-bell '+side} viewBox="0 0 90 300">
    <defs><linearGradient id={'brass-'+side}><stop stopColor="#744125"/><stop offset=".28" stopColor="#ffdf8e"/><stop offset=".55" stopColor="#af6336"/><stop offset=".84" stopColor="#ffe7aa"/><stop offset="1" stopColor="#70421d"/></linearGradient></defs>
    <g fill={'url(#brass-'+side+')'}>
      <path d="M43 0h4v214h-4z"/>
      {Array.from({length:18},(_,i)=><circle key={i} cx="45" cy={8+i*11} r={i%4?3:6}/>)}
      <circle cx="45" cy="214" r="8"/><circle cx="45" cy="274" r="9"/>
      <path d="M7 270C27 259 11 225 45 219C79 225 63 259 83 270Z"/>
      <rect x="4" y="267" width="82" height="7" rx="3"/>
      <path d="M20 250H70M16 261H74M27 233H63" stroke="#65331b" fill="none"/>
    </g>
  </svg>
}

export function AyodhyaScene({design,opening,opened}) {
  return <div className={'fixed-invitation-scene mandir '+(opened?'inside':opening?'entering':'arrival')} aria-hidden="true">
    <picture><source media="(max-aspect-ratio: 1/1)" srcSet={design.portrait}/><img alt="" src={design.image} fetchpriority="high"/></picture>
    <div className="mandir-veil"/>
    <div className="mandir-sky">{Array.from({length:35},(_,i)=><b key={i} style={{left:(i*37%97+1)+'%',top:(i*29%93)+'%',animationDelay:-i*.73+'s'}}/>)}</div>
    <div className="mandir-lights">{Array.from({length:16},(_,i)=><i key={i} style={{left:(i*47%98)+'%',animationDelay:-i*1.13+'s'}}/>)}</div>
    <Bell side="east"/><Bell side="west"/>
  </div>
}
