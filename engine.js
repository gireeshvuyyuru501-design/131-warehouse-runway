// Warehouse Runway — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  return [b?a/b:null,b*c,Math.max(0,Math.ceil(b*c-a))]
}
if(typeof module!=='undefined')module.exports=score
