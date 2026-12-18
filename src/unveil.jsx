import React from 'react'
import {wedding,ceremonyDate} from './wedding-config'

// Format, stationery colour, action, departure of the printed insert.
export const suites = [
 ['letter','#0a3945','Break the seal','translateY(-95%) rotate(-5deg)'],
 ['temple','#592339','Open the temple doors','translateZ(380px)'],
 ['light','#172950','Release the lanterns','translateY(-115%) scale(.55)'],
 ['doors','#802c22','Enter the palace','rotateY(65deg) translateZ(95px)'],
 ['silk','#ab546d','Untie the bow','rotateZ(-14deg) translateX(105%)'],
 ['temple','#193d2b','Step into the courtyard','translateY(-15%) scale(1.75)'],
 ['light','#9c4d1a','Welcome the sunrise','translateY(-52%) scale(1.35)'],
 ['letter','#8f3557','Open our letter','translateY(-65%) rotateY(-48deg)'],
 ['drape','#452247','Part the velvet','translateZ(-490px) rotate(9deg)'],
 ['book','#674268','Turn the first page','rotateY(-154deg)'],
 ['doors','#254736','Enter the garden','translateZ(255px) rotateX(-20deg)'],
 ['letter','#176975','Open our invitation','translateY(-80%) rotate(14deg)'],
 ['print','#224b93','Turn the postcard','rotateY(168deg) translateX(40%)'],
 ['book','#a84e31','Lift the date card','rotateX(145deg)'],
 ['silk','#526435','Unwrap the invitation','translateY(-55%) rotate(-25deg)'],
 ['book','#161719','Open the wedding issue','rotateY(135deg) translateZ(100px)'],
 ['letter','#a14727','Open the airmail','translateY(-82%) rotateX(40deg)'],
 ['print','#713f2c','Reveal the photograph','translate3d(18%,50%,320px) rotate(18deg)'],
 ['light','#121935','Follow the moon','scale(2.6) rotate(-20deg)'],
 ['drape','#181218','Raise the curtain','translateY(-95%) rotateX(34deg)'],
 ['scroll','#721933','Unroll the invitation','scaleY(.04)'],
 ['doors','#8a422b','Unlock the gates','translateZ(450px) rotateY(-8deg)']
]

function Carving(){
 return <svg className="tracery" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth=".55">
   {[97,92,76,70,38,33,12].map(r=><circle key={r} r={r}/>)}
   {Array.from({length:24},(_,i)=><path key={i} transform={'rotate('+i*15+')'} d="M0 -92Q-12 -78 0 -76Q12 -78 0 -92ZM0 -70Q-16 -53 0 -38Q16 -53 0 -70ZM0 -64Q-8 -52 0 -43Q8 -52 0 -64ZM0 -33Q-7 -19 0 -12Q7 -19 0 -33Z"/>)}
 </svg>
}

export function Unveil({d,enter,opening}){
 const [format,paper,action,exit]=suites[Number(d.id)-1]
 const portal=['doors','temple','drape'].includes(format)
 const free=portal||format==='light'
 return <div className={'unveil format-'+format} style={{'--stock':paper,'--leave':exit,'--vista':'url("'+(d.id==='22'?'/artwork/royal-mandap.webp':d.image)+'")'}}>
   <div className="vista" aria-hidden="true"/>
   {portal&&<div className="portico" aria-hidden="true">{['west','east'].map(side=><div key={side} className={'leaf-panel '+side}><i/>
     {['04','06','11'].includes(d.id)&&<div className="door-inlay"><Carving/></div>}
    </div>)}</div>}
   <div className="glints" aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} style={{left:(i*37%98)+'%',top:(i*71%95)+'%',animationDelay:(-i*.93)+'s','--journey':(8+i%6*4)+'s'}}/>)}</div>
   <div className="suite">
    <div className="parcel">
     {format==='letter'&&<div className="lining" aria-hidden="true"><Carving/></div>}
     <div className="insert">
      {!free&&<div className="miniature" aria-hidden="true"/>}
      <div className="letterpress">
       <div className="invocation"><img src="/artwork/ganesh-blessing.webp" alt="Lord Ganesha" fetchpriority="high"/><span lang="hi">॥ श्री गणेशाय नमः ॥</span></div>
       <h1 id="invitation-title">{wedding.names[0]} <i>&amp;</i> {wedding.names[1]}</h1>
       <div className="dateline"><time dateTime={wedding.date}>{ceremonyDate({day:'2-digit',month:'long',year:'numeric'})}</time><b>✦</b>{d.city}</div>
      </div>
     </div>
     {format==='letter'&&<div className="pocket" aria-hidden="true"><i/><i/><i><Carving/></i></div>}
     {format==='silk'&&<div className="sash" aria-hidden="true"><i/><i/></div>}
     {format==='scroll'&&<div className="rods" aria-hidden="true"><i/><i/></div>}
     <div className="lotus" aria-hidden="true"><img src="/artwork/lotus-wax.png" alt="" fetchpriority="high"/></div>
    </div>
    <div className="instruction">{action}</div>
   </div>
   <button type="button" className="open-suite" aria-label={action+' · Tap to open invitation with music'} onClick={()=>enter(true)} disabled={opening}/>
   <button type="button" className="quiet-suite" onClick={()=>enter(false)} disabled={opening}>Open without music</button>
 </div>
}
