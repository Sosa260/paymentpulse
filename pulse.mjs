// Robust anomaly detection. Amounts in NGN, velocity in payments per hour.
const history=[[4200,2],[6500,3],[3800,1],[7800,4],[4800,2],[5600,3],[9100,5],[5100,1],[4400,2],[6900,3],[5900,2],[5300,4],[6200,2],[3700,1],[7600,3],[8200,4],[6400,2],[4700,1],[5400,3],[6100,2],[150000,9]]
function median(xs){
  const sorted=[...xs].sort((a,b)=>a-b)
  return (sorted[Math.floor(xs.length/2)]+sorted[Math.floor((xs.length-1)/2)])/2
}
const model=[0,1].map(i=>{
  const xs=history.map(row=>row[i]), center=median(xs)
  return {center,mad:median(xs.map(x=>Math.abs(x-center)))}
})
export function predict(s){
  const values=s.split(',').map(Number)
  if(!/^\s*\d+(\.\d{1,2})?\s*,\s*\d+\s*$/.test(s)||values.some(v=>!Number.isFinite(v)||v<=0))
    return ['Check input','Enter a positive amount and a whole payment count, separated by a comma.']
  const z=model.map(({center,mad},i)=>0.67449*(values[i]-center)/mad)
  const flag=Math.max(...z)>3.5
  return [flag?'Review payment':'Within threshold','Robust scores: amount '+z[0].toFixed(2)+' · frequency '+z[1].toFixed(2)+'. Review if either exceeds 3.5. A flag is not proof of fraud.']
}
