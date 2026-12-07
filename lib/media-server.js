import "server-only";
import {backendConfig} from "./backend";
import {PORTRAIT,HERO,HOUSE,CRAFT,PORTFOLIO} from "./portfolio";
export const mediaSlots=["portrait","hero","house","craft","project"];
export function mediaEnabled(c=backendConfig()){return c.enabled&&c.secret.startsWith("sb_secret_")&&process.env.LAVILLE_ENABLE_PUBLIC_MEDIA==="true"}
export function mediaHeaders(c,token){return token?{apikey:c.publishable,Authorization:"Bearer "+token}:{apikey:c.secret}}
export function validMediaId(id){return typeof id==="string"&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)}
export function validMediaPath(path){return typeof path==="string"&&/^photos\/[0-9a-f-]{36}\.jpg$/.test(path)}
export async function publishedMedia(id){const c=backendConfig();if(!mediaEnabled(c))return [];if(id&&!validMediaId(id))return [];try{const query="select=id,slot,category,title,description,storage_path,created_at&approved_for_publication=eq.true&slot=in.(portrait,hero,house,craft,project)&order=created_at.desc&limit="+(id?"1&id=eq."+encodeURIComponent(id):"100");const r=await fetch(c.url+"/rest/v1/laville_media?"+query,{headers:mediaHeaders(c),cache:"no-store",signal:AbortSignal.timeout(6000)});if(!r.ok)return [];return (await r.json()).filter(x=>validMediaId(x.id)&&validMediaPath(x.storage_path)&&mediaSlots.includes(x.slot))}catch{return []}}
export async function publicPortfolio(){const media=await publishedMedia();const slot=(key,fallback)=>{const m=media.find(x=>x.slot===key);return m?{src:"/api/media/"+m.id,alt:m.title||fallback.alt}:fallback};const real=media.filter(x=>x.slot==="project").map(x=>({id:x.id,title:x.title||x.category||"Réalisation",category:x.category||"Autre",src:"/api/media/"+x.id,alt:x.title||"Photographie de chantier",description:x.description||"",city:"",before:"",after:""}));return {portrait:slot("portrait",PORTRAIT),hero:slot("hero",HERO),house:slot("house",HOUSE),craft:slot("craft",CRAFT),projects:real.length?real:PORTFOLIO}}
