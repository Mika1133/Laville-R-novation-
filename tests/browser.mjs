import {chromium} from "playwright";
import {spawn} from "node:child_process";
import {mkdir} from "node:fs/promises";
import assert from "node:assert/strict";
const base="http://127.0.0.1:3117";
const server=spawn("npm",["run","start","--","-p","3117","-H","127.0.0.1"],{stdio:"inherit",env:{...process.env,LAVILLE_ENABLE_BACKEND:"false",LAVILLE_ENABLE_PUBLIC_MEDIA:"false",LAVILLE_SITE_URL:"",NEXT_TELEMETRY_DISABLED:"1"}});
let browser;
try{
 for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break}catch{}if(i===59)throw Error("Server did not start");await new Promise(r=>setTimeout(r,500))}
 browser=await chromium.launch({headless:true});await mkdir("audit-screens",{recursive:true});
 const errors=[];
 for(const name of ["couverture","maison","pluie","gouttiere","matiere","entretien","facade"]){const asset=await fetch(base+"/images/editorial/"+name+".webp");assert.equal(asset.status,200,"Local photo missing: "+name);assert.match(asset.headers.get("content-type")||"",/image\/webp/);assert.ok((await asset.arrayBuffer()).byteLength>1000)}
 for(const width of [320,390,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<500,hasTouch:width<500,deviceScaleFactor:1,reducedMotion:"reduce"});
  const page=await context.newPage();page.on("pageerror",error=>errors.push(String(error)));
  await page.route("**/*",route=>route.request().url().startsWith(base)?route.continue():route.abort());
  for(const path of ["/","/prestations","/realisations","/entreprise","/rendez-vous","/demande-de-devis","/contact","/connect","/pro","/pro/demo"]){
   const response=await page.goto(base+path,{waitUntil:"domcontentloaded"});assert.equal(response?.status(),200,path+" @ "+width);await page.locator("main").first().waitFor();await page.waitForTimeout(100);
   const dimensions=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>document.documentElement.clientWidth+4}).slice(0,8).map(e=>({tag:e.tagName,class:e.className?.baseVal??e.className,right:Math.round(e.getBoundingClientRect().right)}))}));
   if(dimensions.scroll>dimensions.viewport+4){await page.screenshot({path:"audit-screens/overflow-"+width+"-"+path.replaceAll("/","_")+".png",fullPage:true,animations:"disabled"});throw Error(path+" overflow @ "+width+": "+JSON.stringify(dimensions))}
  }
  await page.goto(base);await page.screenshot({path:"audit-screens/home-"+width+".png",fullPage:true,animations:"disabled"});
  await page.getByRole("button",{name:"Couverture",exact:true}).last().click();await page.getByRole("heading",{name:"Une couverture durable."}).waitFor();
  if(width===390){const card=page.getByRole("button",{name:"Découvrir Couverture & rénovation"});await card.scrollIntoViewIfNeeded();await card.click();await page.getByRole("link",{name:"Découvrir la prestation"}).first().waitFor();await page.screenshot({path:"audit-screens/interaction-mobile.png",animations:"disabled"})}
  await context.close();console.log("Responsive check passed:",width);
 }
 const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:"reduce"});const page=await context.newPage();page.on("pageerror",error=>errors.push(String(error)));
 await page.route("**/*",route=>route.request().url().startsWith(base)?route.continue():route.abort());
 await page.goto(base+"/prestations/urgence-toiture");await page.getByRole("link",{name:"Signaler une urgence"}).click();await page.getByLabel("Commune").waitFor();await page.goto(base+"/demande-de-devis");await page.getByText("Couverture & rénovation",{exact:true}).click();await page.getByRole("button",{name:"Continuer"}).click();await page.getByLabel("Commune").fill("Bordeaux");await page.getByLabel("Votre demande").fill("Test de démonstration");await page.getByRole("button",{name:"Continuer"}).click();await page.getByLabel("Nom",{exact:true}).fill("Exemple");await page.getByLabel("E-mail").fill("test@example.test");await page.getByRole("checkbox").check();await page.getByRole("button",{name:"Préparer la demande"}).click();await page.getByText("Aucune donnée n’a été transmise",{exact:false}).waitFor();
 await page.goto(base+"/pro/demo");await page.getByRole("button",{name:"Factures",exact:true}).click();await page.getByLabel("Client",{exact:true}).fill("Exemple");await page.getByLabel("Prestation",{exact:true}).fill("Tuiles");await page.getByLabel("Quantité").fill("25");await page.getByLabel("Prix unitaire HT").fill("65");await page.getByLabel("TVA",{exact:true}).selectOption("10");await page.getByRole("button",{name:"Aperçu du document"}).click();await page.getByText("BROUILLON NON VALABLE COMME FACTURE").waitFor();const download=page.waitForEvent("download");await page.getByRole("button",{name:"Télécharger le PDF"}).click();assert.equal((await download).suggestedFilename(),"laville-facture-brouillon.pdf");await page.screenshot({path:"audit-screens/facturation.png",fullPage:true,animations:"disabled"});
 assert.equal((await context.request.get(base+"/api/pro/data?module=clients")).status(),401);assert.equal((await context.request.get(base+"/api/connect/vcard")).status(),503);assert.equal((await context.request.post(base+"/api/requests",{data:{}})).status(),503);
 assert.deepEqual(errors,[]);console.log("Browser workflows and fail-closed endpoints passed.");
}finally{await browser?.close();server.kill("SIGTERM")}
