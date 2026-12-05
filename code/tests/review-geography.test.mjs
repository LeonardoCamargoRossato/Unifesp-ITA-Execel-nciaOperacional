import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>JSON.parse(readFileSync(new URL('../src/content/'+name,import.meta.url),'utf8'));
const geo=read('ReviewGeography.json'),data=read('ReviewData.json');
const sum=rows=>rows.reduce((a,r)=>a+r.value,0);
test('geographic totals and publication years reconcile with all four screening subsets',()=>{
  assert.deepEqual(geo.counts,[491,217,48,14]);
  [data.uniqueYears,geo.candidateYears,data.years04,data.years05].forEach((rows,i)=>assert.equal(sum(rows),geo.counts[i]));
  for(const table of [geo.authorCountries,geo.journalCountries])table.forEach((rows,i)=>{
    assert.equal(sum(rows),geo.counts[i]);
    assert.equal(new Set(rows.map(r=>r.en)).size,rows.length);
    assert.ok(rows.every(r=>Number.isInteger(r.value)&&r.value>0));
  });
  assert.deepEqual(geo.journalCountries.map(rows=>sum(rows.filter(r=>r.en!=='Unknown'))),[17,17,14,12]);
});
