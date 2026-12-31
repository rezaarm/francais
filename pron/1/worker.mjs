// Pronunciation check on the phone (Pronunciada 2.1.0, Apache-2.0; ZIPA model CC BY 4.0, see NOTICE). The voice stays here.
import {createScorer} from './index.mjs';
const FILES=[['pronunciada.onnx',30387782],['pronunciada-fr.bin',7537264],['pronunciada-module.wasm',13315347]],ALL=FILES.reduce((a,f)=>a+f[1],0);
let ready=null;
async function get(name,tell){const u=new URL(name,import.meta.url).href,size=FILES.find(f=>f[0]===name)[1];let c=null;try{c=await caches.open('pron-1');const h=await c.match(u);if(h){const b=new Uint8Array(await h.arrayBuffer());if(b.length===size){tell(name,size);return b}await c.delete(u)}}catch(e){}
 const r=await fetch(u);if(!r.ok)throw Error('download '+r.status);const rd=r.body.getReader(),out=new Uint8Array(size);let n=0;for(;;){const{done,value}=await rd.read();if(done)break;if(n+value.length>size)throw Error('size');out.set(value,n);n+=value.length;tell(name,n)}if(n!==size)throw Error('size');
 if(c)try{await c.put(u,new Response(out.slice(),{headers:{'content-type':name.endsWith('wasm')?'application/wasm':'application/octet-stream'}}))}catch(e){}return out}
function load(){return ready=ready||(async()=>{const got={},tell=(k,n)=>{got[k]=n;postMessage({p:Object.values(got).reduce((a,b)=>a+b,0)/ALL})};
 const[m,b,w]=await Promise.all(FILES.map(f=>get(f[0],tell)));const wu=URL.createObjectURL(new Blob([w],{type:'application/wasm'}));
 return createScorer({lang:'fr',model:m,bundle:b,locateFile:n=>n.endsWith('.wasm')?wu:new URL(n,import.meta.url).href})})().catch(e=>{ready=null;throw e})}
onmessage=async e=>{const{id,x,t}=e.data;try{const s=await load();postMessage(x?{id,r:s.score(x,t)}:{id,r:1})}catch(er){postMessage({id,e:String(er&&er.message||er)})}};
