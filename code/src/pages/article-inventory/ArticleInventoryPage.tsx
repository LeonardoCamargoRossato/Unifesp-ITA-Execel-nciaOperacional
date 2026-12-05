import {useMemo,useState,useRef} from 'react';
import {useLanguage,formatNumber} from '../../locales/LanguageContext';
import {PageHeading} from '../../components/ui/Section';
import {databases} from './DatabaseCatalog';
import {fields,modelWorkbook,uniqueRecords,selectRecords,type Field,type Tab,type Entry} from './InventoryModel';
import DatabaseFilter from './DatabaseFilter';
import DriveConnection from './DriveConnection';
import {masterUrl,type MasterVersion} from './DriveMaster';
import labels from './InventoryLabels.json';
import './Inventory.css';

export default function ArticleInventoryPage(){
 const {t,language}=useLanguage(),c=labels[language==='pt-BR'?'pt':'en'];
 const [tabs,setTabs]=useState<Tab[]>([]),[filename,setFilename]=useState(''),[tab,setTab]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(false);
 const [query,setQuery]=useState(''),[axis,setAxis]=useState(''),[selection,setSelection]=useState<string[]|null>(null),[sort,setSort]=useState<Field>('title'),[direction,setDirection]=useState<1|-1>(1),[page,setPage]=useState(0),[limit,setLimit]=useState(25),[detail,setDetail]=useState<Entry|null>(null);
 const fileRef=useRef<HTMLInputElement>(null);
 const [driveVersion,setDriveVersion]=useState<MasterVersion|null>(null);
 const unique=useMemo(()=>uniqueRecords(tabs),[tabs]);const counts=useMemo(()=>{const out:Record<string,number>=Object.create(null);for(const e of unique)out[e.values.source_database]=(out[e.values.source_database]||0)+1;return out},[unique]);
 const available=useMemo(()=>[...new Set([...databases,...tabs.flatMap(t=>t.entries.map(e=>e.values.source_database))])],[tabs]);const selected=selection??available;
 const active=tabs.find(x=>x.name===tab)||tabs[0];const method=active?.kind==='method';const rows=active?.entries??[];
 const results=useMemo(()=>selectRecords(rows,query,axis,selected,sort,direction,language),[rows,query,axis,selected,sort,direction,language]);
 const count=method?active.rows.length:results.length;const maxPage=Math.max(1,Math.ceil(count/limit));const current=Math.min(page,maxPage-1);
 const n=(value:number)=>formatNumber(value,language);
 const reset=()=>{setQuery('');setAxis('');setSelection(null);setSort('title');setDirection(1);setPage(0);setDetail(null)};
 async function applyWorkbook(file:File,version:MasterVersion|null){const {readWorkbook}=await import('./WorkbookImport');const next=modelWorkbook(await readWorkbook(await file.arrayBuffer()));if(!next.length)throw Error('EMPTY');setTabs(next);setTab(next.some(x=>x.name===tab)&&version?tab:next[0].name);setFilename(file.name);setDriveVersion(version);reset()}
 async function load(file:File){setBusy(true);setError(false);try{await applyWorkbook(file,null)}catch{setError(true)}finally{setBusy(false);if(fileRef.current)fileRef.current.value=''}}
 function unload(){setTabs([]);setFilename('');setTab('');setDriveVersion(null);reset()}
 const setSources=(ids:string[])=>{setSelection(ids.length===available.length?null:ids);setPage(0)};
 const tags=[{label:c.all,ids:available},{label:'Scopus',ids:['Scopus']},{label:'Web of Science',ids:['Web of Science']},{label:'IEEE Xplore',ids:['IEEE Xplore']},{label:'Springer',ids:['Springer Nature']},{label:'OpenAlex',ids:['OpenAlex']},{label:'arXiv',ids:['arXiv']},{label:c.other,ids:available.filter(x=>!['Scopus','Web of Science','IEEE Xplore','Springer Nature','OpenAlex','arXiv'].includes(x))}];
 return <><PageHeading eyebrow={t.bibliography} title={t.inventory} description={c.filterNote}/><div className="panel inv-panel">
 <DriveConnection c={c.drive} busy={busy} onBusy={setBusy} onLoad={async(file,version)=>{setError(false);await applyWorkbook(file,version)}} onDisconnect={()=>{if(driveVersion)unload()}} version={driveVersion} locale={language}/>
 <div className="inv-import"><label className="inv-file">{c.importFile}<input ref={fileRef} type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" aria-label={c.importFile} disabled={busy} onChange={e=>{const f=e.target.files?.[0];if(f)void load(f)}}/></label><a href={masterUrl} target="_blank" rel="noopener noreferrer">{c.openSource}</a>{filename&&<><span>{driveVersion?c.drive.heading:c.file}{': '}{filename}</span><button disabled={busy} onClick={unload}>{c.remove}</button></>}</div>
 <p className="inv-note">{c.localPrivacy}</p>{error&&<p role="alert">{c.error}</p>}
 <div className="inv-tags" aria-label={c.source}>{tags.map(x=><button key={x.label} aria-pressed={x.ids.length===selected.length&&x.ids.every(i=>selected.includes(i))} onClick={()=>setSources(x.ids)}>{x.label}{' · '}{n(x.ids.reduce((sum,id)=>sum+(counts[id]||0),0))}</button>)}</div>
 <div className="filters inv-filters"><label>{t.search}<input aria-label={t.search} type="search" value={query} disabled={method} onChange={e=>{setQuery(e.target.value);setPage(0)}} placeholder={t.placeholder}/></label><label>{t.axis}<select aria-label={t.axis} value={axis} disabled={method} onChange={e=>{setAxis(e.target.value);setPage(0)}}><option value="">{t.all}</option>{[...new Set(rows.map(x=>x.values.axis).filter(Boolean))].map(x=><option key={x} value={x}>{x}</option>)}</select></label><DatabaseFilter c={c} available={available} selected={selected} counts={counts} onChange={setSources}/></div>
 <div className="inv-tabs" aria-label={c.tab}>{tabs.map(x=><button key={x.name} aria-pressed={active===x} onClick={()=>{setTab(x.name);setPage(0);setAxis('');setDetail(null)}}>{x.name}{' · '}{n(x.kind==='method'?x.rows.length:x.entries.length)}</button>)}</div>
 <div className="inv-summary"><strong>{n(unique.length)}{' '}{c.unique}</strong><span>{n(count)}{' '}{count===1?t.record:t.records}</span></div>
 {active&&active.kind!=='articles'&&<p className="inv-note">{c.method}</p>}
 <div className="inv-table"><table><thead><tr>{method?active.headers.map((h,i)=><th key={i}>{h}</th>):fields.map((k,i)=><th key={k} aria-sort={sort===k?(direction===1?'ascending':'descending'):'none'}><button onClick={()=>{setDirection(sort===k?direction===1?-1:1:1);setSort(k);setPage(0)}} aria-label={c.sort+' '+c.columns[i]}>{c.columns[i]}{' '}{sort===k?(direction===1?'↑':'↓'):'↕'}</button></th>)}</tr></thead>
 <tbody>{method?active.rows.slice(current*limit,(current+1)*limit).map(row=><tr key={row.number}>{active.headers.map((_,i)=><td key={i}>{row.cells[i]||'—'}</td>)}</tr>):results.slice(current*limit,(current+1)*limit).map(e=><tr key={e.key} onClick={()=>setDetail(e)}>{fields.map(k=><td key={k}>{k==='title'?<button className="inv-title" onClick={()=>setDetail(e)}>{e.values[k]||'—'}</button>:k==='source_database'?(e.values[k]||c.unknown):e.values[k]||'—'}</td>)}</tr>)}</tbody></table></div>
 {!count&&<div role="status" className="empty"><h2>{tabs.length?t.noResults:t.preparing}</h2><p>{tabs.length?c.noMatch:c.drive.empty}</p></div>}
 <div className="inv-pagination"><label>{c.perPage}<select value={limit} onChange={e=>{setLimit(Number(e.target.value));setPage(0)}}>{[10,25,50,100].map(x=><option key={x}>{x}</option>)}</select></label><button disabled={current===0} onClick={()=>setPage(current-1)}>{c.previous}</button><span>{c.page}{' '}{n(current+1)}{' / '}{n(maxPage)}</span><button disabled={current>=maxPage-1} onClick={()=>setPage(current+1)}>{c.next}</button></div>
 </div>{detail&&<div className="inv-detail-backdrop" onClick={()=>setDetail(null)}><section className="inv-detail" role="dialog" aria-modal="true" aria-label={c.detail} onClick={e=>e.stopPropagation()} onKeyDown={e=>{if(e.key==='Escape')setDetail(null)}}><button autoFocus onClick={()=>setDetail(null)}>{c.close}</button><h2>{detail.values.title||c.detail}</h2><p>{detail.sheet}{' · '}{c.row}{' '}{detail.row}{' · '}{detail.values.source_database||c.unknown}</p>{detail.sourceConflict&&<p role="alert">{c.sourceConflict}</p>}{/^10\.\d{4,9}\//.test(detail.values.doi)&&<a href={'https://doi.org/'+encodeURI(detail.values.doi)} target="_blank" rel="noopener noreferrer">{detail.values.doi}</a>}<dl>{detail.raw.filter(x=>x.value).map((x,i)=><div key={i}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl><h3>{c.related}</h3><ul>{tabs.flatMap(x=>x.entries).filter(e=>e.key!==detail.key&&(e.identity===detail.identity||!!(e.values.id&&e.values.id===detail.values.id))).map(e=><li key={e.key}>{e.sheet}{' · '}{c.row}{' '}{e.row}{' · '}{e.values.stage}{' · '}{e.values.decision}</li>)}</ul></section></div>}</>
}
