export const KINDS=["devis","rdv","contact","qr"];
export function validateIntake(input,now=new Date()){
 if(!input||typeof input!=="object"||!KINDS.includes(input.kind)||input.consent!==true)return null;
 const fields={};for(const [k,max] of Object.entries({need:150,city:120,description:3000,name:150,email:254,phone:40})){if(typeof input[k]!=="string"||input[k].length>max)return null;fields[k]=input[k].trim()}
 if(!fields.need||!fields.city||!fields.name||!/^\S+@[^\s@]+\.[^\s@]+$/.test(fields.email)||fields.email.split("@").length!==2)return null;
 if(["devis","contact"].includes(input.kind)&&!fields.description)return null;
 let date=null,period=null;
 if(input.kind==="rdv"){if(typeof input.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(input.date)||!["Matin","Après-midi"].includes(input.period))return null;const d=new Date(input.date+"T00:00:00Z");if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==input.date||input.date<now.toISOString().slice(0,10))return null;date=input.date;period=input.period}
 return {kind:input.kind,...fields,email:fields.email.toLowerCase(),requested_date:date,period,privacy_ack:true};
}
