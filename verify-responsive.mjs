import fs from 'node:fs';
import assert from 'node:assert/strict';
import postcss from 'postcss';
const file=fs.readdirSync('dist/assets').find(x=>x.endsWith('.css'));
const css=postcss.parse(fs.readFileSync('dist/assets/'+file,'utf8'));
const plans=new Set(),mobile=new Set();
function check(value){
 const rows=[...value.matchAll(/"([^"]+)"/g)].map(m=>m[1].trim().split(/\s+/));
 assert.ok(rows.length>0,value);
 assert.ok(rows.every(r=>r.length===rows[0].length),value);
 assert.deepEqual([...new Set(rows.flat())].sort(),['actions','head','info','picture','words']);
 for(const area of new Set(rows.flat())){
  const cells=rows.flatMap((r,i)=>r.flatMap((v,j)=>v===area?[[i,j]]:[]));
  const height=new Set(cells.map(c=>c[0])).size,width=new Set(cells.map(c=>c[1])).size;
  assert.equal(cells.length,height*width,'Invalid non-rectangular grid '+value);
 }
}
css.walkDecls(/^--(folio|mobile)$/,decl=>{
 const set=decl.prop==='--mobile'?mobile:plans;
 check(decl.value);
 assert.ok(!set.has(decl.value),'Duplicate ceremony layout '+decl.value);
 set.add(decl.value);
});
css.walkDecls('--reverse-side', decl=>check(decl.value));
const releases = new Set();
css.walkDecls('--unfold', decl=>releases.add(decl.value));
assert.ok(releases.size>=22);
assert.equal(plans.size,22);assert.equal(mobile.size,22);
console.log('PASS all 44 shipped desktop and mobile ceremony compositions are distinct rectangular grids with all five content areas.');
