// Public identity only. Never store personal client data here.
export function publicIdentity(env=process.env){
 const name=(env.LAVILLE_PUBLIC_NAME||"").trim(),phone=(env.LAVILLE_PUBLIC_PHONE||"").trim(),email=(env.LAVILLE_PUBLIC_EMAIL||"").trim();
 let site="";try{const u=new URL(env.LAVILLE_SITE_URL||"");if(u.protocol==="https:"&&!u.username&&!u.password)site=u.origin}catch{}
 return {name,phone,email,site,configured:!!(name&&site&&(phone||email))};
}
const escapeV=value=>String(value||"").replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
export function makeVCard(identity){if(!identity.configured)throw new Error("Identity not configured");const rows=["BEGIN:VCARD","VERSION:3.0","FN:"+escapeV(identity.name),"N:"+escapeV(identity.name)+";;;;","ORG:Laville Rénovation","TITLE:Artisan couvreur",identity.phone?"TEL;TYPE=WORK,VOICE:"+escapeV(identity.phone):"",identity.email?"EMAIL;TYPE=INTERNET,WORK:"+escapeV(identity.email):"","URL:"+escapeV(identity.site),"END:VCARD"];return rows.filter(Boolean).join("\r\n")+"\r\n"}
