import type {ReactNode} from 'react';
import iconCatalogData from './IconCatalog.generated';
export const iconCatalog=iconCatalogData;
export type IconName=typeof iconCatalog[number]['id'];
const legacy:Record<string,IconName>={'×':'close','−':'minus','+':'plus','‹':'previous','›':'next','⛶':'expand','ⓘ':'info','↓':'download','↗':'external','⌄':'down','✓':'check','↑':'up','↕':'sort'};
export function LcrIcon({name}:{name:IconName}){const entry=iconCatalog.find(x=>x.id===name)!;const url=import.meta.env.BASE_URL+'assets/icons/'+entry.file;return <span className="lcr-icon" aria-hidden="true" style={{maskImage:'url("'+url+'")',WebkitMaskImage:'url("'+url+'")'}}/>}
export function iconSymbol(symbol:string):ReactNode{const name=legacy[symbol];return name?<LcrIcon name={name}/>:symbol}
