import {applyEditions} from './edition-data.js';
export const designs=[
['Madhubani Love Story','Heritage','madhubani','#f5e4b9','#c23c31','#343e30','Mithila'],['Warli Wedding Tales','Heritage','warli','#91432e','#efd9b7','#fff4dd','Nashik'],['Mughal Miniature','Royal','mughal','#dfe8d8','#ac693d','#254638','Agra'],['The Jaipur Palace','Royal','jaipur','#f2c8b4','#a23e36','#713b30','Jaipur'],['Pichwai Garden','Heritage','pichwai','#193f36','#e8ba75','#fff0ce','Udaipur'],['Kalamkari Keepsake','Heritage','kalamkari','#eee0bf','#9c432c','#353d36','Hyderabad'],['Phulkari Phere','Heritage','phulkari','#a32059','#ffb92f','#fff5d6','Amritsar'],['Alpana in Bloom','Heritage','alpana','#af302d','#ffedca','#fff5df','Kolkata'],['Temple Gold','Royal','temple','#f3e6bf','#b88424','#633d20','Chennai'],['Kashmir Papier','Heritage','kashmir','#f0dfc8','#ae5236','#384a43','Srinagar'],['Truck Art Baraat','Playful','truck','#08777e','#ffce35','#fff6dc','Delhi'],['Googly Woogly','Playful','doodle','#fff0d8','#ec765b','#403f5f','Bengaluru'],['The Blue Toile','Romantic','toile','#edf2f3','#5d82a6','#2f527b','Pondicherry'],['Watercolour Vows','Romantic','watercolour','#fff4ed','#c57c91','#67505b','Pune'],['Wildflower Weekend','Romantic','wildflower','#eff0df','#a18945','#45533e','Coorg'],['The Editorial','Modern','editorial','#f5f2e9','#b14432','#242421','Mumbai'],['Postcard from Forever','Modern','postcard','#e9dfbf','#bd573d','#395956','Goa'],['The Polaroid Album','Playful','polaroid','#eadfcf','#a1593d','#4b453e','Lonavala'],['Celestial Union','Luxury','celestial','#151e36','#d5b875','#f1e8d5','Jaisalmer'],['Black Tie Affair','Luxury','blacktie','#181918','#c7ae77','#f3ead5','New Delhi']
].map((d,i)=>({id:String(i+1).padStart(2,'0'),name:d[0],category:d[1],art:d[2],bg:d[3],accent:d[4],ink:d[5],city:d[6],slug:d[0].toLowerCase().replaceAll(' ','-'),mood:['Folk tales, fish & lotus borders','Earth, rhythm & dancing figures','Miniature gardens & royal arches','Pink sandstone & palace grandeur','Lotus ponds & peacock gardens','Ink-drawn vines & heritage textiles','Vivid colour & embroidered geometry','Rice-paste circles & Bengali red','Temple silhouettes & brass lamps','Chinar leaves & painted florals','Desi maximalism & painted lettering','Little doodles & a great big love','Powder-blue storybook landscapes','Soft petals & painted washes','Meadow stems & open-air romance','Oversized type & beautiful restraint','Travel stamps & vintage postcards','Paper scraps & everyday memories','Moon phases & golden constellations','Midnight black & champagne gold'][i],line:['A story drawn in a thousand little details.','Two hearts. One village. A whole lot of dancing.','Meet us where the gardens bloom.','A royal welcome. A very personal forever.','In a garden of blessings, our forever begins.','Woven together, for all our tomorrows.','Big love. Bright colours. Bigger celebrations.','A circle of love, a lifetime of belonging.','With blessings, we begin.','A love letter from the valley.','Horn OK please. Shaadi on full volume.','You, me & all our favourite humans.','Our next chapter looks like a fairytale.','Love, in all its softest colours.','Come for the vows. Stay for the weekend.','A very good reason to get dressed up.','Our next adventure has your name on it.','All our favourite moments led us here.','Some things are written in the stars.','An evening to remember. A lifetime to follow.'][i]}));

designs.push({id:'21',name:'The Royal Scroll',category:'Royal',art:'royalscroll',bg:'#f3f3e9',accent:'#b39150',ink:'#702338',city:'Udaipur',slug:'the-royal-scroll',mood:'Burgundy scrolls, palace gardens & golden elephants',line:'An invitation fit for our forever.'});

designs.push({id:'22',name:'The Palace Garden Invite',category:'Royal',art:'palacegarden',bg:'#fcf3ec',accent:'#bd9a5a',ink:'#8b425b',city:'Jaisalmer',slug:'the-palace-garden-invite',mood:'Carved doors, pastel florals & an illustrated celebration',line:'Two souls, one heart, one beautiful journey.'});

