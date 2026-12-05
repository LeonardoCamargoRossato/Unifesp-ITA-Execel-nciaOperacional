import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/'+p,import.meta.url),'utf8'));
test('PRISMA aggregate counts and bilingual stages',()=>{const p=read('PrismaProgress.json');const c=read('PrismaContent.json');const removed=Object.values(p.duplicates).reduce((a,b)=>a+b,0);assert.equal(p.identified,506);assert.equal(removed,15);assert.equal(p.identified-removed,491);assert.equal(p.included,null);assert.equal(c.pt.steps.length,12);assert.deepEqual(c.pt.steps.map(s=>[s.id,s.status]),c.en.steps.map(s=>[s.id,s.status]));for(const l of [c.pt,c.en]){assert.equal(l.phases.length,4);assert.equal(l.nodes.length,5);assert.equal(l.branches.length,4);for(const s of l.steps){assert.equal(s.details.length,6);assert.ok(s.details.every(x=>x.trim()));}}});
