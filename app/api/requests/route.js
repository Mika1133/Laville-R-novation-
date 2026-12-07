import {backendConfig,sameOrigin} from "../../../lib/backend";
import {validateIntake} from "../../../lib/intake.mjs";
export const dynamic="force-dynamic";
export async function GET(){const c=backendConfig();return Response.json({enabled:c.intakeEnabled,siteKey:c.intakeEnabled?c.turnstileSite:null},{headers:{"Cache-Control":"no-store"}})}
export async function POST(request){
 const c=backendConfig();if(!c.intakeEnabled)return Response.json({error:"Le service de réception n’est pas encore configuré."},{status:503});
 if(!sameOrigin(request,c)||!request.headers.get("content-type")?.startsWith("application/json"))return Response.json({error:"Demande non autorisée."},{status:403});
 try{
 const reader=request.body?.getReader();if(!reader)return Response.json({error:"Demande invalide."},{status:400});let bytes=0;const chunks=[];while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>20000){await reader.cancel();return Response.json({error:"Demande trop volumineuse."},{status:413})}chunks.push(value)}
 const body=JSON.parse(Buffer.concat(chunks).toString("utf8"));const row=validateIntake(body);if(!row||typeof body.token!=="string"||body.token.length>2048)return Response.json({error:"Vérifiez les informations."},{status:400});
 const check=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:c.turnstileSecret,response:body.token}),cache:"no-store",signal:AbortSignal.timeout(8000)});const result=await check.json();if(!check.ok||!result.success||result.hostname!==new URL(c.site).hostname||result.action!=="laville_request")return Response.json({error:"Vérification anti-spam à renouveler."},{status:400});
 const inserted=await fetch(c.url+"/rest/v1/laville_requests",{method:"POST",headers:{apikey:c.secret,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(row),cache:"no-store",signal:AbortSignal.timeout(8000)});
 if(!inserted.ok)return Response.json({error:"La demande n’a pas pu être enregistrée. Réessayez."},{status:502});
 return Response.json({ok:true,message:"Votre demande a été enregistrée. Un rendez-vous reste soumis à confirmation."},{status:201});
 }catch{return Response.json({error:"La demande n’a pas pu être enregistrée. Réessayez."},{status:400})}
}
