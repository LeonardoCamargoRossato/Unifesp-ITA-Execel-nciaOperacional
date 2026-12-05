import {canonicalSource} from './DatabaseCatalog';
import type {SheetMatrix} from './WorkbookImport';
export const fields=['id','source_database','title','authors','year','venue','doi','keywords','citations','type','axis','stage','decision','reading'] as const;
export type Field=typeof fields[number];
export type Entry={key:string;identity:string;values:Record<Field,string>;raw:{label:string;value:string}[];row:number;sheet:string;sourceConflict:boolean};
export type Tab={name:string;kind:'articles'|'audit'|'method';entries:Entry[];headers:string[];rows:SheetMatrix['rows']};
const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const aliases:Record<Field,string[]>={id:['ID do artigo','Article ID','ID'],source_database:['Base de origem','source_database','Source'],title:['Title','Título','Título mantido'],authors:['Authors','Autores','Author full names','First author'],year:['Year','Ano'],venue:['Source title','Periódico','Journal'],doi:['DOI','DOI mantido'],keywords:['Author Keywords','Keywords','Palavras-chave','Index Keywords'],citations:['Cited by','Citations','Citações'],type:['Document Type','Tipo documental'],axis:['Eixo','Eixo temático','Theme'],stage:['Etapa de triagem','Screening stage'],decision:['Decisão','Decision'],reading:['Estado de leitura','Leitura','Reading status']};
const cleanDoi=(s:string)=>s.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i,'').replace(/^doi:\s*/i,'').toLowerCase();
export function modelWorkbook(sheets:SheetMatrix[]):Tab[]{
 const all=sheets.find(s=>norm(s.name)==='todos os artigos'||norm(s.name)==='all articles');
 const reference=new Map<string,string>();
 const tabs=sheets.map(s=>{
  const [first,...rows]=s.rows;const headers=first?.cells.slice()??[];
  // Known source header defect: preserve original header in workbook; normalize in view only.
  if(s===all&&/^https?:\/\//i.test(headers[0]||'')&&headers.some(h=>norm(h)==='title')&&headers.some(h=>norm(h)==='eid'))headers[0]='ID do artigo';
  const hasTitle=headers.some(h=>['title','titulo'].includes(norm(h)));const audit=headers.some(h=>norm(h)==='eid removido')&&headers.some(h=>norm(h)==='titulo mantido');
  const kind:Tab['kind']=audit?'audit':hasTitle?'articles':'method';
  const entries:Entry[]=kind==='method'?[]:rows.map(row=>{
   const raw=headers.map((label,i)=>({label:label||('Column '+(i+1)),value:row.cells[i]||''}));
   for(let i=headers.length;i<row.cells.length;i++)raw.push({label:'Column '+(i+1),value:row.cells[i]});
   const get=(names:string[])=>{for(const n of names){const index=headers.findIndex(h=>norm(h)===norm(n));if(index>=0&&row.cells[index]?.trim())return row.cells[index]}return ''};
   const values=Object.fromEntries(fields.map(k=>[k,get(aliases[k])])) as Record<Field,string>;
   const source=canonicalSource(get(['Source'])),declared=canonicalSource(get(['Base de origem','source_database']));const conflict=!!(source&&declared&&source!==declared);
   values.source_database=conflict?'':declared||source;
   const eid=get(['EID','EID mantido']);const doi=cleanDoi(values.doi);const identity=doi?'doi:'+doi:eid?'eid:'+eid:values.id?'id:'+values.source_database+':'+values.id:'row:'+s.name+':'+row.number;
   return {key:s.name+':'+row.number,identity,values,raw,row:row.number,sheet:s.name,sourceConflict:conflict};
  }).filter(e=>e.values.title||e.values.id||e.values.doi):[];
  return {name:s.name,kind,entries,headers,rows};
 });
 const main=tabs.find(t=>t.name===all?.name);if(main){for(const e of main.entries){if(e.values.id)reference.set(e.values.id,e.values.source_database);if(e.values.doi)reference.set(cleanDoi(e.values.doi),e.values.source_database)}}
 for(const tab of tabs)if(tab.kind==='audit')for(const e of tab.entries){if(!e.values.source_database&&!e.sourceConflict)e.values.source_database=reference.get(e.values.id)||reference.get(cleanDoi(e.values.doi))||''}
 return main?[main,...tabs.filter(t=>t!==main)]:tabs;
}
export function uniqueRecords(tabs:Tab[]){const main=tabs.find(t=>['todos os artigos','all articles'].includes(norm(t.name)));const records=main?main.entries:tabs.filter(t=>t.kind==='articles').flatMap(t=>t.entries);return [...new Map(records.map(r=>[r.identity,r])).values()]}
export function selectRecords(entries:Entry[],query:string,axis:string,sources:string[],sort:Field,direction:1|-1,locale:string){const q=norm(query);return entries.filter(e=>sources.includes(e.values.source_database)&&(!axis||e.values.axis===axis)&&norm([e.values.title,e.values.authors,e.values.doi,e.values.keywords].join(' ')).includes(q)).sort((a,b)=>{const x=a.values[sort],y=b.values[sort];if(!x||!y)return x? -1:y?1:0;return direction*((sort==='year'||sort==='citations')&&Number.isFinite(Number(x))&&Number.isFinite(Number(y))?Number(x)-Number(y):x.localeCompare(y,locale,{numeric:true}))})}
