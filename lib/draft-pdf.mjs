import {jsPDF} from "jspdf";
import {calculateDraft} from "./billing.mjs";
const text=v=>{const s=String(v??"").replace(/[\u0000-\u0008\u000b-\u001f]/g," ").replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/[\u202f\u00a0]/g," ");if(/[^\u000a\u0020-\u00ff\u20ac]/.test(s))throw Error("Certains caractères nécessitent l’impression PDF du navigateur.");return s};
const money=c=>(c/100).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/[\u202f\u00a0]/g," ")+" EUR";
export function buildDraftPdf(input){
 const lines=input.lines||[];if(lines.length>100)throw Error("Limite : 100 lignes par document.");
 const totals=calculateDraft(lines,input),doc=new jsPDF({unit:"mm",format:"a4"});const ink=[32,44,37],rust=[151,91,62];let y=0;
 const newPage=(first=false)=>{if(!first)doc.addPage();doc.setFont("helvetica","bold");doc.setFontSize(18);doc.setTextColor(...ink);doc.text("LAVILLE RÉNOVATION",16,20);doc.setFontSize(12);doc.text(input.kind==="facture"?"FACTURE — BROUILLON":"DEVIS — BROUILLON",16,30);doc.setFontSize(9);doc.setTextColor(...rust);doc.text("DOCUMENT NON VALABLE COMME FACTURE DÉFINITIVE",16,38);doc.setDrawColor(206,200,189);doc.line(16,43,194,43);y=52;doc.setTextColor(...ink);doc.setFont("helvetica","normal");doc.setFontSize(10)};
 const ensure=h=>{if(y+h>275)newPage()};const paragraph=(v,w=176)=>{for(const row of doc.splitTextToSize(text(v),w)){ensure(6);doc.text(row,16,y);y+=5}};
 newPage(true);paragraph("Client : "+(input.customer||"À renseigner"));if(input.address)paragraph(input.address);y+=6;
 lines.forEach((line,i)=>{const desc=doc.splitTextToSize(text(line.description||"Prestation"),124);const meta=text(String(line.quantity)+" "+line.unit+" × "+money(Math.round(Number(line.price)*100))+" | TVA "+(input.vatFree?"non applicable":line.tax+" %"));ensure(Math.max(17,desc.length*5+12));doc.setFont("helvetica","bold");desc.forEach(row=>{ensure(6);doc.text(row,16,y);y+=5});doc.text(money(totals.amounts[i].ht),194,y-5,{align:"right"});doc.setFont("helvetica","normal");paragraph(meta);doc.setDrawColor(220,215,207);doc.line(16,y,194,y);y+=6});
 ensure(55);const amounts=[["Total HT",totals.ht],["TVA",totals.vat],["Total TTC",totals.total],["Acompte",totals.advance],[totals.balance<0?"Trop-perçu":"Reste à payer",Math.abs(totals.balance)]];for(const [label,value] of amounts){doc.setFont("helvetica",label==="Total TTC"?"bold":"normal");doc.text(label,110,y);doc.text(money(value),194,y,{align:"right"});y+=7}if(input.vatFree){ensure(7);paragraph("TVA non applicable, art. 293 B du CGI (si applicable).")}
 for(let p=1;p<=doc.getNumberOfPages();p++){doc.setPage(p);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(...rust);doc.text("Brouillon • "+p+"/"+doc.getNumberOfPages(),194,287,{align:"right"})}
 return doc;
}
