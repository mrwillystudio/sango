// Synthetic inputs only. No user battle reports are bundled.
const test=require('node:test')
const assert=require('node:assert/strict')
const path=require('node:path')
const fs=require('node:fs')
const vm=require('node:vm')
const read=name=>fs.readFileSync(path.join(__dirname,'../public',name),'utf8')
// Load the editor (including its real level and undo logic) without a browser.
const events={addEventListener(){}}
const space=vm.createContext({document:{...events,getElementById:()=>events},window:{...events},matchMedia:()=>events,en:false,
  details:JSON.parse(read('heroes/details.json')),structuredClone})
const entry=read('sim.js').split(' return {link,show')[0]+
  ' detail=details;return {parseWarMail,isNpcMail,npcFactors,npcSplit,defaults,measure,forecastKills,troops,preset,setLevel,sharedLevel,share(s){state=s;return encode()},load(hash){decode(hash.slice(1));return state}}})();'
const sim=vm.runInContext(read('heroes/catalog.js')+';'+read('sim-stats.js')+
  ';const simStats=window.simStats;'+read('sim-engine.js')+';'+entry+'squadSim',space)
function fixture(pvp=true){
 const force={fid:'ours',eType:2,soldierType:2103,beginSCnt:15000,endSCnt:9000,beginRound:1,endRound:30,beginBuff:[{k:'atk',v:712}],
 heroTbl:[1003,1032,1047].map((heroType,pos)=>({heroType,heroGrade:38,heroStar:2,pos,skillList:[10,7,7,2].map((level,j)=>({level,skillIdx:j+1}))}))}
 force.recStatList=force.heroTbl.flatMap(({heroType})=>['a','b'].map(tarfid=>({tarfid,heroType,slist:[{k:2,v:400},{k:3,v:500},{k:6,v:2},{k:7,v:8}]})))
 return [{myForceList:[force],enemyForceList:['a','b'].map((fid,i)=>({fid,beginSCnt:1000,eType:pvp?2:41,soldierType:4103,beginBuff:[{k:'def',v:i?2000:500}]})),recType:5},
 {ours:{roundTbl:{a:[{myRoundInfo:{roundStartCnt:12000},enemyRoundInfo:{fid:'a'}}],b:[{myRoundInfo:{roundStartCnt:12000},enemyRoundInfo:{fid:'b'}}]}}}]
}

test('Only deployed generals contribute. Base and Military Hall apply once per nonempty squad',()=>{
  const heroes=fixture()[0].myForceList[0].heroTbl
  for(const [level,hall] of [[1,0],[38,12],[50,18]]){
    for(let size=0;size<=3;size++){
      const team=heroes.map(({heroType},i)=>i<3-size?null:{id:heroType,lv:level,star:i})
      const cap=sim.troops({...sim.defaults(),hall},team)
      assert.equal(cap.baseTroops,size?900:0)
      assert.equal(cap.heroTroops,size*level*100)
      assert.equal(cap.hallBonus,size?hall*450:0)
      assert.equal(cap.max,cap.baseTroops+cap.heroTroops+cap.hallBonus)
      assert.equal(cap.start,cap.max)
      assert.equal(cap.end,cap.start)
    }
  }
})

test('Shared levels drive every member, skill gates, presets and opening strength',()=>{
  const [r]=sim.parseWarMail(fixture(false))
  const s=sim.load(sim.share(r.state))
  assert.equal(sim.sharedLevel(),38)
  s.o.hall=12
  assert.equal(sim.measure().params.start,17700)
  for(const lv of [14,15,24,25,50]){
    sim.setLevel(lv)
    const m=sim.measure()
    assert.equal(m.params.start,6300+300*lv)
    for(const [i,h] of m.members.entries()){
      assert.equal(h.lv,lv)
      assert.equal(h.stats.troops,lv*100)
      assert.equal(m.combat.rows[i].skills[1].level,lv>=15?7:0)
      assert.equal(m.combat.rows[i].skills[2].level,lv>=25?7:0)
    }
  }
  sim.preset(1)
  assert.equal(sim.sharedLevel(),50)
  assert.equal(sim.measure().params.start,21300)
})

test('Mixed reports and links retain original levels until a shared level is chosen',()=>{
  const pair=fixture(false)
  const levels=[38,34,31]
  pair[0].myForceList[0].heroTbl.forEach((h,i)=>{h.heroGrade=levels[i]})
  const [r]=sim.parseWarMail(pair)
  assert.equal(sim.measure(r.state).params.start,15000)
  const s=sim.load(sim.share(r.state))
  assert.equal(s.sharedLv,0)
  assert.deepEqual(Array.from(s.team,h=>h.lv),levels)
  assert.equal(sim.troops().max,11200)
  Object.assign(s.o,{startCount:8900,endCount:6200,hall:12})
  sim.setLevel(40)
  assert.equal(sim.troops().max,18300)
  assert.equal(sim.measure().params.start,8900)
  assert.equal(sim.troops().end,6200)
  assert.deepEqual(Array.from(r.state.team,h=>h.lv),levels)
  assert.equal(sim.load(sim.share(s)).sharedLv,40)
})

