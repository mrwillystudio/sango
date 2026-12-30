// Run with node --test tests/sim-battle.test.cjs. No player reports needed.
const test = require('node:test')
const assert = require('node:assert/strict')
globalThis.window = globalThis
require('../public/sim-stats.js')
require('../public/sim-engine.js')
const details = require('../public/heroes/details.json')
const {simStats:stats,simEngine:engine} = globalThis
const dragon = [1003,1032,1047]
const shields = [1022,1007,1008]
const squad = (ids=dragon,lv=38) => ids.map(id=>({
  id,lv,star:1,book:0,skills:[10,10,10],stats:stats.get(id,lv,1,'弓')
}))
const opts = {seconds:30,pressure:300,start:15000,enemyDef:100}
const run = (options={},ids) => engine.run(squad(ids),{...opts,...options},details)
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(a)),a+' vs '+b)

test('Military Hall counts toward capacity once',()=>{
  const heroes=squad().map(x=>x.stats)
  assert.equal(stats.team(heroes,0).troops,12300)
  assert.equal(stats.team(heroes,12).troops,17700)
  assert.equal(stats.team(heroes,18).troops,20400)
})

test('PvP fits are applied separately to actual normal and skill totals',()=>{
  const a=run({start:10000,pressure:0})
  const b=run({start:20000,pressure:0})
  const c=run({start:10000,enemyDef:110,pressure:0})
  near(b.basicDps/a.basicDps,2**.382)
  near(b.skillDps/a.skillDps,2**.5)
  near(c.basicDps/a.basicDps,1.05**-1.752)
  near(c.skillDps/a.skillDps,1.05**-1.45)
  near(a.coefficient,b.coefficient)
  near(engine.response(0,0,'basic'),0)
})

test('Tier stats and Ironclad anti-ranged modifier are independent',()=>{
  const bow=[21.864,4.5408,1.32,750,5500],armor=[9.912,9.108,1.584,850,0]
  const melee=[16.2,7.2,1.452,1160,0]
  near(engine.matchup(bow,armor,6,13,false).outgoing,.7)
  near(engine.matchup(armor,bow,13,6,false).incoming,.7)
  near(engine.matchup(melee,armor,8,13,false).outgoing,1)
  assert.ok(engine.matchup(melee,armor,8,13).outgoing<1)
})

test('Attrition, healing, mitigation, shields and replay do not double-count',()=>{
  const a=run({pressure:1500},shields)
  const b=run({pressure:1500,autoSupport:false},shields)
  assert.ok(a.absorbed>0&&a.restored>0&&a.left>b.left)
  near(run({byCount:1,endCount:3000,guard:50,heal:999,shield:9000}).left,3000)
  near(run({guard:100}).left,opts.start)
  const baseline=run()
  for(const changes of [{pressure:0},{shield:500},{heal:100}])assert.ok(run(changes).dps>baseline.dps)
  const dead=run({start:1,pressure:99999,heal:99999})
  near(dead.left,0)
  assert.ok(dead.trace.slice(1).every(s=>!s.left&&!s.skill&&!s.normal))
})

test('Pang Tong critical chance changes with rank and sampling is reproducible',()=>{
  const h=squad()
  const [a,b]=[1,10].map(level=>{
    h[1].skills[1]=level
    return engine.run(h,opts,details)
  })
  assert.ok(a.pang.rate<b.pang.rate&&a.dps<b.dps)
  const sample=()=>engine.sample(h,opts,details,64)
  const result=sample()
  assert.deepEqual(result,sample())
  assert.ok(result.low<result.high)
})

test('Timeline agrees with every lineup total including delayed hits, depletion and rider procs',()=>{
  const ids=Object.keys(details).map(Number).filter(id=>stats.get(id,38,1,'弓'))
  for(const [i,id] of ids.entries())for(const [j,seconds] of [3,15,30,60,150,300].entries()){
    const h=squad([id,ids[(i+19)%ids.length],ids[(i+31)%ids.length]],j?50:1)
    for(const m of h){m.star=j;m.book=j?5:-1}
    const params={...opts,seconds,unit:['盾','弓','騎'][j%3],pressure:j===2?50000:300,
      guard:j*5,targets:j||1,def2:15,def3:200,def4:0,def5:500,stacks:4,rider:j===4,chain:true,opening:j/10,interval:j===1?1.1:3,
      basicInterval:j===5?.1:1.3,start:13000,attributeScale:j===5,aimed:j===1,
      duel:{incoming:.7,outgoing:1.1,enemyRanged:!!(j%2)}}
    const c=engine.run(h,params,details)
    assert.ok(Number.isFinite(c.dps)&&c.dps>=0)
    assert.ok(c.low<=c.dps+.00001&&c.dps<=c.high+.00001)
    near(c.trace.reduce((x,z)=>x+z.normal+z.skill,0)/seconds,c.dps)
    near(c.rows.reduce((x,r)=>x+r.dps,c.extra),c.dps)
    near(c.basicDps+c.skillDps,c.dps)
    near(c.left,c.trace.reduce((x,z)=>x-z.lost+z.heals,params.start))
    assert.ok(c.trace.every(z=>z.left>=0&&z.left<=params.start&&(z.initial>0||z.normal+z.skill===0)))
    assert.ok(c.events.every(e=>e.t<=c.alive))
  }
})

test('Secondary DEF affects splash, not primary attacks or raw coefficients',()=>{
  const args={targets:3,rider:true,pressure:0}
  const uniform=run(args),weak=run({...args,def2:0}),strong=run({...args,def2:300})
  near(uniform.dps,run({...args,def2:100,def3:-1}).dps)
  near(run().dps,run({def2:0,def3:300}).dps)
  assert.ok(strong.dps<uniform.dps&&uniform.dps<weak.dps)
  near(strong.coefficient,weak.coefficient)
  near(strong.basicDps,weak.basicDps)
  near(strong.rows[0].dps,weak.rows[0].dps)
  assert.ok(strong.rows[2].skillDps<weak.rows[2].skillDps)
  assert.ok(strong.extra<weak.extra)
  near(strong.trace.reduce((s,x)=>s+x.normal+x.skill,0)/opts.seconds,strong.dps)
})
