import {useEffect,useRef,useState} from 'react';
import {authorize,fetchMaster,prepareGoogle,validClientId,masterUrl,type MasterVersion} from './DriveMaster';
import labels from './InventoryLabels.json';
type Copy=typeof labels.pt.drive;
const key='lcr-master-drive-client-id';
function initialClient(){const configured=import.meta.env.VITE_DRIVE_OAUTH_CLIENT_ID||'';if(validClientId(configured))return configured;try{const value=localStorage.getItem(key)||'';return validClientId(value)?value:''}catch{return ''}}
export default function DriveConnection({c,busy,onBusy,onLoad,onDisconnect,version,locale}:{c:Copy;busy:boolean;onBusy:(v:boolean)=>void;onLoad:(file:File,version:MasterVersion)=>Promise<void>;onDisconnect:()=>void;version:MasterVersion|null;locale:string}){
 const [clientId,setClientId]=useState(initialClient),[ready,setReady]=useState(false),[connected,setConnected]=useState(false),[status,setStatus]=useState<keyof Copy|null>(null);
 const session=useRef<{token:string;expiresAt:number}|null>(null),active=useRef(true),abort=useRef<AbortController|null>(null),running=useRef(false);
 useEffect(()=>{active.current=true;return()=>{active.current=false;abort.current?.abort();session.current=null}},[]);
 function forget(){session.current=null;setConnected(false)}
 function disconnect(){abort.current?.abort();forget();setStatus(null);onDisconnect()}
 async function prepare(){if(running.current||busy||!validClientId(clientId))return;running.current=true;onBusy(true);setStatus(null);try{await prepareGoogle();if(active.current){setReady(true);try{localStorage.setItem(key,clientId.trim())}catch{/* public client ID only */}}}catch{if(active.current)setStatus('scriptError')}finally{running.current=false;if(active.current)onBusy(false)}}
 async function sync(){if(running.current||busy)return;running.current=true;onBusy(true);setStatus(null);let timer:number|undefined;
 try{if(!session.current||session.current.expiresAt<=Date.now()+30000){forget();const result=await authorize(clientId);if(!active.current)return;session.current=result;setConnected(true)}const controller=new AbortController();abort.current=controller;timer=window.setTimeout(()=>controller.abort(),45000);const data=await fetchMaster(session.current.token,controller.signal);if(!active.current||controller.signal.aborted)return;await onLoad(data.file,data.version);if(active.current)setStatus('updated')}
 catch(e){if(active.current){const code=e instanceof Error?e.message:'';if(code==='EXPIRED'||code==='AUTH'||code==='ACCESS')forget();setStatus(code==='EXPIRED'?'expired':code==='ACCESS'?'accessError':code==='AUTH'?'authError':code==='FORMAT'?'formatError':code==='CHANGED'?'changed':'syncError')}}
 finally{window.clearTimeout(timer);abort.current=null;running.current=false;if(active.current)onBusy(false)}}
 return <section className="drive-connection" aria-label={c.heading}><div className="drive-title"><h2>{c.heading}</h2><a href={masterUrl} target="_blank" rel="noopener noreferrer">{c.open}</a></div><p>{c.explanation}</p>
 {!ready&&<div className="drive-config"><label>{c.clientId}<input aria-label={c.clientId} type="text" autoComplete="off" spellCheck={false} value={clientId} disabled={busy} onChange={e=>setClientId(e.target.value)} placeholder="*.apps.googleusercontent.com"/></label><button disabled={busy||!validClientId(clientId)} onClick={()=>void prepare()}>{c.prepare}</button><small>{c.setup}</small></div>}
 {ready&&<div className="drive-controls"><button className="drive-primary" disabled={busy} onClick={()=>void sync()}>{connected?c.refresh:c.connect}</button><button disabled={busy} onClick={()=>{disconnect();setReady(false)}}>{c.configure}</button>{connected&&<button disabled={busy} onClick={disconnect}>{c.disconnect}</button>}</div>}
 {busy&&<p role="status">{c.busy}</p>}{status&&<p role={status==='updated'?'status':'alert'}>{c[status]}</p>}
 {version&&<p className="drive-version">{c.version}{': '}{version.version}{' · '}{c.modified}{': '}{new Date(version.modifiedTime).toLocaleString(locale)}{status&&status!=='updated'?' · '+c.stale:''}</p>}
 </section>
}
