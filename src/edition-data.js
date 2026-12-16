// Cover reading order: blessing, names, date, destination, rule, monogram, introduction.
const editions=[
 ['beacd','&','Under the stars','Moonlit peaks and a palace above the clouds','#0b3341','#ffedc6','#e0ba75'],
 null,
 ['bgadc','weds','The city lights up','A rooftop wedding under a sky of lanterns','#15305b','#ffedce','#f3bc73'],
 ['bfeca','&','A royal union','A sandstone palace in the evening sun','#542822','#fff1d8','#ecbf84'],
 ['bacd','and','Dancing into forever','A lakeside dance beneath blush wisteria','#fce2df','#632843','#974566'],
 ['bdace','&','A temple celebration','Brass lamps, jasmine and a golden gopuram','#f9efd9','#173e30','#856125'],
 ['bgaec','&','Together in love','Marigolds and a golden reflection at dusk','#fbe3c8','#622716','#894021'],
 ['bcad','and','With our families','Silk, lotus flowers and a garden at dawn','#ffe7ec','#6e2444','#953d60'],
 ['beagc','&','A night to remember','Moonlight through a marble arch','#331b3d','#fff0da','#e6bf84'],
 ['bagc','+','Once upon a time','A glasshouse beneath a canopy of wisteria','#f8eaf6','#56325e','#885577'],
 ['bfadc','&','A garden celebration','A Mughal garden along a reflecting pool','#e7ebdd','#244634','#815d34'],
 ['bdgac','and','Meet us by the sea','A barefoot celebration on the Goa coast','#fff2da','#164a50','#90502a'],
 ['bdaec','×','An island wedding','Whitewashed steps overlooking the Aegean','#faf7ec','#163e81','#265da1'],
 ['bgcea','&','Save the date','A Jaipur skyline in golden light','#ffebce','#6d3420','#9a4f30'],
 ['bgace','&','Among the wildflowers','A flower arch above the tea gardens','#eff0df','#354e33','#716322'],
 ['bdagc','/','The wedding issue','A monochrome fashion portrait in Mumbai','#f7f3ec','#23201f','#66392d'],
 ['bgdac','&','A postcard from','Sailboats and lemon groves on the coast','#fff0cf','#334643','#a64930'],
 ['bafc','+','Our favourite day','A golden hour photograph on film','#ffeed8','#60372f','#954936'],
 ['bfeac','&','Written in the stars','A full moon over a candlelit lake','#101e39','#f9edd8','#efcc89'],
 ['bgeac','&','An evening with','Orchids, crystal and a black marble staircase','#161516','#fff0d5','#e2bd81']
];
export function applyEditions(designs){
 editions.forEach((row,i)=>{
  if(!row)return;
  const d=designs[i], [typeset,join,label,mood,bg,ink,accent]=row;
  const image=i===3?d.image:'/artwork/editions/'+d.id+'.webp';
  Object.assign(d,{typeset,join,label,mood,bg,ink,accent,image,thumbnail:image.replace('.webp','-preview.webp'),sceneInk:ink,ornament:'none',overlay:null,edition:true,realEvents:[3,4,5,7,8,12,13,14,16,17,18,20].includes(i+1)});
 });
}
