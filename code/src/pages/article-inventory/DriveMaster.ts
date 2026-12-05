// Only this private master is accessed; no listing, write, upload or persistent token.
export const masterId='1dxDTeWXY8mboiXcR7wd10kVSDMC9Iu8N';
export const masterUrl='https://docs.google.com/spreadsheets/d/'+masterId+'/edit';
export const driveScope='https://www.googleapis.com/auth/drive.readonly';
export const validClientId=(s:string)=>/^[A-Za-z0-9_-]+\.apps\.googleusercontent\.com$/.test(s.trim());
export const xlsxMime='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
type TokenResponse={access_token?:string;expires_in?:number|string;scope?:string;error?:string};
type OAuth={initTokenClient:(c:{client_id:string;scope:string;include_granted_scopes:boolean;callback:(r:TokenResponse)=>void;error_callback:()=>void})=>{requestAccessToken:(c:{prompt:string})=>void}};
const oauth=()=> (window as Window&{google?:{accounts?:{oauth2?:OAuth}}}).google?.accounts?.oauth2;
let scriptPromise:Promise<OAuth>|undefined;
export function prepareGoogle(){const ready=oauth();if(ready)return Promise.resolve(ready);if(scriptPromise)return scriptPromise;scriptPromise=new Promise<OAuth>((resolve,reject)=>{const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.referrerPolicy='strict-origin-when-cross-origin';const timer=window.setTimeout(()=>fail(),15000);function fail(){window.clearTimeout(timer);script.remove();scriptPromise=undefined;reject(Error('GOOGLE_SCRIPT'))}script.onload=()=>{const api=oauth();if(!api)return fail();window.clearTimeout(timer);resolve(api)};script.onerror=fail;document.head.appendChild(script)});return scriptPromise;}
export function authorize(clientId:string):Promise<{token:string;expiresAt:number}>{return new Promise((resolve,reject)=>{const api=oauth();if(!api||!validClientId(clientId))return reject(Error('CONFIG'));try{const client=api.initTokenClient({client_id:clientId.trim(),scope:driveScope,include_granted_scopes:false,callback:r=>{const ttl=Number(r.expires_in);if(r.error||!r.access_token||!r.scope?.split(/\s+/).includes(driveScope)||!Number.isFinite(ttl)||ttl<=0)return reject(Error('AUTH'));resolve({token:r.access_token,expiresAt:Date.now()+ttl*1000})},error_callback:()=>reject(Error('AUTH'))});client.requestAccessToken({prompt:''})}catch{reject(Error('AUTH'))}})}
export type MasterVersion={name:string;modifiedTime:string;version:string};
export async function fetchMaster(token:string,signal:AbortSignal):Promise<{file:File;version:MasterVersion}>{
 const url='https://www.googleapis.com/drive/v3/files/'+masterId;
 const options:RequestInit={headers:{Authorization:'Bearer '+token},cache:'no-store',credentials:'omit',redirect:'error',signal};
 async function get(suffix:string){const response=await fetch(url+suffix,options);if(response.status===401)throw Error('EXPIRED');if(response.status===403||response.status===404)throw Error('ACCESS');if(!response.ok)throw Error('DRIVE');return response}
 async function metadata(){return (await get('?fields=id,name,mimeType,modifiedTime,version,size,capabilities(canDownload)&supportsAllDrives=true')).json() as Promise<{id:string;name:string;mimeType:string;modifiedTime:string;version:string;size:string;capabilities?:{canDownload?:boolean}}>}
 const before=await metadata();const size=Number(before.size);if(before.id!==masterId||before.mimeType!==xlsxMime||!before.name||!before.version||!before.modifiedTime||!Number.isSafeInteger(size)||size<22||size>50*1024*1024)throw Error('FORMAT');if(before.capabilities?.canDownload===false)throw Error('ACCESS');
 const response=await get('?alt=media&supportsAllDrives=true');const reader=response.body?.getReader();if(!reader)throw Error('DRIVE');const data=new Uint8Array(size);let offset=0;try{while(true){const {value,done}=await reader.read();if(done)break;if(offset+value.length>size)throw Error('CHANGED');data.set(value,offset);offset+=value.length}}finally{await reader.cancel()}if(offset!==size)throw Error('CHANGED');
 const after=await metadata();if(before.version!==after.version||before.modifiedTime!==after.modifiedTime||before.size!==after.size)throw Error('CHANGED');
 return {file:new File([data],before.name,{type:xlsxMime,lastModified:Date.parse(before.modifiedTime)}),version:{name:before.name,modifiedTime:before.modifiedTime,version:before.version}};
}