test('Predictions are independent of reported kills. Only replay uses actual actions',()=>{
  const pair=fixture(),[r]=sim.parseWarMail(pair)
  assert.equal(r.method,'targets')
  assert.equal(r.state.o.totalAtk,71.2)
  assert.equal(r.kills,5400)
  assert.equal(r.encounters.length,2)
  assert.ok(r.encounters[0].raw>r.encounters[1].raw)
  assert.equal(sim.forecastKills(sim.measure(r.state),r.state.o),r.forecast)
  const mail=pair[0],f=mail.myForceList[0]
  f.recStatList[0].slist[0].v+=200
  mail.enemyForceList[0].endSCnt=1
  const [b]=sim.parseWarMail(pair)
  assert.equal(b.kills,r.kills+200)
  assert.equal(b.replay,r.replay)
  assert.equal(b.forecast,r.forecast)
  f.recStatList[0].slist[2].v+=3
  f.endSCnt=50
  const [c]=sim.parseWarMail(pair)
  assert.equal(c.forecast,r.forecast)
  assert.ok(c.replay>r.replay)
  assert.doesNotMatch(JSON.stringify(c),/"fid"|tarfid|heroTbl|roundTbl/)
})

test('NPC cap is shared across squads. Missing detailed actions fall back to timeline',()=>{
  const pair=fixture(false),f=pair[0].myForceList[0]
  pair[0].myForceList.push(structuredClone(f))
  const [a,b]=sim.parseWarMail(pair)
  assert.equal(a.method,'counts')
  assert.equal(a.report.kills,10800)
  for(const k of ['pre','replay','forecast']){
    assert.ok(Math.abs(a[k]+b[k]-2000)<1e-6)
    assert.equal(a[k],b[k])
  }
  f.recStatList.forEach(x=>x.slist.splice(2))
  assert.equal(sim.parseWarMail(pair)[0].method,'timeline')
})

test('Report settings stay out of links. Custom settings and existing links still load',()=>{
  const [a]=sim.parseWarMail(fixture())
  const s=a.state,link=sim.share(s),r=sim.load(link)
  assert.equal(r.o.totalAtk,-1)
  assert.equal(r.o.forces,5)
  assert.equal(r.o.startCount,0)
  Object.assign(r.o,{def2:42.5,mode:1,uptime:47})
  const user=sim.share(r)
  assert.equal(sim.load(user).o.def2,42.5)
  assert.equal(sim.load(user).o.uptime,47)
  const [head,...tail]=user.split('~')
  const old=[head.split(',').slice(0,-10).join(','),...tail].join('~')
  assert.equal(sim.load(old).o.uptime,100)
  assert.equal(sim.load(old).o.def2,-1)
})

test('ATK override replaces the sum. Uptime only rescales basic output',()=>{
  const [a]=sim.parseWarMail(fixture())
  const s=a.state
  s.o.extraAtk=150
  const full=sim.measure(s)
  assert.equal(full.atk,71.2)
  s.o.uptime=0
  const zero=sim.measure(s)
  assert.equal(zero.combat.basicDps,0)
  assert.equal(full.combat.skillDps,zero.combat.skillDps)
  s.o.totalAtk=-1
  assert.ok(sim.measure(s).atk>=150)
})

test('NPC benchmark rejects player, special and malformed battles before grouping',()=>{
  const [mail]=fixture(false)
  assert.equal(sim.isNpcMail(mail),true)
  assert.equal(sim.isNpcMail(fixture()[0]),false)
  assert.equal(sim.isNpcMail({...mail,recType:7}),false)
  assert.equal(sim.isNpcMail({...mail,enemyForceList:[]}),false)
  assert.equal(sim.isNpcMail({...mail,enemyForceList:[{}]}),false)
  mail.enemyForceList[1].eType=2
  assert.equal(sim.isNpcMail(mail),false)
})

test('The NPC 30s estimate is independent of duration, endpoints, actions and kills',()=>{
  const pair=fixture(false),mail=pair[0],f=mail.myForceList[0]
  for(const e of mail.enemyForceList)e.beginSCnt=20000
  const [a]=sim.parseWarMail(pair)
  f.endRound=65
  f.endSCnt=50
  f.recStatList[0].slist.forEach(x=>x.v+=25)
  mail.enemyForceList[0].endSCnt=10
  const [b]=sim.parseWarMail(pair)
  assert.equal(a.pre,b.pre)
  assert.equal(b.state.o.scenario,2)
  assert.ok(b.remaining)
  assert.notEqual(a.forecast,b.forecast)
  assert.notEqual(a.replay,b.replay)
  assert.equal(a.pre,a.report.pre)
})

test('Role, strength and joint shares affect NPC kills only',()=>{
  const o={...sim.defaults(),unit:0,scenario:3,defenders:20000}
  assert.equal(sim.npcFactors(o,9000).strength,.5)
  assert.equal(sim.npcFactors(o,9000).role,.55)
  assert.equal(sim.npcFactors({...o,scenario:2},9000).role,.75)
  assert.equal(sim.npcFactors({...o,scenario:1},9000).role,1)
  assert.deepEqual([...sim.npcSplit([9000,6000],10000)],[6000,4000])
  assert.deepEqual([...sim.npcSplit([0,0],10000)],[0,0])
  const [r]=sim.parseWarMail(fixture())
  const start=sim.measure(r.state).dps
  r.state.o.scenario=3
  assert.equal(sim.measure(r.state).dps,start)
  const shared=sim.share({team:r.state.team,o:{...sim.defaults(),mode:1,scenario:3}})
  assert.equal(sim.load(shared).o.scenario,3)
  const [header,...rest]=shared.split('~')
  const v25=[header.split(',').slice(0,-1).join(','),...rest].join('~')
  assert.equal(sim.load(v25).o.scenario,0)
})