for(const d of designs){d.image=Number(d.id)<=20?`/artwork/illustrated/${d.art}.webp`:d.id==='21'?'/artwork/royal-mandap.webp':'/artwork/palace-doors.webp';d.thumbnail=Number(d.id)<=20?`/artwork/illustrated/${d.art}-preview.webp`:d.image;}

for(const d of designs){d.storybook=Number(d.id)<=20;d.ornament=['stars','petals','lanterns'][Number(d.id)%3];d.composition=['arch','medallion','folio','scallop','theatre'][Number(d.id)%5];}

const sceneInks={warli:'#643b24',phulkari:'#742649',alpana:'#7b2826',jaipur:'#fff1d2',temple:'#34463a',kashmir:'#f7e4b3'};for(const d of designs)d.sceneInk=sceneInks[d.art]||d.ink;

// Public catalogue names, implemented with our own artwork and source.
const referenceCollection=[
 ['Mountain','/artwork/fixed/blue-canvas.webp','#073e51','#d5bd75','stars','mountain','Mussoorie'],
 ['Ayodhya','/artwork/fixed/temple-valley.webp','#726278','#fff1ca','stars','temple','Ayodhya'],
 ['City','/artwork/fixed/blue-canvas.webp','#326b83','#fff4cc','lanterns','lantern','Jaipur'],
 ['City 2','/artwork/themes/jaipur.webp','#a77c56','#fff1c9','none','palace','Jaipur'],
 ['City 3','/artwork/fixed/rose-sky.webp','#c982a7','#fff3cc','petals','rose','Jaipur'],
 ['Meenaya','/artwork/fixed/blue-canvas.webp','#326b83','#fff1d3','lanterns','lantern','Chennai'],
 ['Laavan','/artwork/fixed/saffron-sky.webp','#d58d85','#fff4dd','lanterns','sunset','Amritsar'],
 ['Meenaya 2','/artwork/fixed/rose-sky.webp','#c982a7','#fff3cc','petals','rose','Chennai'],
 ['Raabta 2','/artwork/fixed/rose-sky.webp','#c982a7','#fff3cc','petals','rose','Hyderabad'],
 ['Whimsical','/artwork/illustrated/watercolour.webp','#f6e7e7','#674756','petals','framed','Pune'],
 ['Raabta','/artwork/illustrated/mughal.webp','#dfe6ce','#344e40','stars','framed','Agra'],
 ['Beach','/artwork/illustrated/postcard.webp','#f3cfad','#634c40','none','framed','Goa'],
 ['Thalassa','/artwork/illustrated/toile.webp','#e9ebdd','#32557a','none','framed','Pondicherry'],
 ['Save the date (City 2)','/artwork/themes/jaipur.webp','#a77c56','#fff1c9','none','palace','Jaipur']
];
referenceCollection.forEach((r,i)=>{const d=designs[i];d.legacySlug=d.slug;d.name=r[0];d.slug=r[0].toLowerCase().replace(/[()]/g,'').replaceAll(' ','-');d.image=r[1];d.thumbnail=r[1].replace('.webp','-preview.webp');d.bg=r[2];d.ink=r[3];d.sceneInk=r[3];d.accent=r[3];d.ornament=r[4];d.sceneStyle=r[5];d.city=r[6];d.reference=true;d.mood='A continuous '+r[5]+' scene with layered invitation details';d.line='Together with our families, we invite you to celebrate.';if(i===0)d.overlay='/artwork/fixed/mountain-frame.webp';});

Object.assign(designs.find(d=>d.slug==='ayodhya'),{image:'/artwork/fixed/ayodhya-wide.webp', portrait:'/artwork/fixed/ayodhya-phone.webp',thumbnail:'/artwork/fixed/ayodhya-phone-preview.webp',bg:'#392341',ink:'#fff0dc',accent:'#f3cd91',sceneInk:'#ffebd4',mood:'A starlit temple, a rose-petal aisle and a thousand lights'});

applyEditions(designs);

// This standalone edition has its own renderer, soundtrack and wedding data.
export const collection = [...designs, {
  id: '23', slug: 'royal-indian-wedding', name: 'Royal Indian Wedding',
  category: 'Royal', city: 'Udaipur', mood: 'Aarav & Ananya · A gold-sealed invitation to Udaipur',
  bg: '#faf6ee', ink: '#6b1d2a', monogram: 'A', url: '/mewar/index.html'
}]
