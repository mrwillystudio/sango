// Pipe a JSON array of [mail, rounds] pairs into node tests/sim-backtest.cjs.
// No network, report files, or third-party dependencies. Prints aggregates only.
// Fits mode multipliers on the remaining groups. Fixed equations and exponents
// are not refitted, so results on development reports are an internal backtest.
const fs=require('node:fs')
const path=require('node:path')
const reports=JSON.parse(fs.readFileSync(0,'utf8'))
const site=Object.fromEntries(['sim.js','sim-stats.js','sim-engine.js','heroes/details.json','heroes/catalog.js']
  .map(k=>[k,fs.readFileSync(path.join(__dirname,'../public',k),'utf8')]))
// Each input is one [mail, rounds] pair. No report fields are logged.
const vm=require('node:vm')
const space=vm.createContext({document:{getElementById:()=>({})},window:{},en:false,
  details:JSON.parse(site['heroes/details.json']),structuredClone})
const entry=site['sim.js'].split(' async function importRecord(')[0]+
  ' detail=details;return {parseWarMail,defaults,measure,calibration}})();'
const sim=vm.runInContext(site['heroes/catalog.js']+';'+site['sim-stats.js']+
  ';const simStats=window.simStats;'+site['sim-engine.js']+';'+entry+'squadSim',space)
const sum=(xs,fn)=>xs.reduce((s,x)=>s+fn(x),0)
const rounded=n=>+n.toFixed(2)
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
let unmatched=0,clipped=0,methods={}
for(const [i,pair] of reports.entries()){
  const squads=sim.parseWarMail(pair)
  if(!squads.length)continue
  const mode=squads[0].state.o.mode
  if(squads.some(r=>r.state.o.mode!==mode))throw Error('Mixed mode report')
  const v24=sum(squads,r=>{
    methods[r.method]=(methods[r.method]||0)+1
    const {o,team}=r.state
    if(r.span!==o.seconds)clipped++
    if(r.method==='targets')unmatched+=r.encounters.filter(d=>!d.rounds).length
    const battle={...o,endCount:r.end,byCount:+(r.end>=0),uptime:100,totalAtk:-1}
    return sim.measure({team,o:battle}).dps*o.seconds
  })
  const y=sum(squads,r=>r.kills)
  const cap=mode===1&&squads[0].state.o.defenders||Infinity
  const row={group:root(i),mode,y,v24,cap,count:squads.length}
  for(const k of ['forecast','replay']){
    row[k]=sum(squads,r=>r[k+'Raw'])
    if(!Number.isFinite(row[k])||Math.abs(Math.min(row[k]*sim.calibration[k][mode],cap)-squads[0].report[k])>1e-5)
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
function summarize(a,k){
  const err=r=>Math.abs(r[k]-r.y),y=sum(a,r=>r.y)
  const sorted=a.map(r=>err(r)/r.y).sort((a,b)=>a-b)
  return {wape:rounded(100*sum(a,err)/y),mae:rounded(sum(a,err)/a.length),
    median:rounded(50*(sorted[(a.length-1)>>1]+sorted[a.length>>1])),
    bias:rounded(100*(sum(a,r=>r[k])/y-1)),within25:sorted.filter(x=>x<=.25).length,
    improved:a.filter(r=>err(r)<Math.abs(r.v24-r.y)).length}
}
const cv=rows.map(r=>{
  const train=rows.filter(q=>r.group!==q.group&&q.mode===r.mode)
  const score=(k,mean=false)=>Math.min(k==='v24'?Infinity:r.cap,r[k]*fit(train,k,mean))
  return {...r,v24:score('v24',true),robust24:score('v24'),forecast:score('forecast'),replay:score('replay')}
})
console.log({input:reports.length,valid:cv.length,groups:groups(cv),squads:sum(cv,r=>r.count),clipped,unmatched,methods})
for(const k of ['v24','robust24','forecast','replay'])console.log(k,JSON.stringify(summarize(cv,k)))
for(const mode of [0,1,2,3]){
  const a=cv.filter(r=>r.mode===mode),train=rows.filter(r=>r.mode===mode)
  if(!a.length)continue
  console.log(mode,a.length,groups(a),...['v24','forecast','replay'].map(k=>summarize(a,k).wape),
    ...['forecast','replay'].map(k=>fit(train,k)))
}
