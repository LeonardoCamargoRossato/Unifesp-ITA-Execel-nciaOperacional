import {useRef,useState} from 'react';
import {useLanguage,formatNumber} from '../../locales/LanguageContext';
import {ViewerDialog,ViewerButton,usePinch} from './PdfViewer';
import progress from '../../content/PrismaProgress.json';
import data from '../../content/ReviewData.json';
import './Review.css';
export type Row={pt:string;en:string;value:number};
const localized=(pt:string,en:string,value:number):Row=>({pt,en,value});
export const counts={identified:progress.identified,unique:progress.identified-Object.values(progress.duplicates).reduce((a,b)=>a+b,0),candidates:progress.candidates,direct:progress.direct,priority:progress.priority};
export const flowRows=[localized('Registros brutos','Raw records',counts.identified),localized('Registros únicos','Unique records',counts.unique),localized('Candidatos — T01 a T03','Candidates — T01 to T03',counts.candidates),localized('Referências diretas — T04','Direct references — T04',counts.direct),localized('Prioritários — T05','Priority records — T05',counts.priority)];
export const duplicates=[localized('EID repetido','Repeated EID',progress.duplicates.eid),localized('DOI coincidente','Matching DOI',progress.duplicates.doi),localized('Equivalência bibliográfica','Bibliographic equivalence',progress.duplicates.bibliographic)];
export const identifiers=[localized('DOI informado','DOI reported',progress.temporary),localized('Sem DOI, EID aceito','No DOI, EID accepted',progress.reinstated),localized('Reintegrados','Reinstated',progress.reinstated)];
export const stages=data.stages.map(s=>({...s,count:counts[s.countKey as keyof typeof counts]}));
export function FlowSummary(){const {language}=useLanguage(),lang=language==='pt-BR'?'pt':'en';return <div className="review-flow">{flowRows.map((r,i)=><div key={i} className={'review-flow-node '+(i===4?'priority-node':'')}><strong>{formatNumber(r.value,language)}</strong><span>{r[lang]}</span></div>)}</div>}
export function AggregateTable({rows,source}:{rows:Row[];source:string}){const {language}=useLanguage(),pt=language==='pt-BR';return <div className="review-audit-table"><table><thead><tr><th>{pt?'Categoria':'Category'}</th><th>{pt?'Registros':'Records'}</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i}><td>{pt?r.pt:r.en}</td><td>{formatNumber(r.value,language)}</td></tr>)}</tbody></table><small>{(pt?'Recorte agregado da fonte: ':'Aggregated source extract: ')+source}</small></div>}
export function ChartInfo({title,source,note}:{title:string;source:string;note?:string}){
 const {language}=useLanguage(),pt=language==='pt-BR',ref=useRef<HTMLDialogElement>(null);
 const label=(pt?'Informações: ':'Information: ')+title;
 return <><ViewerButton label={label} symbol="ⓘ" onClick={()=>ref.current?.showModal()}/><dialog ref={ref} className="review-chart-info" aria-label={label}><div className="review-chart-info-heading"><h3>{title}</h3><ViewerButton label={pt?'Fechar informações':'Close information'} symbol="×" onClick={()=>ref.current?.close()}/></div><p><strong>{pt?'Fonte: ':'Source: '}</strong>{source}</p>{note&&<p>{note}</p>}</dialog></>
}
export function BarChart({title,rows,source,note}:{title:string;rows:Row[];source:string;note?:string}){
 const {language,t}=useLanguage(),pt=language==='pt-BR';const [open,setOpen]=useState(false),[zoom,setZoom]=useState(100);const pinch=usePinch(setZoom,zoom);const max=Math.max(1,...rows.map(r=>r.value));
 const bars=()=> <div className="review-bars">{rows.map((r,i)=><div className="review-bar-row" key={i}><span>{pt?r.pt:r.en}</span><div className="review-bar-track"><div style={{width:r.value/max*100+'%'}}/></div><strong>{formatNumber(r.value,language)}</strong></div>)}</div>;
 return <section className="review-chart"><div className="review-chart-heading"><h3>{title}</h3><div className="review-chart-actions"><ViewerButton label={t.viewerImage+' '+title} symbol="⛶" onClick={()=>{setOpen(true);setZoom(100)}}/><ChartInfo title={title} source={source} note={note}/></div></div>{bars()}{open&&<ViewerDialog title={title} onClose={()=>setOpen(false)}>{full=><><div className="review-viewer-toolbar"><strong>{title}</strong><ViewerButton label={t.viewerZoomOut} symbol="−" onClick={()=>setZoom(z=>Math.max(50,z-25))}/><ViewerButton label={t.viewerFit} symbol={zoom+'%'} onClick={()=>setZoom(100)}/><ViewerButton label={t.viewerZoomIn} symbol="+" onClick={()=>setZoom(z=>Math.min(300,z+25))}/><ViewerButton label={t.viewerFull} symbol="⛶" onClick={full}/><ViewerButton label={t.viewerClose} symbol="×" onClick={()=>setOpen(false)}/></div><div className="review-image-stage" {...pinch}><div style={{width:zoom+'%',background:'white',padding:'1.5rem'}}>{bars()}<ChartInfo title={title} source={source} note={note}/></div></div></>}</ViewerDialog>}</section>
}
