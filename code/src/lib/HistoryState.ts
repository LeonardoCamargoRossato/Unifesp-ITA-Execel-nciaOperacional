import {useEffect,useState,type Dispatch,type SetStateAction} from 'react';
import {useLocation} from 'react-router-dom';
// Session-only state indexed by browser history entry; no bibliographic or personal data stored.
const snapshots=new Map<string,Map<string,unknown>>();
export function useHistoryState<T>(name:string,initial:T):[T,Dispatch<SetStateAction<T>>]{
 const {key}=useLocation();const [value,setValue]=useState<T>(()=>(snapshots.get(key)?.get(name) as T|undefined)??initial);
 useEffect(()=>{let entry=snapshots.get(key);if(!entry){entry=new Map();snapshots.set(key,entry)}entry.set(name,value);if(snapshots.size>80)snapshots.delete(snapshots.keys().next().value!)},[key,name,value]);
 return [value,setValue];
}
