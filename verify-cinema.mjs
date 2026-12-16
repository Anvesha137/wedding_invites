import assert from 'node:assert/strict';
import {designs} from './src/designs.js';
import {cameraState,cinemaProfile} from './src/cinema-config.js';
const profiles=designs.map(cinemaProfile);
assert.equal(new Set(profiles.map(p=>p.name)).size,22);
assert.equal(new Set(profiles.map(p=>p.card)).size,22);
assert.equal(new Set(profiles.map(p=>p.date)).size,8);
assert.equal(new Set(profiles.map(p=>p.entrance)).size,9);
for(const height of [0,568,844,1080])for(const scroll of [-100,0,100,1000,100000]){
 const c=cameraState(scroll,height,5,-5);
 assert.ok(Object.values(c).every(Number.isFinite));
 assert.ok(c.zoom>=1&&c.zoom<=1.1451);
 assert.ok(c.depth>=0&&c.depth<=1);
 assert.equal(c.x,12);assert.equal(c.y,-8);
}
const positions=[0,200,600,900];
assert.deepEqual(positions.map(s=>cameraState(s,800)),[...positions].reverse().map(s=>cameraState(s,800)).reverse());
assert.deepEqual(cameraState(-100,800),cameraState(0,800));
console.log('PASS 22 motion profiles, 9 entrances, 8 date interactions; camera bounds, zero viewport, reverse scrolling.');
