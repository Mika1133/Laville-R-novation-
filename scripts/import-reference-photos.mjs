// One-time import of editorial reference images; not photographs of Laville's projects.
import {mkdir,readFile,rename,rm} from "node:fs/promises";
import {execFileSync} from "node:child_process";
import sharp from "sharp";
const root="public/images/editorial";
const refs=[
 ["couverture","photo-1614418583513-8e96d9160333",2000],
 ["maison","photo-1760290014244-bad33296686e",2000],
 ["pluie","photo-1563174499-c1a4e1aa55ee",1200],
 ["gouttiere","photo-1634853982486-c06f0e17940f",1400],
 ["matiere","photo-1763027125132-58581ad2a4b8",1400],
 ["entretien","photo-1757887092943-b7a07b0a5bd5",1400],
 ["facade","photo-1779777847962-4b01e7406620",1500]
];
await mkdir(root,{recursive:true});
for(const [name,id,width] of refs){
 const tmp=root+"/"+name+".download";
 try{
  execFileSync("curl",["--fail","--location","--silent","--show-error","--retry","2","--max-time","60","--max-filesize","25000000","https://images.unsplash.com/"+id+"?fit=max&fm=jpg&q=85&w="+width,"-o",tmp],{stdio:"inherit"});
  const data=await readFile(tmp);
  const input=sharp(data,{limitInputPixels:80000000});const meta=await input.metadata();
  if(!meta.width||!meta.height||meta.width<650||meta.height<400)throw Error("Invalid source "+name);
  await input.rotate().resize({width,height:width,fit:"inside",withoutEnlargement:true}).webp({quality:84}).toFile(root+"/"+name+".tmp.webp");
  await rename(root+"/"+name+".tmp.webp",root+"/"+name+".webp");
  console.log("Prepared "+name);
 }finally{await rm(tmp,{force:true})}
}
