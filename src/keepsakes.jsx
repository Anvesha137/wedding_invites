import React from 'react'

// Each engraving is drawn in a 64-unit circle. The release vector is relative
// to the seal so the same gesture works on a phone or a wide display.
export const emblems = {
 ridge:['M6 46 21 25 28 35 39 16 58 46Z M32 28 39 32 44 25 M13 33a13 13 0 0 1 22-13','translateY(-40vh) scale(4) rotateX(55deg)'],
 sanctum:['M12 43Q20 38 20 26Q20 14 32 14T44 26Q44 38 52 43ZM16 38H48M27 43Q32 58 37 43M32 14V8','rotate(-35deg) rotateY(180deg) scale(2.5)'],
 lantern:['M23 12H41V17Q61 32 41 44H23Q3 32 23 17ZM23 17H41M23 44V49H41V44M32 49V58M28 17Q18 32 28 44M36 17Q46 32 36 44','translate(12vw,-92vh) rotate(15deg)'],
 doors:['M13 51V27Q13 17 32 9Q51 17 51 27V51ZM32 9V51M26 32V38M38 32V38M18 24H46','perspective(220px) rotateY(-87deg) scale(5)'],
 fan:['M32 49 7 28Q32-2 57 28ZM32 49 17 19M32 49 26 15M32 49 38 15M32 49 47 19M19 38Q32 23 45 38','rotate(215deg) translateY(20vh) scale(4)'],
 garland:['M9 34Q32 62 55 34ZM32 34Q16 27 34 8Q34 16 40 22Q43 30 32 34ZM17 52H47','translateY(-22vh) scaleY(6) scaleX(.15)'],
 reflection:['M10 31H54M17 31A15 15 0 0 1 47 31M15 37H49M20 43H44M26 49H38M32 6V11M12 13 16 17M52 13 48 17','translateY(-48vh) scale(7)'],
 silk:['M32 31Q6 6 11 35Q13 45 32 31Q58 6 53 35Q51 45 32 31ZM32 31Q30 45 16 51M32 31Q33 43 48 51','rotateY(355deg) scaleX(8) scaleY(.2)'],
 crescent:['M33 10A22 22 0 1 0 54 38A20 20 0 0 1 33 10ZM44 13 47 21 54 24 47 26 44 34 41 26 34 24 41 21Z','translate(32vw,-36vh) rotate(-115deg) scale(3)'],
 pages:['M10 16Q21 13 32 22Q43 13 54 16V47Q43 44 32 50Q21 44 10 47ZM32 22V50M16 25 26 28M38 28 48 25','perspective(300px) translateX(-35vw) rotateY(-145deg)'],
 fountain:['M10 34Q32 56 54 34ZM32 45V52M19 53H45M32 33C22 1 8 17 13 24M32 33C42 1 56 17 51 24M32 28V8','translateY(-56vh) rotateX(260deg)'],
 tide:['M9 25Q20 14 32 25T55 25M9 34Q20 23 32 34T55 34M9 43Q20 32 32 43T55 43','translate(-55vw,-18vh) rotate(-25deg) scaleX(5)'],
 sail:['M8 42H56L46 51H18ZM29 38V10L10 38ZM35 19V38H50Z','translate(56vw,-28vh) rotate(22deg) scale(.3)'],
 calendar:['M12 16H52V50H12ZM12 25H52M22 11V21M42 11V21M21 34H25M30 34H34M39 34H43M21 41H25M30 41H34','perspective(180px) translateY(-54vh) rotateX(145deg)'],
 meadow:['M32 32C2 7 56 4 32 32C58 1 62 56 32 32C61 59 7 61 32 32C5 61 3 7 32 32Z','translate(-22vw,-68vh) rotate(440deg) scale(1.8)'],
 issue:['M16 10H48V54H16ZM22 18H42M22 25H42V39H22ZM22 46H34','translateX(54vw) skewY(-22deg) scaleY(4)'],
 post:['M8 16H56V48H8ZM8 16 32 36 56 16M8 48 25 30M39 30 56 48','translate(42vw,-72vh) rotate(52deg)'],
 camera:['M9 21H21L25 15H39L43 21H55V48H9ZM43 34A11 11 0 1 1 21 34A11 11 0 1 1 43 34M46 26H50','scale(9) rotate(90deg)'],
 orbit:['M42 32A10 10 0 1 1 22 32A10 10 0 1 1 42 32M8 44C0 28 48 6 56 20S16 60 8 44ZM32 6V16M27 11H37','translateY(-34vh) rotate(540deg) scale(6)'],
 stage:['M10 14H54V50L42 41Q54 28 54 14Q32 42 10 14Q10 28 22 41L10 50ZM17 36H11M47 36H53','translateY(-100vh) scaleX(3)'],
 scroll:['M16 13H51Q59 13 55 21H45M16 13Q23 13 23 21V46Q23 53 16 53H46Q51 53 51 46V21M16 13Q9 13 12 21H23M23 45H11Q8 53 16 53M29 28H44M29 35H40','rotateX(360deg) translateY(-44vh) scaleX(4)'],
 court:['M27 32A12 12 0 1 1 37 32V53H28V47H33V41H27ZM36 20A4 4 0 1 1 28 20A4 4 0 1 1 36 20','rotate(96deg) scale(.08)']
}

export function Signet({kind}) {
 const [path] = emblems[kind]
 return <svg className="engraving" viewBox="0 0 64 64" aria-hidden="true">
   <circle cx="32" cy="32" r="30" strokeWidth=".6"/>
   <circle cx="32" cy="32" r="27" strokeDasharray="1 2.65"/>
   <path d={path} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65"/>
 </svg>
}

export function Release({kind}) {
 return <div className="release" aria-hidden="true" style={{'--release':emblems[kind][1]}}>
   <Signet kind={kind}/>
   {Array.from({length:18},(_,i)=><i key={i} style={{'--ray':i*20+'deg','--distance':(20+i*7%35)+'vmin','--lag':i%5*.055+'s'}}/>)}
 </div>
}
