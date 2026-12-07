import test from "node:test";
import assert from "node:assert/strict";
import {calculateDraft} from "../lib/billing.mjs";
import {publicIdentity,makeVCard} from "../lib/business.mjs";
test("mixed VAT, discount and deposit are computed in cents",()=>{const r=calculateDraft([{quantity:25,price:65,tax:10},{quantity:12,price:45,tax:10},{quantity:1,price:80,tax:20}],{discount:10,deposit:500});assert.equal(r.ht,202050);assert.equal(r.vat,20925);assert.equal(r.total,222975);assert.equal(r.balance,172975)});
test("5.5 percent rounds to the cent",()=>{const r=calculateDraft([{quantity:1,price:19.99,tax:5.5}]);assert.equal(r.ht,1999);assert.equal(r.vat,110);assert.equal(r.total,2109)});
test("franchise and excess deposit",()=>{const r=calculateDraft([{quantity:2,price:30,tax:20}],{vatFree:true,deposit:75});assert.equal(r.vat,0);assert.equal(r.balance,-1500)});
test("negative and nonfinite inputs cannot create negative invoice lines",()=>{const r=calculateDraft([{quantity:-1,price:100,tax:20},{quantity:Infinity,price:100,tax:20}],{discount:-10});assert.equal(r.total,0)});
test("contact identity fails closed with no configuration",()=>{assert.equal(publicIdentity({}).configured,false);assert.throws(()=>makeVCard(publicIdentity({})));assert.equal(publicIdentity({LAVILLE_SITE_URL:"http://example.test"}).site,"")});
test("vCard escapes separators and newlines",()=>{const id=publicIdentity({LAVILLE_PUBLIC_NAME:"Exemple, Artisan\nFN:Autre",LAVILLE_PUBLIC_PHONE:"+33000000000",LAVILLE_SITE_URL:"https://example.test/connect"});assert.equal(id.site,"https://example.test");const v=makeVCard(id);assert.ok(v.startsWith("BEGIN:VCARD\r\nVERSION:3.0\r\n"));assert.ok(v.includes("FN:Exemple\\, Artisan\\nFN:Autre\r\n"));assert.ok(v.endsWith("END:VCARD\r\n"))});

import {validateIntake} from "../lib/intake.mjs";import {prepareCreate} from "../lib/pro-validation.mjs";
const lead={kind:"devis",need:"Couverture",city:"Bordeaux",description:"Rénovation",name:"Exemple",email:"TEST@example.test",phone:"",consent:true};
test("intake rejects missing consent and normalizes email",()=>{assert.equal(validateIntake({...lead,consent:false}),null);assert.equal(validateIntake(lead).email,"test@example.test")});
test("appointment requests reject impossible or past dates",()=>{const now=new Date("2026-12-07T10:00:00Z");assert.equal(validateIntake({...lead,kind:"rdv",date:"2026-12-06",period:"Matin"},now),null);assert.equal(validateIntake({...lead,kind:"rdv",date:"2026-02-31",period:"Matin"},now),null);assert.equal(validateIntake({...lead,kind:"rdv",date:"2026-12-08",period:"Matin"},now).requested_date,"2026-12-08")});
test("draft creation ignores client-supplied totals",()=>{const input={kind:"facture",customer:"Exemple",address:"",lines:[{description:"Tuiles",unit:"m²",quantity:25,price:65,tax:10}],discount:0,deposit:0,vatFree:false,total:1};const row=prepareCreate("drafts",input);assert.equal(row.payload.totals.total,178750);assert.equal(row.payload.draft,true)});
test("draft creation rejects invalid tax rates",()=>{assert.equal(prepareCreate("drafts",{kind:"facture",customer:"Exemple",address:"",lines:[{description:"Tuiles",unit:"m²",quantity:1,price:65,tax:42}],discount:0,deposit:0,vatFree:false}),null)});

import {buildDraftPdf} from "../lib/draft-pdf.mjs";
test("draft PDF is paginated and produces real PDF bytes",()=>{const doc=buildDraftPdf({kind:"facture",customer:"Client Démo",address:"Bordeaux",lines:Array.from({length:35},()=>({description:"Rénovation de toiture",unit:"m²",quantity:25,price:65,tax:10})),discount:0,deposit:0,vatFree:false});assert.ok(doc.getNumberOfPages()>1);assert.ok(doc.output().startsWith("%PDF-"))});
