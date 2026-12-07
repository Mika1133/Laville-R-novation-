// One-time import of editorial reference images; not photographs of Laville's projects.
import {mkdir,readFile,writeFile,rename,rm} from "node:fs/promises";
import {execFileSync} from "node:child_process";
import sharp from "sharp";
const root="public/images/editorial";
const refs=[
 ["couverture","Jii1bSg3Q_I",2000],
 ["maison","TgliRH1JalE",2000],
 ["pluie","wBMof4BVMWA",1200],
 ["gouttiere","ZzZouwiQWV0",1400],
 ["matiere","Ebjk6R_9dII",1400],
 ["entretien","WBrqXwx8mcA",1400],
 ["facade","6TGBG_2nnBU",1500]
];
await mkdir(root,{recursive:true});
for(const [name,id,width] of refs){
 const tmp=root+"/"+name+".download";
 try{
  execFileSync("curl",["--fail","--location","--silent","--show-error","--retry","2","--max-time","60","--max-filesize","25000000","https://unsplash.com/photos/"+id+"/download?force=true","-o",tmp],{stdio:"inherit"});
  const data=await readFile(tmp);
  const input=sharp(data,{limitInputPixels:80000000});const meta=await input.metadata();
  if(!meta.width||!meta.height||meta.width<650||meta.height<400)throw Error("Invalid source "+name);
  await input.rotate().resize({width,height:width,fit:"inside",withoutEnlargement:true}).webp({quality:84}).toFile(root+"/"+name+".webp.tmp");
  await rename(root+"/"+name+".webp.tmp",root+"/"+name+".webp");
  console.log("Prepared "+name);
 }finally{await rm(tmp,{force:true})}
}
