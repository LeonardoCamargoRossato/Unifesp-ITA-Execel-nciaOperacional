// Read-only OOXML import. No upload, evaluation of formulas, remote relationships or storage.
export type SheetMatrix={name:string;rows:{number:number;cells:string[]}[]};
const MAX_BYTES=100*1024*1024;
const xml=(s:string)=>{if(/<!DOCTYPE|<!ENTITY/i.test(s))throw Error('XML');const d=new DOMParser().parseFromString(s,'application/xml');if(d.querySelector('parsererror'))throw Error('XML');return d};
const nodes=(n:Document|Element,tag:string)=>Array.from(n.getElementsByTagNameNS('*',tag));
const first=(n:Document|Element,tag:string)=>nodes(n,tag)[0]?.textContent??'';
const path=(s:string)=>{const a:string[]=[];for(const x of s.split('/')){if(x==='..'){if(!a.length)throw Error('PATH');a.pop()}else if(x&&x!=='.')a.push(x)}return a.join('/')};
export async function readWorkbook(buffer:ArrayBuffer):Promise<SheetMatrix[]>{
 const v=new DataView(buffer),bytes=new Uint8Array(buffer),decode=new TextDecoder();if(bytes.length>50*1024*1024||bytes.length<22)throw Error('SIZE');
 let e=bytes.length-22;while(e>=Math.max(0,bytes.length-65557)&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0||v.getUint32(e,true)!==0x06054b50)throw Error('ZIP');
 const count=v.getUint16(e+10,true),entries=new Map<string,{offset:number;size:number;raw:number;method:number}>();let p=v.getUint32(e+16,true),total=0;
 if(count>10000)throw Error('SIZE');
 for(let i=0;i<count;i++){if(v.getUint32(p,true)!==0x02014b50)throw Error('ZIP');const method=v.getUint16(p+10,true),size=v.getUint32(p+20,true),raw=v.getUint32(p+24,true),nl=v.getUint16(p+28,true),ex=v.getUint16(p+30,true),co=v.getUint16(p+32,true),offset=v.getUint32(p+42,true),name=path(decode.decode(bytes.subarray(p+46,p+46+nl)));total+=raw;if(total>MAX_BYTES||v.getUint16(p+8,true)&1)throw Error('SIZE');entries.set(name,{offset,size,raw,method});p+=46+nl+ex+co;}
 async function read(name:string){const a=entries.get(name);if(!a)throw Error('MISSING');const o=a.offset;if(v.getUint32(o,true)!==0x04034b50)throw Error('ZIP');const start=o+30+v.getUint16(o+26,true)+v.getUint16(o+28,true);if(start+a.size>bytes.length)throw Error('ZIP');const data=bytes.slice(start,start+a.size);if(a.method===0){if(data.length!==a.raw)throw Error('ZIP');return decode.decode(data)}if(a.method!==8)throw Error('ZIP');const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let size=0;const pieces:Uint8Array[]=[];try{while(true){const {value,done}=await stream.read();if(done)break;size+=value.length;if(size>a.raw||size>MAX_BYTES)throw Error('SIZE');pieces.push(value)}}finally{await stream.cancel()}if(size!==a.raw)throw Error('ZIP');const out=new Uint8Array(size);let offset=0;for(const chunk of pieces){out.set(chunk,offset);offset+=chunk.length}return decode.decode(out)}
 const w=xml(await read('xl/workbook.xml')),rels=xml(await read('xl/_rels/workbook.xml.rels')),targets=new Map(nodes(rels,'Relationship').filter(x=>x.getAttribute('TargetMode')!=='External').map(x=>[x.getAttribute('Id'),x.getAttribute('Target')||'']));
 const shared=entries.has('xl/sharedStrings.xml')?nodes(xml(await read('xl/sharedStrings.xml')),'si').map(x=>nodes(x,'t').map(t=>t.textContent??'').join('')):[];
 const sheets:SheetMatrix[]=[];
 for(const s of nodes(w,'sheet')){const id=s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')||s.getAttribute('r:id');const target=targets.get(id);if(!target)throw Error('REL');const doc=xml(await read(path(target.startsWith('/')?target:'xl/'+target)));const rows:SheetMatrix['rows']=[];
 for(const row of nodes(doc,'row')){const cells:string[]=[];for(const c of nodes(row,'c')){const col=(c.getAttribute('r')||'').match(/^[A-Z]+/)?.[0];if(!col)continue;const index=[...col].reduce((n,l)=>n*26+l.charCodeAt(0)-64,0)-1;if(index>=16384)throw Error('COL');const t=c.getAttribute('t'),value=first(c,'v');cells[index]=t==='s'?(shared[Number(value)]??''):t==='inlineStr'?nodes(c,'t').map(x=>x.textContent??'').join(''):value||((first(c,'f'))?'='+first(c,'f'):'');}if(cells.some(x=>x!==''&&x!==undefined))rows.push({number:Number(row.getAttribute('r')),cells:Array.from(cells,x=>x??'')});}
 sheets.push({name:s.getAttribute('name')||'',rows});}
 return sheets;
}
