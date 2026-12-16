// Each invitation has its own entrance, atmosphere, card choreography and date interaction.
const rows=[
 ['mountain','eclipse','stars','orbit','moon','oval'],
 ['temple','doors','embers','sanctuary','doors','arch'],
 ['lantern-city','rise','lanterns','lift','lantern','stagger'],
 ['sunset-palace','doors','petals','palace','doors','arch'],
 ['rose-garden','bloom','petals','bloom','bloom','oval'],
 ['silk-lanterns','curtain','lanterns','silk','ribbon','stagger'],
 ['saffron-sky','rise','confetti','festival','lantern','ticket'],
 ['petal-letter','fold','petals','letter','envelope','letter'],
 ['rose-theatre','curtain','petals','theatre','curtain','arch'],
 ['watercolour','bloom','confetti','paint','bloom','organic'],
 ['garden-poem','doors','petals','garden','ribbon','arch'],
 ['ocean','wave','bubbles','wave','tide','landscape'],
 ['blue-riviera','split','bubbles','riviera','tide','oval'],
 ['save-the-date','shutter','embers','shutter','envelope','ticket'],
 ['wildflower','bloom','petals','meadow','bloom','organic'],
 ['editorial','split','embers','editorial','envelope','letter'],
 ['postcard','fold','bubbles','postcard','tide','landscape'],
 ['polaroid','shutter','confetti','memory','envelope','letter'],
 ['celestial','eclipse','stars','constellation','moon','oval'],
 ['black-tie','curtain','stars','gala','curtain','ticket'],
 ['royal-scroll','fold','embers','scroll','ribbon','arch'],
 ['palace-garden','doors','petals','courtyard','doors','arch'],
];
export function cinemaProfile(d){const r=rows[Number(d.id)-1];return {name:r[0],entrance:r[1],atmosphere:r[2],card:r[3],date:r[4],shape:r[5],duration:2800};}
export function cameraState(scroll,viewport,x=0,y=0){
 const p=Math.max(0,scroll)/Math.max(1,viewport);
 return {zoom:1+Math.min(p,1)*.12+Math.sin(p*.55)*.025,depth:Math.min(p,1),x:Math.max(-1,Math.min(1,x))*12,y:Math.max(-1,Math.min(1,y))*8,drift:Math.sin(p*.35)*22};
}
