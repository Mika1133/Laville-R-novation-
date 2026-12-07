// Draft calculations, monetary values in euro cents. Not an invoice issuance engine.
export const VAT_RATES=[0,5.5,10,20];
export function toScaled(value,decimals,max=1000000){
 const n=Number(value);if(!Number.isFinite(n))return 0;
 return Math.round(Math.min(max,Math.max(0,n))*10**decimals);
}
export function calculateDraft(lines,{discount=0,deposit=0,vatFree=false}={}){
 const roundDiv=(n,d)=>(n+d/2n)/d;
 const off=BigInt(toScaled(discount,2,100));
 const amounts=lines.map(l=>{
  const qty=BigInt(toScaled(l.quantity,3,100000)),price=BigInt(toScaled(l.price,2,100000));
  const net=roundDiv(qty*price*(10000n-off),10000000n);
  const rate=VAT_RATES.includes(Number(l.tax))?Number(l.tax):0;
  const vat=vatFree?0n:roundDiv(net*BigInt(Math.round(rate*100)),10000n);
  return {ht:Number(net),vat:Number(vat),rate:vatFree?0:rate};
 });
 const ht=amounts.reduce((s,l)=>s+l.ht,0),vat=amounts.reduce((s,l)=>s+l.vat,0),total=ht+vat;
 const advance=toScaled(deposit,2,100000000);
 return {amounts,ht,vat,total,advance,balance:total-advance};
}
