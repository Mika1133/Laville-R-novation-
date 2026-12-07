import {publicIdentity,makeVCard} from "../../../../lib/business.mjs";
export const dynamic="force-dynamic";
export function GET(){const identity=publicIdentity();if(!identity.configured)return new Response("Coordonnées non configurées.",{status:503,headers:{"Cache-Control":"no-store"}});return new Response(makeVCard(identity),{headers:{"Content-Type":"text/vcard; charset=utf-8","Content-Disposition":"attachment; filename=laville-renovation.vcf","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}})}
