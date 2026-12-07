import "server-only";
import {publicIdentity} from "./business.mjs";
export function backendConfig(){
 const site=publicIdentity().site;
 const url=(process.env.LAVILLE_SUPABASE_URL||"").replace(/\/$/,"");
 const publishable=process.env.LAVILLE_SUPABASE_PUBLISHABLE_KEY||"";
 const secret=process.env.LAVILLE_SUPABASE_SECRET_KEY||"";
 const turnstileSite=process.env.LAVILLE_TURNSTILE_SITE_KEY||"";
 const turnstileSecret=process.env.LAVILLE_TURNSTILE_SECRET_KEY||"";
 const enabled=process.env.LAVILLE_ENABLE_BACKEND==="true"&&!!site&&/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url)&&publishable.startsWith("sb_publishable_");
 return {site,url,publishable,secret,turnstileSite,turnstileSecret,enabled,intakeEnabled:enabled&&secret.startsWith("sb_secret_")&&!!turnstileSite&&!!turnstileSecret};
}
export function sameOrigin(request,config){return !!config.site&&request.headers.get("origin")===config.site}
export async function getAdmin(token,config=backendConfig()){
 if(!config.enabled||!token)return null;
 try{const res=await fetch(config.url+"/auth/v1/user",{headers:{apikey:config.publishable,Authorization:"Bearer "+token},cache:"no-store",signal:AbortSignal.timeout(8000)});if(!res.ok)return null;const user=await res.json();return user.app_metadata?.laville_role==="admin"?user:null}catch{return null}
}
