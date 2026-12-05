import {useEffect,useRef,useState,type ReactNode} from 'react';
import {useLanguage} from '../../locales/LanguageContext';
import './Viewer.css';
import {LcrIcon,iconSymbol} from '../ui/LcrIcon';
import {useViewerGestures} from './ViewerGestures';
const base=import.meta.env.BASE_URL;
type PageLink={rect:number[];href:string};
const seminarLinks:PageLink[]=[
{rect:[0.45846,0.07407,0.11254,0.03457],href:'https://leonardocamargorossato.github.io/LCR-SolutionsArchitecture-IA-Quantum/#/'},
{rect:[0.01042,0.20247,0.97917,0.03457],href:'https://leonardocamargorossato.github.io/Unifesp-ITA-Execel-nciaOperacional/#/revisao-sistematica/triagem-completa'},
{rect:[0.01042,0.35185,0.62153,0.03457],href:'https://leonardocamargorossato.github.io/Unifesp-ITA-Execel-nciaOperacional/#/revisao-sistematica/resultados-graficos'},
{rect:[0.63889,0.35185,0.35069,0.03457],href:'https://leonardocamargorossato.github.io/Unifesp-ITA-Execel-nciaOperacional/#/revisao-sistematica/resultados-graficos'},
{rect:[0.01042,0.62963,0.49306,0.03457],href:'https://leonardocamargorossato.github.io/Unifesp-ITA-Execel-nciaOperacional/#/revisao-sistematica/workpaper'},
{rect:[0.01875,0.85926,0.47569,0.07654],href:'https://leonardocamargorossato.github.io/LCR-SolutionsArchitecture-IA-Quantum/#/projects/foton-hub'},
{rect:[0.50139,0.85926,0.47986,0.07654],href:'https://leonardocamargorossato.github.io/Unifesp-ITA-Execel-nciaOperacional/#/'},
{rect:[0.81597,0.95679,0.17361,0.03333],href:'https://leonardocamargorossato.github.io/Unifesp-ITA-Execel-nciaOperacional/#/revisao-sistematica/workpaper'}];
export const pdfDocuments={seminar:{root:'assets/article-project/overview/',filename:'Seminar.pdf',pages:1,ratio:'16 / 9'},workpaper:{root:'assets/systematic-review/workpaper/',filename:'LiteratureReview.pdf',pages:21,ratio:'596 / 842'}} as const;
export function DemandPreview({src,alt,onError}:{src:string;alt:string;onError?:()=>void}){
 const ref=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(false);
 useEffect(()=>{const node=ref.current;if(!node)return;const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setVisible(true);observer.disconnect()}},{rootMargin:'0px'});observer.observe(node);return()=>observer.disconnect()},[]);
 return <div ref={ref} className="review-demand">{visible&&<img src={src} alt={alt} decoding="async" onError={onError}/>}</div>
}
export function ViewerDialog({title,onClose,children}:{title:string;onClose:()=>void;children:(full:()=>void)=>ReactNode}){
 const {language}=useLanguage(),pt=language==='pt-BR',ref=useRef<HTMLDialogElement>(null),surface=useRef<HTMLDivElement>(null),previous=useRef<HTMLElement|null>(null),[error,setError]=useState(false);
 useEffect(()=>{const el=ref.current,target=surface.current;if(!el)return;previous.current=document.activeElement as HTMLElement;const old=document.body.style.overflow;document.body.style.overflow='hidden';el.showModal();return()=>{if(document.fullscreenElement===target)void document.exitFullscreen().catch(()=>{});if(el.open)el.close();document.body.style.overflow=old;previous.current?.focus()}},[]);
 const full=()=>{const target=surface.current;if(!target)return;setError(false);if(document.fullscreenElement===target){void document.exitFullscreen().catch(()=>setError(true));return}if(!target.requestFullscreen||!document.fullscreenEnabled){setError(true);return}void target.requestFullscreen().catch(()=>setError(true));};
 return <dialog ref={ref} className="review-viewer-dialog" aria-label={title} onCancel={e=>{e.preventDefault();onClose()}}><div ref={surface} className="review-fullscreen-surface">{children(full)}{error&&<div className="review-fullscreen-error" role="status"><span>{pt?'O navegador não permitiu a tela cheia real. O visualizador continua expandido.':'The browser did not permit native fullscreen. The viewer remains expanded.'}</span><button type="button" onClick={()=>setError(false)}>{pt?'Fechar aviso':'Dismiss'}</button></div>}</div></dialog>
}
export function ViewerButton({label,symbol,onClick,disabled=false}:{label:string;symbol:string;onClick:()=>void;disabled?:boolean}){
 const {t,language}=useLanguage(),full=label===t.viewerFull,[isFull,setFull]=useState(false);
 useEffect(()=>{if(!full)return;const update=()=>setFull(Boolean(document.fullscreenElement));update();document.addEventListener('fullscreenchange',update);return()=>document.removeEventListener('fullscreenchange',update)},[full]);
 const name=full&&isFull?(language==='pt-BR'?'Sair da tela cheia':'Exit full screen'):label;
 return <button type="button" aria-label={name} title={name} disabled={disabled} onClick={onClick}>{full&&isFull?<LcrIcon name="restore"/>:iconSymbol(symbol)}</button>
}
function PdfPages({kind,title,zoom,expand}:{kind:keyof typeof pdfDocuments;title:string;zoom:number;expand?:()=>void}){
 const {t}=useLanguage();const d=pdfDocuments[kind];return <>{Array.from({length:d.pages},(_,i)=><div key={i} className="review-pdf-sheet" data-page={i+1} style={{aspectRatio:d.ratio,width:zoom+'%'}} onClick={expand}>
 <DemandPreview src={base+d.root+'previews/Page'+String(i+1).padStart(2,'0')+'.webp'} alt={title+' — '+t.viewerPage+' '+(i+1)}/>
 {kind==='seminar'&&seminarLinks.map((l,j)=><a key={j} className="review-pdf-link" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={t.viewerNewTab+' — '+l.href} title={l.href} onClick={e=>e.stopPropagation()} style={{left:l.rect[0]*100+'%',top:l.rect[1]*100+'%',width:l.rect[2]*100+'%',height:l.rect[3]*100+'%'}}/>)}
 </div>)}</>
}
export default function PdfViewer({kind,title}:{kind:keyof typeof pdfDocuments;title:string}){
 const {t}=useLanguage(),d=pdfDocuments[kind],pdf=base+d.root+d.filename;
 const [open,setOpen]=useState(false),[zoom,setZoom]=useState(100),[page,setPage]=useState(1),[native,setNative]=useState(false);
 const inline=useRef<HTMLDivElement>(null),reader=useRef<HTMLDivElement>(null),current=useRef(1);const gestures=useViewerGestures(reader,setZoom,zoom,open&&!native);
 const scrollPage=(el:HTMLDivElement|null,n:number)=>{const item=el?.querySelector<HTMLElement>('[data-page="'+n+'"]');if(el&&item)el.scrollTo({top:el.scrollTop+item.getBoundingClientRect().top-el.getBoundingClientRect().top,behavior:'instant'})};
 const onScroll=(el:HTMLDivElement|null,modal:boolean)=>{if(!el)return;const top=el.getBoundingClientRect().top+24;const nodes=Array.from(el.querySelectorAll<HTMLElement>('[data-page]'));const selected=el.scrollHeight-el.scrollTop-el.clientHeight<2?nodes[nodes.length-1]:nodes.find(x=>x.getBoundingClientRect().bottom>top);if(selected){current.current=Number(selected.dataset.page);if(modal)setPage(current.current)}};
 const expand=()=>{setZoom(100);setNative(false);setPage(current.current);setOpen(true)};
 useEffect(()=>{if(open&&!native)scrollPage(reader.current,current.current)},[open,native]);
 const navigate=(delta:number)=>{const n=Math.max(1,Math.min(d.pages,page+delta));current.current=n;setPage(n);scrollPage(reader.current,n)};
 const close=()=>{setOpen(false);scrollPage(inline.current,current.current)};
 return <div className="review-pdf" data-document={kind}><div className={'review-pdf-inline '+(kind==='seminar'?'landscape':'')} ref={inline} onScroll={()=>onScroll(inline.current,false)}><PdfPages kind={kind} title={title} zoom={100} expand={expand}/></div><div className="review-pdf-actions"><button className="review-expand" onClick={expand}>{t.viewerExpand} <LcrIcon name="expand"/></button><a href={pdf} target="_blank" rel="noopener noreferrer">{t.viewerOriginal} <LcrIcon name="external"/></a><a href={pdf} download={d.filename}>{t.viewerDownload}</a></div>
 {open&&<ViewerDialog title={title} onClose={close}>{full=><><div className="review-viewer-toolbar"><strong>{title}</strong><span aria-live="polite">{t.viewerPage}{' '}{page}{' / '}{d.pages}</span><ViewerButton label={t.viewerPrev} symbol="‹" disabled={page<=1||native} onClick={()=>navigate(-1)}/><ViewerButton label={t.viewerNext} symbol="›" disabled={page>=d.pages||native} onClick={()=>navigate(1)}/><ViewerButton label={t.viewerZoomOut} symbol="−" disabled={native||zoom<=50} onClick={()=>setZoom(z=>Math.max(50,z-25))}/><ViewerButton label={t.viewerFit} symbol={zoom+'%'} disabled={native} onClick={()=>setZoom(100)}/><ViewerButton label={t.viewerZoomIn} symbol="+" disabled={native||zoom>=300} onClick={()=>setZoom(z=>Math.min(300,z+25))}/><button onClick={()=>setNative(x=>!x)}>{native?t.viewerPreview:t.viewerOriginal}</button><a href={pdf+'#page='+page} target="_blank" rel="noopener noreferrer" aria-label={t.viewerNewTab} title={t.viewerNewTab}><LcrIcon name="external"/></a><a href={pdf} download={d.filename} aria-label={t.viewerDownload} title={t.viewerDownload}><LcrIcon name="download"/></a><ViewerButton label={t.viewerFull} symbol="⛶" onClick={full}/><ViewerButton label={t.viewerClose} symbol="×" onClick={close}/></div>
 {native?<iframe className="review-native-pdf" src={pdf+'#page='+page+'&view=FitH'} title={title}/>:<div ref={reader} className="review-pdf-reader review-gesture-stage" onScroll={()=>onScroll(reader.current,true)} {...gestures}><PdfPages kind={kind} title={title} zoom={zoom}/></div>}</>}</ViewerDialog>}</div>
}
