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

const venue=read('ReviewVenueDistribution.json');
test('every subset has journal countries and publication areas with reconciled coverage',()=>{
  assert.deepEqual(venue.counts,[491,217,48,14]);
  venue.coverage.forEach((c,i)=>{
    assert.equal(c.journal+c.nonJournal+c.unmatched,venue.counts[i]);
    assert.equal(c.area+c.areaUnknown,venue.counts[i]);
    assert.equal(sum(venue.journalCountries[i]),venue.counts[i]);
    assert.equal(sum(venue.journalCountries[i].filter(r=>r.en!=='Not a journal'&&r.en!=='Not verified')),c.journal);
    assert.ok(venue.publicationAreas[i].length>0);
    assert.equal(c.unmatched,0);
  });
  assert.deepEqual(venue.coverage.map(c=>c.journal),[225,216,47,14]);
  assert.ok(venue.uniqueThemes.length===8);
});
