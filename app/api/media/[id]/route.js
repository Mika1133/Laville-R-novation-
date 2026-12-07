import {backendConfig} from "../../../../lib/backend";
import {publishedMedia,mediaHeaders} from "../../../../lib/media-server";
export const dynamic="force-dynamic";
export async function GET(request,{params}){const {id}=await params;const [row]=await publishedMedia(id);if(!row)return new Response(null,{status:404});const c=backendConfig();try{const r=await fetch(c.url+"/storage/v1/object/authenticated/laville-private/"+row.storage_path,{headers:mediaHeaders(c),cache:"no-store",signal:AbortSignal.timeout(8000)});if(!r.ok)return new Response(null,{status:404});return new Response(r.body,{headers:{"Content-Type":"image/jpeg","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'"}})}catch{return new Response(null,{status:503})}}
