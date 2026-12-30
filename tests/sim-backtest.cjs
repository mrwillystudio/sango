// Pipe a JSON array of [mail, rounds] pairs into node tests/sim-backtest.cjs.
// Only NPC records are admitted before any grouping or simulation.
// No network, report files, or third-party dependencies. Prints aggregates only.
// Fits mode multipliers on the remaining groups. Fixed equations and exponents
// are not refitted, so results on development reports are an internal backtest.
const fs=require('node:fs')
const path=require('node:path')
const pairs=JSON.parse(fs.readFileSync(0,'utf8'))
const site=Object.fromEntries(['sim.js','sim-stats.js','sim-engine.js','heroes/details.json','heroes/catalog.js']
  .map(k=>[k,fs.readFileSync(path.join(__dirname,'../public',k),'utf8')]))
// Each input is one [mail, rounds] pair. No report fields are logged.
const vm=require('node:vm')
const space=vm.createContext({document:{getElementById:()=>({})},window:{},en:false,
  details:JSON.parse(site['heroes/details.json']),structuredClone})
const entry=site['sim.js'].split(' async function importRecord(')[0]+
  ' detail=details;return {parseWarMail,defaults,measure,calibration,forecastRaw,adjustment,isNpcMail}})();'
const sim=vm.runInContext(site['heroes/catalog.js']+';'+site['sim-stats.js']+
  ';const simStats=window.simStats;'+site['sim-engine.js']+';'+entry+'squadSim',space)
const sum=(xs,fn)=>xs.reduce((s,x)=>s+fn(x),0)
const rounded=n=>+n.toFixed(2)
const reports=pairs.filter(pair=>Array.isArray(pair)&&sim.isNpcMail(pair[0]))
const parent=reports.map((_,i)=>i), seen=new Map()
function root(i){
  while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i]}
  return i
}
// Split by transitive overlap, including links via unusable records.
reports.forEach(([mail],i)=>{
  for(const key of mail.fightList||[]){
    if(seen.has(key))parent[root(i)]=root(seen.get(key))
    seen.set(key,i)
  }
})
const rows=[]
for(const [i,pair] of reports.entries()){
  const squads=sim.parseWarMail(pair)
  if(!squads.length)continue
  if(squads.some(r=>r.state.o.mode!==1))throw Error('Non-NPC squad in benchmark')
  const units=squads.map(r=>{
    const {team,o}=r.state
    // Same inputs as the live scenario. No actual end strength, hits or casts.
    const fixed={...o,seconds:30}
    const m=sim.measure({team,o:fixed})
    const f25=m.dps*fixed.seconds*sim.adjustment(fixed)
    const old=sim.measure({team,o}).dps*o.seconds*sim.adjustment(o)
    return {y:r.kills,old,old30:f25,oldReplay:r.replayRaw/(7/r.npcRank)**.25,
      forecast:r.forecastRaw,pre:sim.forecastRaw(m,fixed),replay:r.replayRaw,unit:o.unit}
  })
  const cap=squads[0].state.o.defenders||Infinity
  const row={group:root(i),units,y:sum(units,r=>r.y),cap,land:squads[0].state.o.scenario>=2,
    remaining:pair[0].enemyForceList.some(f=>f.endSCnt>0)}
  for(const k of ['old','old30','oldReplay','forecast','pre','replay']){
    row[k]=sum(units,r=>r[k])
    if(!Number.isFinite(row[k]))throw Error('Non-finite prediction')
    const c=k==='pre'?sim.calibration.forecast:sim.calibration[k]
    if(c&&Math.abs(Math.min(row[k]*c[1],cap)-squads[0].report[k])>1e-5)
      throw Error('Report/UI disagreement')
  }
  rows.push(row)
}
function fit(sample,k,mean=false){
  if(!sample.length||!sum(sample,r=>r[k]))throw Error('Insufficient data in a mode')
  if(mean)return sum(sample,r=>r.y)/sum(sample,r=>r[k])
  let half=sum(sample,r=>r[k])/2
  return sample.filter(r=>r[k]>0).map(r=>[r.y/r[k],r[k]]).sort((a,b)=>a[0]-b[0]).find(r=>(half-=r[1])<=0)[0]
}
const groups=a=>new Set(a.map(r=>r.group)).size

function evaluate(k){
  const fitKey=({old30:'old',pre:'forecast'})[k]||k
  return rows.map(r=>{
    const scale=fit(rows.filter(z=>z.group!==r.group),fitKey)
    const raw=r[k]*scale,pred=Math.min(raw,r.cap)
    const mult=Math.min(scale,r.cap/(r[k]||1))
    const units=r.units.map(x=>({err:Math.abs(x[k]*mult-x.y),y:x.y,unit:x.unit,p:x[k]*mult}))
    return {...r,raw,pred,err:Math.abs(pred-r.y),units}
  })
}
function summary(a){
  if(!a.length)return null
  const y=sum(a,r=>r.y),u=a.flatMap(r=>r.units)
  const sorted=a.map(r=>100*r.err/r.y).sort((a,b)=>a-b)
  const unitWape=z=>rounded(100*sum(z,x=>x.err)/sum(z,x=>x.y))
  return {reports:a.length,groups:groups(a),units:u.length,wape:unitWape(a),
    unitWape:unitWape(u),uncapped:rounded(100*sum(a,r=>Math.abs(r.raw-r.y))/y),
    mae:rounded(sum(a,r=>r.err)/a.length),bias:rounded(100*(sum(a,r=>r.pred)/y-1)),
    median:rounded((sorted[(a.length-1)>>1]+sorted[a.length>>1])/2),
    p90:rounded(sorted[Math.ceil(a.length*.9)-1]),within25:sorted.filter(x=>x<=25).length,
    over50:sorted.filter(x=>x>50).length}
}
console.log({npc:reports.length,valid:rows.length,groups:groups(rows)})
if(groups(rows)<2){console.log('At least two independent NPC groups are needed.');process.exit(0)}
for(const k of ['old30','pre','old','forecast','oldReplay','replay']){
  const a=evaluate(k)
  const land=a.filter(r=>r.land)
  const shields=land.flatMap(r=>r.units).filter(x=>x.unit===0)
  const sums=[summary(a),summary(land),summary(a.filter(r=>!r.land)),summary(a.filter(r=>r.remaining))]
  console.log(k,JSON.stringify(sums[0]),'land / others / not cleared',sums.slice(1).map(r=>r?[r.wape,r.unitWape,r.reports].join('/'):null).join(' '),
    'land shield bias',shields.length?rounded(100*(sum(shields,x=>x.p)/sum(shields,x=>x.y)-1)):'n/a')
}
for(const k of ['forecast','replay'])console.log(k,'calibration',fit(rows,k))
