// Squad simulator. The draft and comparison stay in this page only.
const squadSim=(()=>{
 'use strict'
 const root=document.getElementById('sim'), all=heroCatalog.items, byId=new Map(all.map(h=>[h.id,h]))
 const t=(z,e)=>en?e:z, name=h=>t(h.name,h.en)
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const n=(v,d=2)=>Number(v.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})
 const plus=v=>(v>0?'+':'')+n(v)+'%'
 const front=['盾','弓','騎'], slug=['shields','bows','riders'], badges=['dun','gong','qi']
 const unitName=i=>t(front[i]+'兵',['Shields','Archers','Cavalry'][i])
 const roles=i=>t(['主將','副將一','副將二'][i],['Lead','Deputy 1','Deputy 2'][i])
 const campName=c=>t(c,({蜀:'Shu',吳:'Wu',群:'Qun',魏:'Wei'})[c])
 const mark=k=>'<img alt="" src="/heroes/mark/'+k+'.png">'
 const pic=h=>'<img class="sqPhoto" src="/heroes/portrait/'+h.id+'.png" alt="">'
 const byName=s=>all.find(h=>h.name===s)
 const first=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
 // MuMu Soldier display stats: attack, defense, HP, speed, range by tier.
 const soldiers={"1":[[8.262,7.59,1.584,940,0],[9.09,8.349,1.584,940,0],[9.912,9.108,1.584,940,0],[10.74,9.867,1.584,940,0],[11.568,10.626,1.584,940,0]],"2":[[18.216,3.784,1.32,750,5000],[20.04,4.1624,1.32,750,5250],[21.864,4.5408,1.32,750,5500],[23.676,4.9192,1.32,750,5750],[25.5,5.2976,1.32,750,6000]],"4":[[13.5,6,1.452,1120,0],[14.85,6.6,1.452,1140,0],[16.2,7.2,1.452,1160,0],[17.55,7.8,1.452,1180,0],[18.9,8.4,1.452,1200,0]],"6":[[21.864,4.5408,1.32,750,5500],[23.676,4.9192,1.32,750,5750],[25.5,5.2976,1.32,750,6000]],"8":[[16.2,7.2,1.452,1280,0],[17.55,7.8,1.452,1300,0],[18.9,8.4,1.452,1320,0]],"10":[[9.912,9.108,1.584,1030,0],[10.74,9.867,1.584,1030,0],[11.568,10.626,1.584,1030,0]],"13":[[9.912,9.108,1.584,850,0],[10.74,9.867,1.584,850,0],[11.568,10.626,1.584,850,0]],"14":[[21.864,4.5408,1.32,750,5500],[23.676,4.9192,1.32,750,5750],[25.5,5.2976,1.32,750,6000]],"15":[[16.2,7.2,1.452,1040,0],[17.55,7.8,1.452,1060,0],[18.9,8.4,1.452,1080,0]],"16":[[9.912,9.108,1.584,850,0],[10.74,9.867,1.584,850,0],[11.568,10.626,1.584,850,0]],"17":[[21.864,4.08672,1.32,750,5500],[23.676,4.42728,1.32,750,5750],[25.5,4.76784,1.32,750,6000]],"18":[[14.58,6.48,1.452,900,2500],[15.795,7.02,1.452,900,2750],[17.01,7.56,1.452,900,3000]]}
 const units=[[1,10,13,16],[2,6,14,17],[4,8,15,18]]
 const samples=[
   ['龍鳳弓','Dragon & Phoenix',1,[1003,1032,1047],[[10,5,5],[5,10,4],[8,5,8]],1],
   ['張角盾','Zhang Jiao',0,[1022,1007,1008],[[10,3,10],[7,10,3],[7,10,2]],2],
   ['東吳弓','Wu Archers',1,[1047,1012,1046],null,1],
   ['混搭騎','Mixed Cavalry',2,[1013,1025,1010],null,1]
 ]
 const prefs=['auto','str','int','cmd','siege','none']
 const config={
   unit:[1,0,2],tier:[3,1,5],type:[1,0,3],seconds:[30,3,300],targets:[1,1,5],
   targetInt:[150,0,1500],targetStr:[150,0,1500],stacks:[0,0,20],nearby:[1,0,5],
   speedDiff:[0,0,5000],extraAtk:[0,0,500,.1],extraDef:[0,0,500,.1],interval:[3,1,12,.1],
   basicInterval:[1,.1,10,.1],scale:[1,.01,1000,.01],distance:[0,0,3,.1],elephants:[0,0,10],
   hit:true,chain:false,wild:false,attributeScale:false,terrain:false,behind:false,normal:true,stationary:true,beacon:false,
   critBonus:[0,0,500,.01],chainDelay:[3,1,6],opening:[0,0,12,.1],pangNpc:false,
   hall:[0,0,18],startCount:[0,0,999999],endCount:[-1,-1,999999],byCount:[0,0,1],enemyTroops:[0,0,999999],windowLoss:[0,0,999999],
   enemyUnit:[2,0,2],enemyType:[0,0,3],enemyTier:[3,1,5],enemyDef:[100,0,1000,.1],panels:true,
   pressure:[300,0,99999],skillShare:[50,0,100],heal:[0,0,99999],shield:[0,0,999999],
   guard:[0,0,100,.1],aidScale:[1,0,1000,.01],autoSupport:true,
   mode:[0,0,3],uptime:[61,0,100],totalAtk:[-1,-1,1000,.1],defenders:[0,0,9999999],forces:[5,1,999],
   def2:[-1,-1,1000,.1],def3:[-1,-1,1000,.1],def4:[-1,-1,1000,.1],def5:[-1,-1,1000,.1],scenario:[0,0,3]
 }
 const defaults=()=>Object.fromEntries(Object.entries(config).map(([k,v])=>[k,typeof v==='boolean'?v:v[0]]))
 let state, pinned, activeSlot=0, detail, pending, loadedHash='', message=''
 // Keep the chosen resonance level even with all three seats empty.
 // Old links and reports can predate resonance. Keep their individual levels
 // until the player explicitly selects a shared level in the editable draft.
 const defaultLevel=38
 function draft(o,team){
   const lv=team[0].lv
   return {o,team,sharedLv:team.every(h=>h.lv===lv)?lv:0}
 }
 const sharedLevel=()=>state?.sharedLv??defaultLevel
 function setLevel(lv){
   if(!valid(lv,1,50))return
   if(!state)preset(0)
   if(lv===state.sharedLv)return
   remember()
   state.sharedLv=lv
   for(const h of state.team)if(h)h.lv=lv
 }
 const inputHero=(id,lv,sk)=>({id,lv,star:id===1003?2:1,skills:sk?sk.slice():[7,7,7],book:0,spec:'auto'})
 function useTeam(i,ids,levels,kind){
   const o=state?.o||defaults()
   o.unit=i;o.type=o.tier>=3?kind:0
   const lv=sharedLevel()||Math.max(...state.team.map(h=>h?.lv||1))
   state=draft(o,ids.map((id,j)=>inputHero(id,lv,levels?.[j])))
   activeSlot=0
 }
 function preset(j){const s=samples[j];useTeam(...s.slice(2))}
 function link(node,roster,arm){
   const ids=roster.split(' ').map(k=>byName(k)?.id)
   if(ids.length!==3||ids.some(id=>!id)||slug.indexOf(arm)<0)return
   const a=document.createElement('a')
   a.href='#sim-'+slug.indexOf(arm)+'-'+ids.join('-')+'-'+Number(node.id.split('-')[1])
   a.className='sqGo';a.textContent=t('帶入編隊模擬器 →','Simulate this squad →');node.append(a)
 }
 // Share only explicitly requested numeric configurations in a URL fragment.
 function encode(){
   const source=state.o.recordCounts||records[recordIndex]?.state.o
   const head=Object.keys(config).map(k=>{
     if(source && Object.hasOwn(source,k) && source[k]===state.o[k])return config[k][0]
     return +state.o[k]
   }).join(',')
   return '#sim-v1-'+[head,...state.team.map(h=>[h.id,h.lv,h.star,...h.skills,h.book,prefs.indexOf(h.spec)].join(','))].join('~')
 }
 const valid=(v,min,max,step=1)=>Number.isFinite(v)&&v>=min&&v<=max&&Math.abs(v/step-Math.round(v/step))<.00001
 function decode(hash){
   if(hash==='sim')return
   const direct=hash.match(/^sim-([012])-(\d{4})-(\d{4})-(\d{4})-([123])$/)
   if(direct){
     const ids=direct.slice(2,5).map(Number)
     if(ids.every(id=>byId.has(id))&&new Set(ids).size===3){useTeam(+direct[1],ids,null,+direct[5]);return}
   }
   if(/^sim-v1-[0-9.,~-]{1,550}$/.test(hash)){
     const [header,...members]=hash.slice(7).split('~').map(r=>r.split(',').map(Number))
     const o=defaults(),keys=Object.keys(config)
     const v23=keys.indexOf('enemyUnit')
     if(header.length===v23-10)header.push(0,3,0,0)
     if(header.length===v23-6)header.push(0,0,-1,0,0,0)
     if(header.length===v23||header.length===keys.indexOf('mode')){
       o.uptime=100 // Existing links assumed uninterrupted contact.
       header.push(...keys.slice(header.length).map(k=>+o[k]))
     }
     if(header.length===keys.indexOf('scenario'))header.push(o.scenario)
     const obs=members.length===4?members.pop():null
     const ready=header.length===keys.length&&header.every((v,j)=>{
       const key=keys[j],rule=config[key],bool=typeof rule==='boolean'
       o[key]=bool?!!v:v
       return bool?(v===0||v===1):valid(v,...rule.slice(1))
     })
     if(ready&&(o.enemyType===0||o.enemyTier>=3)&&(o.type===0||o.tier>=3)&&members.length===3&&new Set(members.map(r=>r[0])).size===3&&members.every(a=>
       a.length===8&&byId.has(a[0])&&valid(a[1],1,50)&&valid(a[2],0,5)&&a.slice(3,6).every(v=>valid(v,1,10))&&valid(a[6],-1,5)&&valid(a[7],0,prefs.length-1))){
       state=draft(o,members.map(a=>({id:a[0],lv:a[1],star:a[2],skills:a.slice(3,6),book:a[6],spec:prefs[a[7]]})))
       if(obs){const r=record(state,obs);if(r){records=[r];recordIndex=0}}
       return
     }
   }
   message=t('連結格式無效，已保留目前編隊。','Invalid link. Your current squad was kept.')
 }
 const dep=src=>new Promise((ok,bad)=>{
   const tag=document.createElement('script');tag.src='/'+src+'.js?v=26';tag.onload=ok;tag.onerror=()=>{tag.remove();bad()};document.head.append(tag)
 })
 async function show(hash){
   if(!state)preset(0)
   if(hash!==loadedHash){message='';previous=null;clearRecords();decode(hash);loadedHash=hash}
   if(!detail){
     root.textContent=t('正在載入武將與技能…','Loading generals and skills…')
     try{
       if(!pending)pending=Promise.all([fetch('/heroes/details.json').then(r=>{if(!r.ok)throw Error();return r.json()}),dep('sim-engine')])
       detail=(await pending)[0]
     }catch{
       pending=null;root.innerHTML='<button data-do="retry">'+t('無法載入，點此重試','Could not load. Retry')+'</button>';return
     }
   }
   render()
 }
 const info=(o=state.o)=>formations[slug[o.unit]][o.type-1]
 const kind=(o=state.o)=>units[o.unit][o.type]
 const soldier=o=>soldiers[kind(o)][o.tier-(o.type?3:1)]
 const optsList=(arr,v)=>arr.map(([value,label])=>'<option value="'+value+'"'+(value===v?' selected':'')+'>'+esc(label)+'</option>').join('')
 const select=(key,label,v,arr,prop='')=>'<select aria-label="'+esc(label)+'" data-key="'+key+'" '+prop+'>'+optsList(arr,v)+'</select>'
 const label=(title,field)=>'<label><span>'+title+'</span>'+field+'</label>'
 const dropdown=(k,title,choices)=>label(title,select(k,title,state.o[k],choices))
 function field(k,title){
   const v=state.o[k]
   if(typeof v==='boolean')return '<label class="sqCheck"><input type="checkbox" data-key="'+k+'"'+(v?' checked':'')+'>'+title+'</label>'
   const [,lo,hi,step=1]=config[k]
   return label(title,'<input type="number" inputmode="'+(step===1?'numeric':'decimal')+'" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+v+'" data-key="'+k+'">')
 }
 // Empty input follows the roster. A manual or reported count already includes the hall.
 function troops(o=state.o,team=state.team) {
   const stats=team.filter(Boolean).map(h=>simStats.get(h.id,h.lv,h.star,front[o.unit]))
   const {troops:max,baseTroops,heroTroops,hallBonus}=simStats.team(stats,o.hall)
   const start=o.startCount||max
   const end=o.endCount<0?start:o.endCount
   return {max,start,end,baseTroops,heroTroops,hallBonus}
 }
 function troopInput(key,title,placeholder,empty) {
   const val=state.o[key]
   return label(title,'<input inputmode="numeric" type="number" min="'+(key==='endCount'?0:1)+'" max="999999" step="1" value="'+(val===empty?'':val)+'" placeholder="'+esc(placeholder)+'" data-key="'+key+'">')
 }
 function opponent(o){
   const foe={unit:o.enemyUnit,type:o.enemyType,tier:o.enemyTier}
   const stats=soldier(foe)
   const duel=simEngine.matchup(soldier(o),stats,kind(o),kind(foe),o.panels)
   return {stats,duel}
 }
 function capacityControls() {
   const o=state.o,a=troops(),{duel,stats}=opponent(o)
   const specialties=o.enemyTier>=3?formations[slug[o.enemyUnit]].map((f,i)=>[i+1,f.title]):[]
   const armor=duel.armorOut<1?t('敵方鐵甲兵抵擋 30% 遠傷','Enemy Ironclads block 30% ranged damage'):
     duel.armorIn<1?t('我方鐵甲兵抵擋 30% 遠傷','Your Ironclads block 30% ranged damage'):t('依射程與專精判定','Range and specialty apply')
   return '<div class="sqSetup"><div class="sqSide"><h4>'+t('我方兵力','Our troops')+'<small>'+
     t('上限約 ','Est. cap ')+n(a.max)+'</small></h4><div class="sqCapacity">'+
     dropdown('hall',t('軍事府','Military Hall'),first(0,18).map(i=>[i,i?'Lv. '+i+'  (+'+n(simStats.hallTroops(i))+')':t('未計入','Excluded')]))+
     troopInput('startCount',t('開戰兵量','Start troops'),t('滿兵 ','Full ')+n(a.max),0)+
     dropdown('byCount',t('兵量變化','Troop model'),[[0,t('逐秒推演','Simulate')],[1,t('指定首尾','Start / end')]])+
     (o.byCount?troopInput('endCount',t('結束兵量','End troops'),t('同開戰','Same as start'),-1):field('pressure',t('每秒基準兵損','Base loss / s')))+
     '</div><div class="sqTroopNote">'+
     (o.startCount?t('開戰兵量已指定，調整共鳴或軍事府只改變上限。','Starting count is fixed. Level and Hall changes only affect the cap. '):'')+
     (o.byCount?t('按首尾線性推算，略過治療與承傷。','Linear troop path. Losses and healing already included.'):
       t('基準兵損為減傷前假設。填 0 可固定兵量。','Loss before defenses. Set 0 for constant strength.'))+
     (o.startCount||o.endCount>=0?button('autotroops',t('恢復滿兵','Full strength')):'')+'</div></div>'+
     '<div class="sqSide"><h4>'+t('敵方部曲','Opponent')+'<small>'+t('承傷 ×','Damage taken ×')+n(duel.outgoing,2)+t('（未計加防）',' before DEF buffs')+'</small></h4><div class="sqCapacity">'+
     dropdown('enemyUnit',t('敵方兵種','Enemy unit'),front.map((_,i)=>[i,unitName(i)]))+
     dropdown('enemyTier',t('敵方兵階','Enemy tier'),first(1,5).map(i=>[i,t(i+' 階','Tier '+i)]))+
     dropdown('enemyType',t('敵方專精','Enemy specialty'),[[0,t('一般'+unitName(o.enemyUnit),'Standard')],...specialties])+
     field('enemyDef',t('敵防加成 %','Enemy DEF %'))+
     '</div><div class="sqTroopNote">'+armor+' · '+t('面板防禦 ','Base DEF ')+n(stats[1])+'</div>'+defenseInputs(o)+'</div></div>'+ 
     '<details id="sqAid"><summary>'+t('承傷、治療與護盾','Incoming damage, healing and shields')+'</summary>'+
     '<div class="sqFlags">'+field('panels',t('按雙方兵階面板換算（試算）','Use tier stats (estimate)'))+
     (o.byCount?'':field('autoSupport',t('套用武將治療、護盾與部分條件防禦','Apply modeled support and conditional DEF')))+'</div>'+
     (o.byCount?'<p>'+t('指定首尾時，改回逐秒推演即可設定承傷。','Choose Simulate to adjust incoming damage.')+'</p>':
       '<div class="sqInputs">'+(o.hit?field('skillShare',t('來襲技能占比 %','Incoming skill %')):'')+
       field('guard',t('額外減傷 %','Extra mitigation %'))+field('shield',t('起始護盾（兵）','Opening shield'))+
       field('heal',t('額外治療（兵／秒）','Extra heal / s'))+
       (o.autoSupport?field('aidScale',t('每點治療／護盾係數換兵','Troops / support coeff.')):'')+'</div>'+
       '<p>'+t('每秒結算一次來襲傷害。武將治療與護盾係數預設每點換算 1 兵，可自行校正。治療不超過開戰兵量。','One incoming packet per second. Healing and shield coefficients default to 1 troop per point. Adjust to calibrate. Healing is capped at opening strength.')+'</p>')+
     '</details>'
 }
 // Players can supply the reference troop count and measured loss in
 // the mark window. Never compare modeled coefficients against HP.
 const chainActive=o=>o.enemyTroops?20*o.windowLoss>o.enemyTroops:o.chain
 function chainSettings(o){
   if(!state.team.some(h=>h?.id===1032))return ''
   return '<div class="sqChain"><b>'+t('龐統 · 鐵索二段','Pang Tong · Iron Chain')+'</b>'+
     '<div class="sqInputs">'+troopInput('enemyTroops',t('敵方主目標基準兵量','Enemy reference troops'),t('留空手動判斷','Blank = manual'),0)+
     (o.enemyTroops?field('windowLoss',t('6 秒內累計兵損','Troops lost in 6s')):'')+
     (chainActive(o)?field('chainDelay',t('達標秒數 1–6','Trigger time, 1–6s')):'')+'</div>'+
     (o.enemyTroops?'<p>'+t('超過 5% 至少要損失 ','Over 5% requires at least ')+n(Math.floor(o.enemyTroops/20)+1)+
        (chainActive(o)?t(' 兵，已計入二段。',' losses. Follow-up enabled.'):t(' 兵，未達門檻。',' losses. Below threshold.'))+
        t('假設每次鐵索戰況相同，基準兵量由你指定。',' Each mark uses the same scenario and the supplied reference count.')+'</p>':
        field('chain',t('假設敵方主目標 6 秒內累計損失超過 5% 兵力','Assume the primary target loses over 5% in 6s')))+'</div>'
 }
 function settings(){
   const o=state.o,u=kind(o)
   return '<div class="sqInputs">'+
    field('targetInt',t('敵方最低智力','Lowest enemy INT'))+field('targetStr',t('敵方武力','Enemy STR'))+
    field('nearby',t('身邊敵隊數','Enemies nearby'))+field('stacks',t('已擊潰隊數','Defeats so far'))+
    field('speedDiff',t('移速優勢','Speed advantage'))+field('interval',t('主動技間隔（秒）','Skill interval (s)'))+
    field('opening',t('首次主動技秒數（0 自動）','First cast in s (0 = auto)'))+
    field('basicInterval',t('普攻間隔（秒）','Basic interval (s)'))+
    field('scale',t('每係數傷害倍率','Damage scale'))+
    optionalPercent('totalAtk',t('開戰總攻擊加成 %','Total opening ATK %'),t('自動計算','Auto'))+
    (o.totalAtk<0?field('extraAtk',t('額外攻擊 %','Extra ATK %')):'')+field('extraDef',t('額外防禦 %','Extra DEF %'))+
    (u===6?field('distance',t('距離增傷 0–3%','Range bonus 0–3%')):'')+
    (u===15?field('elephants',t('附近友軍象騎數','Nearby elephants')):'')+
    '</div><div class="sqFlags">'+field('normal',t('計入普攻','Include basic attacks'))+
    field('hit',t('受到普攻','Taking basic hits'))+
    field('wild',t('對野怪','Monster target'))+field('beacon',t('在烽火臺範圍','Within beacon range'))+
    field('attributeScale',t('試套用屬性曲線','Experimental stat curves'))+
    (u===6?field('stationary',t('原地持續作戰','Stationary combat')):'')+
    (u===14?field('terrain',t('特殊地形','Special terrain')):'')+
    (u===18?field('behind',t('背後普攻','Rear attacks')):'')+
    '</div>'+chainSettings(o)+'<p>'+t('開戰總攻擊加成會取代武將、陣營與額外攻擊加成，清空即恢復自動計算。額外攻防只填兵營與科技。','Opening ATK replaces general, faction and extra ATK buffs. Clear for automatic calculation. Extra stats cover barracks and research.')+'</p>'
 }
 function measure(input=state){
   const o=input.o,u=kind(o),unit=front[o.unit],base=soldier(o)
   const members=input.team.map(h=>({...h,stats:simStats.get(h.id,h.lv,h.star,unit,{spec:h.spec})}))
   const s=simStats.team(members.map(h=>h.stats),o.hall),counts=troops(o,input.team)
   const atk=o.totalAtk>=0?o.totalAtk:s.atkPct+o.extraAtk, defense=s.defPct+o.extraDef
   let bonus=0,reduce=0
   if(u===6){
     if(o.stationary)for(let sec=1;sec<=o.seconds;sec++)bonus+=.3*Math.min(sec,10)/o.seconds
     bonus+=o.distance
   }
   if(u===14&&o.terrain)bonus=8
   if(u===15)reduce=bonus=.4*o.elephants
   const {duel}=opponent(o)
   // Time-dependent Aimed Archer stacks are evaluated on each hit.
   const fixed=u===6?o.distance:bonus
   const factor=base[0]/10*o.scale*(1+fixed/100)
   const basic=o.normal?(o.uptime/100)*10*factor/o.basicInterval*(u===18&&o.behind?1.75:1):0
   const {recordCounts,...settings}=o
   const params={...settings,chain:chainActive(o),unit,scale:factor,basic,attackPct:atk,defense,
     start:counts.start,duel,unitGuard:reduce,aimed:u===6&&o.stationary,rider:u===8}
   const combat=simEngine.run(members,params,detail)
   if(combat.pang)combat.rows[combat.pang.slot].support=combat.pang.dps
   const {extra,dps,coefficient:coef}=combat
   const def=defense+combat.defPct, conditional=combat.conditionalDefPct
   return {s,counts,members,combat,params,base,atk,bonus,reduce,extra,dps,coef,def,conditional,combined:def+conditional,defense}
 }

 const button=(key,title,attr='')=>'<button type="button" data-do="'+key+'" '+attr+'>'+title+'</button>'
 const swatch=h=>mark(({魏:'wei',蜀:'shu',吳:'wu',群:'qun'})[h.camp])
 const lang=a=>a[+en]||a[0]
 const attribute=k=>t(({str:'武力',int:'智力',cmd:'統率',siege:'攻城',none:'不分配'})[k],({str:'STR',int:'INT',cmd:'CMD',siege:'Siege',none:'Unspent'})[k])
 const memberTag=(id)=>esc(name(byId.get(id)))
 function card(m,i,r){
   const h=byId.get(m.id), s=m.stats, title=memberTag(h.id), key=k=>'h'+i+'.'+k
   const sel=(k,l,value,arr,p)=>select(key(k),name(h)+' '+l,value,arr,p)
   const skillRows=detail[m.id].slice(0,4).map((item,j)=>{
     const book=j===3,lock=[1,15,25,1][j],locked=m.lv<lock
     const skill=esc(lang(item.name))
     const v=book?m.book:m.skills[j]
     const choices=book?[[-1,t('未解鎖','Locked')],...first(0,5).map(a=>[a,a+' ★'])]:first(1,10).map(a=>[a,'Lv. '+a])
     const ctrl=locked?'<small>'+t(lock+' 級解鎖','Lv. '+lock+' unlock')+'</small>':sel(book?'book':j,skill,v,choices)
     return '<div class="sqSkill'+(locked||v<0?' muted':'')+'"><img alt="" src="/heroes/skill/'+item.icon+'.png"><span><small>'+
       (book?t('兵書 · 第四技','Book · 4'):j?t('被動 '+j,'Passive '+j):t('主動技','Active'))+
       '</small><span>'+skill+'</span></span>'+ctrl+'</div>'
   }).join('')
   return '<article class="sqCard'+(activeSlot===i?' showing':'')+'" data-slot="'+i+'">'+
    '<div class="sqHero"><button class="sqPortrait" data-do="pick-'+i+'" aria-label="'+esc(t('更換','Replace ')+name(h))+'">'+pic(h)+swatch(h)+'</button>'+
    '<div class="sqBio"><div class="sqGrade"><span>'+roles(i)+'</span>'+mark(badges[state.o.unit])+' '+s.grade+'</div>'+
    '<strong>'+title+'</strong><div class="sqActions">'+button('pick-'+i,t('換將','Change'))+
    (i?button('swap-'+i+'-0',t('任主將','Lead')):'')+
    (i===1?button('swap-1-2','⇄','aria-label="'+t('交換副將','Swap deputies')+'" title="'+t('交換副將','Swap deputies')+'"'):'')+'</div></div></div>'+
    '<div class="sqBuild"><div class="sqPair">'+'<div class="sqMemberCount"><small>Lv. '+m.lv+' · '+t('帶兵','Troops')+'</small><b>+'+n(s.troops)+'</b></div>'+
    label(t('星數','Stars'),sel('star',t('星數','stars'),m.star,first(0,5).map(v=>[v,v+' ★'])))+'</div>'+
    skillRows+
    '<div class="sqPoints">'+label(t('加點','Points')+' +'+s.points,sel('spec',t('加點','stat'),m.spec,prefs.map(k=>[k,k==='auto'?t('主屬 · ','Auto · ')+attribute(s.main):attribute(k)])))+'</div>'+
    '<div class="sqStats">'+['str','int','cmd'].map(k=>'<div><small>'+attribute(k)+'</small><b>'+n(s[k])+'</b></div>').join('')+'</div>'+
    '<div class="sqBottom"><a href="#heroes-'+h.id+'">'+t('圖鑑','Profile')+' ↗</a><span>'+t('施放 ','Casts ')+r.casts+' · '+n(r.dps,1)+' DPS</span></div>'+
    (m.id===1032&&r.skills[1].level?'<small class="sqAid">'+t('主將暴擊貢獻 ','Lead crit gain ')+'+'+n((r.support||0),1)+' DPS</small>':'')+'</div></article>'
 }
 // Battle records stay in memory. Retain only the squad and numeric counters,
 // never account data, messages, paths or per-opponent identifiers.
 let records=[],recordIndex=0
 function record(s,nums){
   if(nums.length!==13||nums.some(v=>!valid(v,0,1e9))||!nums[0]||nums[0]>100000)return null
   const rows=s.team.map((h,i)=>{
     const [skill,normal,casts,hits]=nums.slice(1+4*i,5+4*i)
     return {id:h.id,skill,normal,casts,hits,total:skill+normal}
   })
   const kills=rows.reduce((sum,row)=>sum+row.total,0)
   if(!kills)return null
   return {state:structuredClone(s),rows,kills,span:nums[0]}
 }
 function clearRecords(){records=[];recordIndex=0}
 function parseWarMail(obj){
   const rounds=Array.isArray(obj)?obj[1]:null
   if(Array.isArray(obj))obj=obj[0]
   if(!Array.isArray(obj?.myForceList))return []
   const results=[]
   for(const f of obj.myForceList.slice(0,12)){
     if(!Array.isArray(f?.heroTbl)||f.heroTbl.length!==3||!Array.isArray(f.recStatList))continue
     const team=[],counts=[+f.endRound-(+f.beginRound)+1]
     const sorted=[...f.heroTbl].sort((a,b)=>Math.abs(a.pos)-Math.abs(b.pos))
     for(const h of sorted){
       const id=+h.heroType,lv=+h.heroGrade,star=+h.heroStar
       if(!byId.has(id)||!valid(lv,1,50)||!valid(star,0,5)||!Array.isArray(h.skillList))break
       const level=k=>+(h.skillList.find(a=>+a.skillIdx===k)?.level||0)
       const skills=[1,2,3].map(k=>level(k)||1),book=level(4)-1
       if(!valid(book,-1,5)||skills.some(k=>!valid(k,1,10)))break
       const totals=[0,0,0,0],order=[2,3,6,7]
       for(const r of f.recStatList){
         if(+r.heroType!==id||!Array.isArray(r.slist))continue
         for(const stat of r.slist){
           const j=order.indexOf(+stat.k)
           if(j>=0)totals[j]+=+stat.v
         }
       }
       counts.push(...totals)
       team.push({id,lv,star,skills,book,spec:'auto'})
     }
     if(team.length!==3||new Set(team.map(h=>h.id)).size!==3)continue
     const unit=[1,2,4].indexOf(Math.floor(f.soldierType/1000)),tier=f.soldierType%100
     if(unit<0||!valid(tier,1,5))continue
     const special=Math.floor(f.soldierType/100)%10
     const type=tier>=3 && special>=1 && special<=3 ? special : 0
     const startCount=valid(f.beginSCnt,1,999999)?f.beginSCnt:0
     const endCount=startCount&&valid(f.endSCnt,0,999999)?f.endSCnt:-1
     const o={...defaults(),unit,tier,type,startCount,endCount,byCount:+(endCount>=0),seconds:Math.max(3,Math.min(counts[0],300))}
     o.recordCounts={startCount,endCount}
     const rec=record({team,o},counts)
     if(rec){
       projectRecord(rec,f,obj,rounds)
       results.push(rec)
     }
   }
   if(results.length)sumReport(results)
   return results
 }
 // V26 · empirical kill estimates, separate from the relative DPS scale.
 // One multiplier per mode, the prediction-weighted median of actual / raw.
 const calibration={
   forecast:[1.061180418,4.868311641,3.492898946,1.015843810],
   replay:[.934205274,5.004156986,4.848851658,.895487944]
 }
 const contact=[61,85,98,98]
 const sumBy=(rows,key)=>rows.reduce((s,r)=>s+r[key],0)
 const modeName=i=>t(['玩家對戰','資源地 / NPC','特殊戰 6','特殊戰 7'][i],['PvP','Land / NPC','Special 6','Special 7'][i])
 function adjustment(o,replay=false){
   const size=o.forces/5
   if(!replay&&o.mode===0)return size**.3
   const unit=Math.sqrt(10/soldier(o)[0])
   const duration=o.mode===1?Math.sqrt(30/Math.max(9,Math.min(120,o.seconds))):1
   return unit*duration*(replay&&o.mode<2?size**.15:1)
 }
 // V26. These corrections estimate kills only, never raw DPS or PvP damage.
 // Scenario codes: solo NPC, group NPC, solo land, group land.
 const landCounts=[[7,12000],[9,14000],[10,15500],[12,19000],[13,21500],[14,22500],[15,23000]]
 function isNpcMail(mail){
   return mail?.recType===5&&Array.isArray(mail.myForceList)&&mail.myForceList.some(f=>f?.eType===2)
     &&Array.isArray(mail.enemyForceList)&&mail.enemyForceList.length>0
     &&mail.enemyForceList.every(f=>Number.isInteger(f?.eType)&&f.eType!==2)
 }
 function npcContext(mail){
   const foes=mail.enemyForceList
   const allies=mail.myForceList.filter(f=>f?.eType===2&&f.beginSCnt>0)
   const land=foes.every(f=>f.eType===41)
   const tier=foes[0]?.soldierType%100
   return {scenario:(land?2:0)+(allies.length>1?1:0),
     rank:[1,3,5,7,9].includes(tier)&&foes.every(f=>f.soldierType%100===tier)?tier:7}
 }
 function npcFactors(o,n){
   const solo=o.scenario%2===0,land=o.scenario>=2
   const role=solo?.75:land&&o.unit===0?.55:1
   const strength=land&&o.defenders?Math.max(.25,Math.min(1,n/(.9*o.defenders))):1
   const duration=(30/Math.max(9,Math.min(120,o.seconds)))**.25
   return {role,strength,duration}
 }
 function forecastRaw(m,o){
   const raw=(m.combat.basicDps+m.combat.skillDps)*o.seconds*adjustment(o)
   if(o.mode!==1)return raw
   const {role,strength,duration}=npcFactors(o,m.counts.start)
   return raw*role*strength*duration
 }
 function npcSplit(values,limit){
   const total=values.reduce((a,b)=>a+b,0)
   const ratio=limit>0&&total>limit?limit/total:1
   return values.map(n=>n*ratio)
 }
 const forecastKills=(m,o)=>Math.min(forecastRaw(m,o)*calibration.forecast[o.mode],
   o.mode===1&&o.defenders?o.defenders:Infinity)
 function buffValue(f,k){
   const v=Array.isArray(f?.beginBuff)?f.beginBuff.find(b=>b?.k===k)?.v:null
   return valid(v,0,10000)?v/10:-1
 }
 function enemyPanel(f){
   const unit=[1,2,4].indexOf(Math.floor(f?.soldierType/1000))
   const tier=f?.soldierType%100, type=Math.floor(f?.soldierType/100)%10
   return unit<0||!valid(tier,1,5)?null:{unit,tier,type:tier>=3&&valid(type,1,3)?type:0}
 }
 // Read anonymous per-opponent inputs. Neither kills nor enemy losses select a target.
 function engagements(f,foes,battle,team){
   const map=new Map()
   for(const foe of foes)if(foe?.fid!=null)map.set(foe.fid,foe)
   const targets=new Map()
   for(const row of f.recStatList){
     const i=team.findIndex(h=>h.id===+row?.heroType)
     if(i<0||!Array.isArray(row.slist))continue
     const id=row.tarfid
     if(!targets.has(id)){
       const foe=map.get(id)
       targets.set(id,{foe:enemyPanel(foe),def:buffValue(foe,'def'),strength:0,rounds:0,
         actions:team.map(()=>({hits:0,casts:0})),hits:0,casts:0})
     }
     const d=targets.get(id)
     for(const a of row.slist){
       const key=+a.k===7?'hits':+a.k===6?'casts':''
       if(key&&valid(+a.v,0,1e9)){d.actions[i][key]+=+a.v;d[key]+=+a.v}
     }
   }
   const table=battle?.[f.fid]?.roundTbl
   if(table&&typeof table==='object')for(const batch of Object.values(table)){
     if(!Array.isArray(batch))continue
     for(const round of batch){
       const d=targets.get(round?.enemyRoundInfo?.fid),n=round?.myRoundInfo?.roundStartCnt
       if(d&&valid(n,0,999999)){d.strength+=n;d.rounds++}
     }
   }
   for(const d of targets.values())d.strength=d.rounds?Math.round(d.strength/d.rounds):0
   return [...targets.values()].filter(d=>d.hits||d.casts)
 }
 function pvpReplay(rec){
   const {team,o}=rec.state,seconds=Math.max(18,o.seconds)
   // Reference per-action power at 15k, then apply each encounter's own inputs.
   const ref=measure({team,o:{...o,seconds,uptime:100,startCount:15000,endCount:-1,
     byCount:1,enemyDef:0,panels:false,targets:1}})
   const mean=rec.end<0?o.startCount:(o.startCount+rec.end)/2
   for(const d of rec.encounters){
     const def=d.def<0?100:d.def
     const panel=d.foe?simEngine.matchup(soldier(o),soldier(d.foe),kind(o),kind(d.foe),true).outgoing:1
     const count=d.strength||mean||o.startCount||ref.counts.max
     // Partially pool noisy troop and defense fits toward the reference.
     const factor=k=>Math.sqrt(panel)*simEngine.response(15000*(count/15000)**.75,
       100*(Math.sqrt(1+def/100)-1),k)
     const basic=factor('basic'),skill=factor('skill')
     d.raw=d.actions.reduce((s,a,i)=>{
       const r=ref.combat.rows[i]
       return s+r.basicDps*a.hits*basic+r.skillDps*seconds/Math.max(1,r.casts)*a.casts*skill
     },0)*adjustment(o,true)
   }
   return sumBy(rec.encounters,'raw')
 }
 function projectRecord(rec,f,mail,battle){
   const foes=Array.isArray(mail.enemyForceList)?mail.enemyForceList.filter(Boolean):[]
   const {team,o}=rec.state
   const mode=f.eType===2?(foes.length&&!foes.some(e=>e.eType===2)?1:0):mail.recType===6?2:mail.recType===7?3:0
   rec.end=o.endCount
   rec.atk=buffValue(f,'atk')
   rec.encounters=engagements(f,foes,battle,team)
   const context=mode===1&&isNpcMail(mail)?npcContext(mail):{scenario:0,rank:7}
   rec.npcRank=context.rank
   const defenders=mode===1&&foes.length&&foes.every(e=>valid(e.beginSCnt,1,999999))?sumBy(foes,'beginSCnt'):0
   // Only the PvP attack panel was comparable to the manual ATK input.
   // Never use actual casts, hits, round strength or end counts in forecastRaw.
   Object.assign(o,{mode,scenario:context.scenario,uptime:contact[mode],byCount:0,endCount:-1,
     defenders:defenders<=9999999?defenders:0,forces:Math.min(999,foes.length||5),
     totalAtk:mode===0?rec.atk:-1})
   o.recordCounts={startCount:o.startCount,endCount:-1,forces:o.forces,totalAtk:o.totalAtk,defenders:o.defenders,scenario:o.scenario}
   rec.forecastRaw=forecastRaw(measure({team,o}),o)
   if(mode===1){
     const preset={...o,seconds:30}
     rec.preRaw=forecastRaw(measure({team,o:preset}),preset)
     rec.remaining=foes.some(f=>f.endSCnt>0)
   }
   rec.method='timeline'
   if(mode===0&&rec.encounters.length){
     rec.method='targets'
     rec.replayRaw=pvpReplay(rec)
   }else{
     const c=measure({team,o:{...o,uptime:100,endCount:rec.end,byCount:+(rec.end>=0)}}).combat
     let basic=c.basicDps*o.seconds,skill=c.skillDps*o.seconds
     if(mode===1&&rec.encounters.length){
       rec.method='counts'
       basic*=sumBy(rec.rows,'hits')/(3*o.seconds)
       skill*=sumBy(rec.rows,'casts')/Math.max(1,sumBy(c.rows,'casts'))
     }
     rec.replayRaw=(basic+skill)*adjustment(o,true)*(mode===1?(7/context.rank)**.25:1)
   }
 }
 function sumReport(rows){
   // Apply the defender cap once to all squads together. PvP may include healing.
   const summary={kills:sumBy(rows,'kills')}
   const metrics=rows.every(r=>r.state.o.mode===1)?['pre','forecast','replay']:['forecast','replay']
   for(const key of metrics){
     for(const r of rows)r[key]=r[key+'Raw']*calibration[key==='pre'?'forecast':key][r.state.o.mode]
     const npc=rows.filter(r=>r.state.o.mode===1)
     const shares=npcSplit(npc.map(r=>r[key]),npc[0]?.state.o.defenders)
     npc.forEach((r,i)=>{r[key]=shares[i]})
     summary[key]=sumBy(rows,key)
   }
   for(const r of rows)r.report=summary
 }
 async function importRecord(file){
   if(!file)return
   try{
     if(file.size>8*1024*1024)throw Error()
     const head=(await file.slice(0,20).text()).trimStart()
     let data=[]
     if(head.startsWith('[')||head.startsWith('{')){
       try{data=parseWarMail(JSON.parse(await file.text()))}catch{}
     }
     if(!data.length){
       const reader=file.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
       const decoder=new TextDecoder()
       let raw='',size=0
       for(;;){
         const {done,value}=await reader.read()
         if(done)break
         size+=value.byteLength
         if(size>24*1024*1024){await reader.cancel();throw Error()}
         raw+=decoder.decode(value,{stream:true})
       }
       data=parseWarMail(JSON.parse(raw+decoder.decode()))
     }
     if(!data.length)throw Error()
     records=data;loadRecord(0)
     root.querySelector('#sqActual')?.scrollIntoView({block:'center'})
   }catch{
     message=t('讀不到三將戰報。請選 warmailn 中的單場紀錄或對應 JSON，檔案上限 8 MB。','Select a three-general battle from warmailn or its JSON, up to 8 MB.')
     root.querySelector('#sqMessage').textContent=message
   }
 }
 function loadRecord(i){
   const rec=records[i];if(!rec)return
   const {o,team}=structuredClone(rec.state)
   recordIndex=i;state=draft(o,team);activeSlot=0;previous=null
   archive.clear();message='';render()
 }
 function scorePanel(r){
   if(!r.report)return ''
   const score=(s,k)=>{
     const delta=s[k]-s.kills,err=Math.abs(delta/s.kills)*100
     return [k==='pre'?t('戰前 30 秒','30s preset'):k==='forecast'?t('同時長試算','Matched time'):t('戰報回放','Replay'),n(s[k],0),n(s.kills,0),
       (delta>=.5?'+':'')+n(Math.round(delta),0),n(err,1)+'%']
   }
   const table=s=>gridTable([t('擊殺對照','Kills'),t('估計','Est.'),t('實際','Actual'),t('差額','Diff.'),t('誤差','Error')],
     [...(s.pre!=null?[score(s,'pre')]:[]),score(s,'forecast'),score(s,'replay')])
   const method=r.method==='targets'?t('依各將對各敵隊的出手、兵量與敵防回放。','Uses actions, strength and DEF by target.'):
     r.method==='counts'?t('依實際普攻與施放總數校正。','Uses squad attack and cast totals.'):
     t('特殊戰或出手資料不足，依首尾兵量和模擬節奏回放。','Special mode or missing actions. Uses a timeline with reported troop endpoints.')
   const atk=r.atk<0?'':t('開戰攻擊 +','Opening ATK +')+n(r.atk)+'%'+
     (r.state.o.mode===0?t('（已套用）',' (applied)'):t('（僅供核對）',' (reference)'))
   const foes=r.encounters,npc=r.state.o.mode===1
   return '<div class="sqScore"><b>'+(npc?npcCaption(r.state.o.scenario):modeName(r.state.o.mode))+' · '+t('本隊','Selected squad')+'</b>'+table(r)+
     (records.length>1?'<details id="sqAllResults"><summary>'+t('全場可比部曲合計','All comparable squads')+' · '+records.length+'</summary>'+table(r.report)+
       (r.state.o.defenders?'<small>'+t('各隊按預估占比分配守軍兵量上限。','The defender cap is shared in proportion to predictions.')+'</small>':'')+'</details>':'')+
     (r.remaining?'<small class="sqCaution">'+t('此場仍有守軍存活，戰前試算可能大幅高估。','Defenders survived. Forecasts may overestimate kills substantially.')+'</small>':'')+
     '<small>'+method+' '+atk+'</small><small>'+(npc?
       t('戰前統一試算 30 秒，同時長則採原戰報回合數。兩者都對照整場擊殺。','The 30s preset and observed duration are both compared with final kills.'):
       t('本模式保留既有試算，未納入 V26 驗證。','Legacy estimate. This mode was excluded from V26 validation.'))+
       t(' 下方設定只更新即時試算。',' Edits below affect only the live model.')+'</small>'+
     (r.span!==r.state.o.seconds?'<small>'+t('試算時長已限制為 ','Duration limited to ')+r.state.o.seconds+t(' 秒。','s.')+'</small>':'')+
     (foes.length?'<details id="sqTargets"><summary>'+t('各敵隊交手明細','Opponent breakdown')+' · '+foes.length+'</summary>'+
       gridTable([t('敵隊','Opponent'),t('加防','DEF'),t('普攻','Hits'),t('施放','Casts'),t('我方均兵','Mean troops'),...(r.method==='targets'?[t('估計擊殺','Est. kills')]:[])],
        foes.map((d,i)=>[(i+1)+' · '+(d.foe?unitName(d.foe.unit)+' T'+d.foe.tier:'—'),d.def<0?'—':n(d.def)+'%',n(d.hits),n(d.casts),d.rounds?n(d.strength):'—',
         ...(r.method==='targets'?[n(d.raw*calibration.replay[0],0)]:[])]))+
       '<small>'+t('— 代表缺少資料。玩家對戰缺敵防時預設 100%，缺回合兵量時用我方首尾平均。','Missing values show —. PvP falls back to 100% enemy DEF and mean start/end strength.')+'</small></details>':'')+'</div>'
 }
 function optionalPercent(k,title,hint){
   const v=state.o[k]
   return label(title,'<input type="number" inputmode="decimal" data-key="'+k+'" min="0" max="1000" step="0.1" value="'+(v<0?'':v)+'" placeholder="'+esc(hint)+'">')
 }
 function npcCaption(i){
   return t(['NPC・單隊','NPC・多隊','資源地・單隊','資源地・協攻'][i],
     ['NPC · solo','NPC · group','Land · solo','Land · group'][i])
 }
 function npcPanel(m){
   const o=state.o
   if(o.mode!==1)return ''
   const group=!!(o.scenario%2)
   const list=[[0,t('手動填兵量','Manual count')],...landCounts.map(([lv,num])=>[lv,t(lv+' 級地','Lv. '+lv)+' · '+n(num)])]
   const level=o.scenario>=2?landCounts.find(([,num])=>num===o.defenders)?.[0]||0:0
   const quick=label(t('資源地兵量範例','Land preset'),select('landPreset',t('資源地兵量範例','Land preset'),level,list))
   let note=o.scenario>=2?t('依戰報開戰兵量帶入，可按偵查結果修改。','Edit the starting count to match scouting.'):t('守軍會補兵時請留空。','Leave the cap blank if reinforcements arrive.')
   if(group&&o.unit===0&&o.scenario===3)note+=t(' 協攻盾隊按前排承傷校正。',' Shield squads use the frontline adjustment.')
   let duo=''
   if(group&&m){
     const overlap=pinned?.state.team.some(h=>m.members.some(j=>j.id===h.id))
     if(!pinned||overlap)duo='<small>'+(!pinned?
       t('用「設為比較基準」固定第一隊，再換第二隊，就能試算兩隊分攤。','Pin a baseline, then switch to a second squad to split kills.'):
       t('兩隊有相同武將。換上不同的武將後即可合計。','Choose distinct generals for the two squads.'))+'</small>'
     else{
       const {team,o:other}=pinned.state
       const opts={...other,mode:1,scenario:o.scenario,seconds:o.seconds,defenders:o.defenders,
         uptime:other.mode===1?other.uptime:contact[1],totalAtk:other.mode===1?other.totalAtk:-1,
         enemyDef:o.enemyDef,enemyUnit:o.enemyUnit,enemyTier:o.enemyTier,enemyType:o.enemyType,panels:o.panels,
         targets:o.targets,def2:o.def2,def3:o.def3,def4:o.def4,def5:o.def5}
       const raw=[forecastRaw(measure({team,o:opts}),opts),forecastRaw(m,o)].map(x=>x*calibration.forecast[1])
       const [first,second]=npcSplit(raw,o.defenders)
       const total=Math.round(first+second)
       duo='<div class="sqJoint">'+readout(t('基準隊','Pinned')+' · '+memberTag(team[0].id),n(Math.round(first)))+
         readout(t('目前隊','Current')+' · '+memberTag(m.members[0].id),n(total-Math.round(first)))+
         readout(t('兩隊預估擊殺','Joint kills'),n(total))+'</div><small>'+
         t('同時出戰，套用目前時長與敵方設定。有填守軍兵量時，兩隊按預估占比分攤上限。','Simultaneous engagement with current duration and enemy panel. The squads split the cap in proportion to estimated kills.')+'</small>'
     }
   }
   return '<div class="sqNpc"><div class="sqNpcSetup">'+quick+'<small>'+note+'</small></div>'+duo+
     '<small class="sqCaution">'+t('清不完守軍時誤差大，請勿用預估擊殺判定能否過關。','Estimates are less reliable against surviving defenders. They do not predict victory.')+'</small></div>'
 }
 function validationPanel(){
   const table=gridTable([t('驗證情境','Scenario'),t('整場','Report'),t('逐隊','Squad'),t('誤差 ≤25%','Within 25%')],
     [[t('戰前 30 秒','30s preset'),'20.18%','30.25%','32 / 44'],
      [t('已知時長','Known duration'),'18.08%','27.74%','28 / 44'],
      [t('戰報回放','Replay'),'9.93%','18.56%','31 / 44']])
   return '<details id="sqValidation"><summary>'+t('V26 回測 · 44 份資源地／NPC 戰報','V26 validation · 44 land / NPC reports')+'</summary>'+
     table+'<small>'+t('33 份資源地、11 份其他 NPC，共 95 隊。按交戰編號合併成 41 組，輪流留一組，用其餘組校正倍率。誤差是擊殺絕對差總和 ÷ 實際擊殺總和。最後一欄按整場計算。','33 land and 11 other NPC reports, 95 squads. Each of 41 connected groups was held out when fitting multipliers. WAPE divides total absolute error by total kills. The last column counts reports.')+'</small>'+
     '<small>'+t('戰前一律假設 30 秒，與整場實際擊殺比。資源地誤差 14.53%，其他 NPC 27.72%。未清完的 14 場誤差高達 99.21%，全部 44 場中有 12 場誤差超過 50%。','The 30s preset is compared with final kills. Land WAPE was 14.53%, other NPC 27.72%. The 14 incomplete clears had 99.21% WAPE. In 12 of 44 reports the error exceeded 50%.')+'</small>'+
     '<small>'+t('同批資料也用於選公式。開戰隊伍、守軍兵量取自戰報，套用無補兵上限。移除上限後，戰前誤差為 30.64%。本次未驗證 PvP 或特殊戰。','The same sample informed model design. Lineups and defender counts came from reports. Without the no-reinforcement cap, 30s WAPE was 30.64%. PvP and special battles were excluded.')+'</small></details>'
 }
 function modeInputs(m){
   const o=state.o
   return '<div class="sqScenario">'+dropdown('mode',t('戰鬥模式','Battle mode'),first(0,3).map(i=>[i,modeName(i)]))+
     field('uptime',t('普攻接戰率 %','Basic uptime %'))+
     (o.mode===0?field('forces',t('全場敵隊數','Enemy squads')):'')+
     (o.mode===1?dropdown('scenario',t('出戰方式','Engagement'),first(0,3).map(i=>[i,npcCaption(i)])):'')+
     (o.mode===1?label(t('守軍總兵量','Defender cap'),'<input type="number" inputmode="numeric" min="1" max="9999999" step="1" data-key="defenders" placeholder="'+t('選填','Optional')+'" value="'+(o.defenders||'')+'">'):'')+
     '<div class="sqEstimate" aria-live="polite"><small>'+t('單隊預估擊殺','Est. squad kills')+'</small><b>'+(m?'≈ '+n(forecastKills(m,o),0):'—')+'</b></div></div>'+
     npcPanel(m)+
     '<div class="sqTroopNote sqUptime">'+t('普攻有效接戰約 ','Effective basic time ')+n(o.seconds*o.uptime/100,1)+' / '+o.seconds+t(' 秒，技能另按施放節奏計算。','s. Skills follow their own rotation.')+
     (o.mode===1?'':t('沿用既有試算，未納入 V26 驗證。','Legacy estimate, outside V26 validation.'))+
     (o.totalAtk>=0?t('固定開戰攻擊 +','Fixed opening ATK +')+n(o.totalAtk)+'% '+button('autoatk',t('改用武將加成','Use roster ATK')):'')+
     (o.uptime!==contact[o.mode]?button('contact',t('恢復建議值','Reset uptime')):'')+'</div>'
 }
 function defenseInputs(o){
   if(o.targets<2)return ''
   return '<div class="sqExtraDef"><div class="sqCapacity">'+first(2,o.targets).map(i=>
     optionalPercent('def'+i,t('第 '+i+' 隊加防 %','DEF #'+i+' %'),t('同主目標 ','Inherit ')+o.enemyDef+'%')).join('')+
     '</div><div class="sqTroopNote">'+t('依序套用群攻命中的副目標，兵種面板沿用主目標。','Applies in splash order. All targets share the primary troop panel.')+'</div></div>'
 }
 function forgetImported(){
   const o=state.o
   if(o.recordCounts){
     for(const k of Object.keys(o.recordCounts))o[k]=config[k][0]
     delete o.recordCounts
     o.byCount=0
   }
   if(pinned?.state.o.recordCounts)pinned=null
   clearRecords()
 }
 function observedPanel(m){
   const r=records[recordIndex]
   if(!r)return ''
   const match=!!m&&r.rows.every((row,i)=>m.members[i].id===row.id)
   const rate=r.kills/r.span,lead=r.rows[0],share=100*lead.skill/r.kills
   const title=t('戰報對照','Battle record')
   const compare=match&&m.dps?100*m.combat.rows[0].skillDps/m.dps:null
   const show=records.length>1?select('record',t('部曲','Squad'),recordIndex,records.map((a,i)=>[i,(i+1)+' · '+a.rows.map(row=>name(byId.get(row.id))).join(' / ')])):''
   return '<div id="sqActual" class="sqPanel sqAudit"><div class="sqTopLine"><b>'+title+' · '+r.span+t(' 回合',' rounds')+'</b><div class="sqActions">'+
     button('loadrecord',t('還原戰報陣容','Restore lineup'))+button('forget',t('移除戰報','Remove record'))+'</div></div>'+show+
      scorePanel(r)+
      (r.state.o.startCount?line(t('戰報兵量 · 開戰 → 結束','Reported troops · Start → End'),n(r.state.o.startCount)+' → '+((r.end??r.state.o.endCount)<0?'—':n(r.end??r.state.o.endCount))):'')+
     '<div class="sqTriplet">'+readout(t('戰報每回合擊殺','Kills / round'),n(rate,1))+readout(t('主將技能擊殺占比','Lead skill kill share'),n(share)+'%')+
     readout(t('目前主將技能試算占比','Modeled lead skill share'),compare==null?'—':n(compare)+'%')+'</div>'+
     '<details id="sqHistory"><summary>'+t('三將擊殺與施放次數','Kills and casts by general')+' · '+n(r.kills)+t(' 擊殺',' kills')+'</summary>'+
     gridTable([t('武將','General'),t('技能擊殺','Skill kills'),t('普攻擊殺','Basic kills'),t('普攻','Hits'),t('施放','Casts')],r.rows.map(row=>[memberTag(row.id),n(row.skill),n(row.normal),n(row.hits),n(row.casts)]))+
     '<p>'+t('實測取戰報的技能與普攻擊殺，含交戰中的空檔和尾刀。擊殺不等於原始傷害。戰報未列出每一擊是否暴擊。','Reported kills include downtime and finishing blows. Kills differ from raw damage. Per-hit crit flags are unavailable.')+'</p></details>'+
     '<small>'+t('只讀取本機資料。試算另依戰鬥設定，敵方智力、加點與特殊兵種請自行核對。','Processed locally. Check enemy INT, stat allocation and troop specialty in the model.')+'</small></div>'
 }
 const readout=(key,value)=>'<div><small>'+key+'</small><b>'+value+'</b></div>'
 const gridTable=(labels,rows)=>'<table class="sqData"><thead><tr>'+labels.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
 function comparePang(m,rec){
   const {pang:p,rows,events}=m.combat
   if(!p)return ''
   const o=state.o,h=m.members[p.slot],who=memberTag(rows[0].id)
   const title=memberTag(1032)+' · '+esc(lang(detail[1032][1].name))+' '+h.star+'★'
   const head='<section id="sqPang" class="sqPanel sqAudit"><div class="sqTopLine"><b><img alt="" src="/heroes/skill/10322.png">'+title+'</b>'+
     (p.level?select('h'+p.slot+'.1',title,p.level,first(1,10).map(v=>[v,'Lv. '+v]),'class="sqQuick"').replace('data-key=','data-fast='):'')+'</div>'
   if(!p.level)return head+'<p>'+t('龐統 15 級解鎖二技。','Unlocks at Pang Tong level 15.')+'</p></section>'
   const npc=(o.wild?field('pangNpc',t('試算未確認的對野怪增傷','Test unverified NPC bonus')):'')+
     (o.wild?'<small>'+t('技能表另有 npcTarAdd = 1，暫以智力最高者技能增傷 +100% 試算。適用目標與疊加規則待驗證，這項加成與暴擊分開計算。','Skill data also contains npcTarAdd = 1. Test as +100% skill damage to the top INT officer, separate from crits. Target and stacking rules are unknown.')+'</small>':'')
   if(!p.eligible)return head+'<p>'+t('主將','Leader · ')+who+t('智力 ',' INT ')+n(p.leadInt)+t('，低於',' < ')+memberTag(rows[p.top].id)+' '+n(p.topInt)+t('。暴擊未生效，試著把智力最高的武將拖到主將。',' · Crit inactive. Drag the highest INT general into the lead slot.')+'</p>'+npc+'</section>'
   if(!rows[0].casts)return head+'<p>'+t('尚無可計算的主將主動技。','No modeled lead active during this window.')+'</p></section>'
   const at=level=>{
     const team=m.members.map(v=>v.id===1032?{...v,skills:[v.skills[0],level,v.skills[2]]}:v)
     const c=level===p.level?m.combat:simEngine.run(team,m.params,detail)
     return {rate:c.pang.rate,skill:c.rows[0].skillDps,dps:c.dps}
   }
   const lo=at(1),hi=at(10)
   const change=(x,y)=>x>0?plus((y/x-1)*100):'—'
   const diff=(title,a,b,unit='')=>[title,n(a)+unit,n(b)+unit,unit?t('+'+n(b-a)+' 個百分點','+'+n(b-a)+' pp'):change(a,b)]
   const pair=[diff(t('暴擊率','Crit rate'),lo.rate,hi.rate,'%'),diff(t('主將技能 DPS','Lead skill DPS'),lo.skill,hi.skill),diff(t('全隊 DPS','Team DPS'),lo.dps,hi.dps)]
   let anchor='',observed=''
   // Scale only the measured lead's active damage when isolating 2157.
   // Only Zhuge's active and its repeat share this same multiplier.
   if(rec&&rows[0].id===1003&&rec.rows.every((r,i)=>r.id===rows[i].id)&&rec.rows[0].skill>0){
     const ref=rec.state.team[p.slot],p0=ref.skills[1]
     if(ref.star===h.star && ref.lv>=15){
       const atRef=at(p0).skill
       const adjusted=v=>(rec.kills-rec.rows[0].skill+rec.rows[0].skill*v/atRef)/rec.span
       if(atRef>0){
         observed='<span>'+t('依戰報推估每回合擊殺 ','Estimated kills / round from record ')+change(adjusted(lo.skill),adjusted(hi.skill))+'</span>'
         pair.push(diff(t('戰報推估擊殺／回合','Est. kills / round'),adjusted(lo.skill),adjusted(hi.skill)))
         anchor='<p>'+t('戰報推估固定該場出手次數及其餘擊殺，只依 '+p0+' 級與各等級的主將期望倍率換算。沒有重算戰損、溢傷或戰鬥長度。','The record estimate rescales only lead skill kills from Lv. '+p0+'. Casts and other kills stay fixed. Losses, overkill and duration are not recalculated.')+'</p>'
       }
     }
   }
   const firstCast=events.find(e=>e.i===0&&e.type==='cast')
   const src=o.critBonus?t('手動','Manual'):o.attributeScale?t('屬性試算','Stat estimate'):t('技能表','Skill data')
   const tie=m.members.filter(h=>h.stats.int===p.leadInt).length>1
   return head+
     '<div class="sqTriplet">'+readout(who+t('主動技暴擊率',' · Active crit'),n(p.rate)+'%')+
       readout(t('暴擊額外傷害 · ','Crit bonus · ')+src,plus(p.bonus))+
       readout(t('已計入主將的暴擊貢獻','Crit DPS included in lead'),'+'+n(p.dps,1)+' DPS')+'</div>'+
     '<div class="sqTopLine sqGain"><span>'+t('二技 1 → 10 級','Lv. 1 → 10')+'　'+t('主將技能 ','Lead skills ')+change(lo.skill,hi.skill)+' · '+t('全隊 ','Team ')+change(lo.dps,hi.dps)+'</span>'+observed+'</div>'+
     '<small>'+t('主將智力最高才觸發。升級提高機率，智力對暴傷的換算還沒驗證。','Lead must have the highest INT. Level raises crit chance. INT scaling remains unverified.')+
     (tie?t(' 智力同分暫按主將優先。',' Lead wins INT ties in this estimate.'):'')+
     (o.wild&&o.pangNpc?t(' 已套用對野怪增傷假設。',' NPC test enabled.'):'')+'</small>'+npc+
     '<details id="sqCritMath"><summary>'+t('比較 1 級與 10 級 · 核對單次暴擊','Lv. 1 vs 10 · Check a crit')+'</summary>'+
       gridTable([t('指標','Metric'),'Lv. 1','Lv. 10',t('差異','Change')],pair)+anchor+
       '<p>'+t('技能表基礎機率每級 8%，一星起加 20 個百分點。只對主將主動技的直接傷害試算，普攻與其他武將不套用。','Base chance rises 8 pp per level, plus 20 pp from 1★. Applies to the lead’s direct active hits only.')+'</p>'+
       (firstCast?line(t('首發係數 · 未暴擊／暴擊／期望','Opening coeff. · normal / crit / mean'),[firstCast.plain,firstCast.critical,firstCast.mean].map(v=>n(v)).join(' / ')):'')+
       line(t('期望倍率','Expected factor'),'1 + '+n(p.rate)+'% × '+n(p.bonus)+'% = '+n(1+p.rate*p.bonus/10000,4))+
       '<div class="sqInputs">'+field('critBonus',t('實測額外暴傷 %（0 自動）','Observed crit bonus % (0 = auto)'))+'</div>'+
       '<small>'+t('可填（同條件暴擊傷害 ÷ 未暴擊傷害 − 1）× 100。請用相同敵人、兵力及增益下的同一招，勿直接用戰報總殺敵。','Use (crit hit ÷ normal hit − 1) × 100. Match skill, target, troop count and buffs. Do not use total kills.')+'</small>'+ 
       '<p><a href="https://str.uj.com.tw/guide.php?class=194&amp;id=984" target="_blank" rel="noopener">'+t('台服龐統技能說明 ↗','TW skill reference ↗')+'</a></p></details></section>'
 }
 let cursorSec=Infinity
 function flowPanel(m){
   const c=m.combat, a=c.trace, len=a.length, start=m.counts.start
   const peak=Math.max(1,...a.map(z=>z.normal+z.skill))
   const ceiling=Math.max(start,c.left)
   const points=['0,'+(100-96*start/ceiling),...a.map(z=>nCoord(z.t*1000/len)+','+nCoord(100-96*z.left/ceiling))].join(' ')
   function nCoord(x){return Math.round(x*100)/100}
   const bars=a.map((z,i)=>{
     const x=nCoord((i+.12)*1000/len),w=nCoord(760/len),b=nCoord(92*z.normal/peak),s=nCoord(92*z.skill/peak)
     return '<rect x="'+x+'" y="'+(210-b)+'" width="'+w+'" height="'+b+'" fill="#72b7e5"/>'+
       '<rect x="'+x+'" y="'+(210-b-s)+'" width="'+w+'" height="'+s+'" fill="#f4c479"/>'
   }).join('')
   return '<section class="sqPanel sqFlow"><div class="sqTopLine"><h3>'+t('戰鬥推演','Battle timeline')+'</h3>'+
     '<span class="sqLegend"><span>'+t('剩餘兵力','Troops')+'</span><span>'+t('技能','Skills')+'</span><span>'+t('普攻','Basic')+'</span></span></div>'+
     '<div class="sqFlowStats">'+readout(t('開戰 → 結束','Opening → End'),n(start)+' → '+n(c.left,0))+
     readout(t('預估總傷害','Estimated damage'),n(m.dps*len,1))+
     (state.o.byCount?readout(t('兵量模式','Troop path'),t('指定首尾','Interpolated')):
       readout(t('有效治療','Healing'),n(c.restored,0))+readout(t('護盾吸收','Shielded'),n(c.absorbed,0)))+
     '</div>'+
     (c.left<=0?'<div class="sqAlert">'+t('第 '+c.alive+' 秒兵力歸零。平均 DPS 包含其後的空檔。','No troops after '+c.alive+'s. Mean DPS includes downtime.')+'</div>':'')+
     '<div class="sqChart"><div class="sqAxis"><span>'+n(ceiling,0)+'</span><span>0</span><span>'+n(peak,1)+'</span><span>0</span></div>'+
     '<div class="sqTrack"><svg viewBox="0 0 1000 210" preserveAspectRatio="none" aria-hidden="true">'+
       '<defs><linearGradient id="sqWash" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#77ddbe" stop-opacity=".26"/><stop offset="1" stop-color="#77ddbe" stop-opacity=".025"/></linearGradient></defs>'+
       '<path d="M0 100 H1000 M0 210 H1000 M250 0 V210 M500 0 V210 M750 0 V210" stroke="#355654" vector-effect="non-scaling-stroke"/>'+
       '<polygon points="0,100 '+points+' 1000,100" fill="url(#sqWash)"/>'+
       '<polyline points="'+points+'" fill="none" stroke="#8fe1c7" stroke-width="2.2" vector-effect="non-scaling-stroke"/>'+bars+
     '</svg><i></i><input id="sqScrub" type="range" min="1" max="'+len+'" step="1" aria-label="'+t('檢視每秒戰況','Inspect second')+'">'+
     '<div class="sqTicks">'+[0,.25,.5,.75,1].map(q=>'<span>'+n(len*q)+'s</span>').join('')+'</div></div></div>'+
     '<output id="sqRead" for="sqScrub"></output>'+
     '<details id="sqPath"><summary>'+t('逐秒數據與換算','Second-by-second values and scaling')+'</summary>'+
     '<p>'+t('上圖看剩餘兵力，下圖看當秒輸出。拖曳、移動滑鼠或按左右鍵查看每秒變化。','Inspect remaining troops above and damage per second below. Drag, hover or use the arrow keys.')+'</p>'+
     line(t('開戰倍率 · 普攻／技能','Opening factors · Basic / Skills'),['basic','skill'].map(key=>'×'+n(simEngine.response(start,m.params.enemyDef,key),3)).join(' / '))+
     line(t('兵種面板與專精 · 輸出／承傷','Stats and specialty · Out / In'),'×'+n(m.params.duel.outgoing,3)+' / '+(state.o.byCount?'—':'×'+n(m.params.duel.incoming,3)))+
     (state.o.byCount?'':line(t('防禦與減傷抵銷（兵）','Prevented losses before shields'),n(c.prevented,0)))+
     '<div class="sqScroll">'+gridTable([t('秒','Sec'),t('兵量','Troops'),t('普攻','Basic'),t('技能','Skill'),t('治療','Heal'),t('吸收','Block'),t('剩餘護盾','Shield'),t('當秒加防','DEF %')],a.map(z=>[z.t,n(z.left,0),n(z.normal,1),n(z.skill,1),state.o.byCount?'—':n(z.heals,1),state.o.byCount?'—':n(z.block,1),state.o.byCount?'—':n(z.shield,1),state.o.byCount?'—':plus(z.def)]))+'</div></details></section>'
 }
 function bindFlow(c){
   const scrub=root.querySelector('#sqScrub'),track=scrub.parentNode,read=root.querySelector('#sqRead')
   const last=c.trace.length
   const update=s=>{
     const z=c.trace[Math.max(1,Math.min(last,s))-1]
     cursorSec=s>=last?Infinity:s
     scrub.value=z.t
     track.style.setProperty('--cursor',100*z.t/last+'%')
     read.innerHTML='<b>'+z.t+'s</b> <span>'+t('兵力 ','Troops ')+n(z.left,0)+'</span><span>DPS '+n(z.normal+z.skill,1)+'</span><span>'+t('技能 ','Skill ')+n(z.skill,1)+'</span><span>'+t('普攻 ','Basic ')+n(z.normal,1)+'</span>'+
       (state.o.byCount?'':'<span>'+t('治療 +','Heal +')+n(z.heals,1)+'</span><span>'+t('吸收 ','Block ')+n(z.block,1)+'</span>')
     scrub.setAttribute('aria-valuetext',read.textContent)
   }
   scrub.oninput=()=>update(+scrub.value)
   scrub.onpointermove=e=>{
     if(e.pointerType==='mouse'&&!e.buttons){
       const b=scrub.getBoundingClientRect()
       update(Math.max(1,Math.ceil(last*(e.clientX-b.left)/b.width)))
     }
   }
   update(cursorSec)
 }
 function timeline(c){
   const ev=c.events
   return '<details id="sqEvents"><summary>'+t('逐次試算 · 主動技能與追加傷害','Cast timeline · Actives and follow-ups')+'</summary>'+
     '<p>'+t('按施放時間列出期望係數，已計入追加機率與暴擊。普攻及獨立被動傷害另計。','Expected coefficients include crits and follow-up chances. Basic hits and independent passives are separate.')+'</p><div class="sqScroll">'+
     gridTable([t('秒','Time'),t('武將','General'),t('事件','Action'),t('期望係數','Mean coeff.')],ev.map(e=>[n(e.t)+'s',memberTag(c.rows[e.i].id),e.type==='chain'?t('鐵索二段','Chain'):e.type==='recast'?t('八卦陣 ','Recast ')+n(e.weight*100)+'%':t('主動技','Active'),n(e.mean*e.weight)]))+'</div></details>'
 }
 // Distinguish the full proc envelope from the middle 80% of sampled fights.
 let worker=null, runningKey='', lastKey='', lastBand
 const rangeText=(lo,hi)=>n(lo,1)===n(hi,1)?n(lo,1):n(lo,1)+' – '+n(hi,1)
 function envelope(m){
   const run=x=>simEngine.run(m.members,m.params,detail,()=>x).dps
   const a=run(0),d=run(1),low=Math.min(a,d,m.dps),high=Math.max(a,d,m.dps)
   return {low,high,variable:high-low>1e-7}
 }
 function bandPanel(m){
   const b=m.bounds=envelope(m)
   return '<section class="sqBand" aria-live="polite">'+
     '<div><small id="sqBandTitle">'+(b.variable?t('技能觸發範圍','Proc range'):t('已建模觸發無浮動','No modeled variation'))+'</small>'+
     '<strong id="sqBandValue">'+rangeText(b.low,b.high)+'</strong> <small>DPS</small></div>'+
     '<div class="sqPlot" aria-hidden="true"><span></span><i></i></div>'+
     '<div><small>'+t('總傷害區間','Total damage range')+'</small><b id="sqDamageBand">'+rangeText(b.low*m.params.seconds,b.high*m.params.seconds)+'</b></div>'+
     '<details id="sqSpread"><summary>'+t('區間怎麼看','How to read this')+'</summary>'+
     '<p id="sqTotalBand"></p><p>'+t('固定兵量路徑，調整回歸參數後的 DPS 範圍為 ','Sensitivity to fitted exponents on this troop path · mean DPS ')+rangeText(m.combat.low,m.combat.high)+t('。這是逐秒套用重抽樣參數上下界的敏感度試算，無法代表單場勝率或隨機傷害。',' using resampled exponent bounds. Separate from proc variation.')+'</p><p>'+t('常見區間取 512 場全隊試算的第 10 至 90 百分位。每次主將主動技分開判定暴擊，諸葛亮再施放會另判暴擊，孫權同次易傷共用判定。金線標示期望值。','The middle band uses the 10th and 90th percentiles of 512 squad fights. Each lead cast, including a recast, rolls its own crit. Sun Quan’s debuff shares one roll per cast. Gold marks the expected value.')+'</p>'+
     '<p>'+t('觸發情境 ','Proc scenarios ')+rangeText(b.low,b.high)+' DPS · '+t('兩端情境分別讓可選的機率效果全部落空或全觸發，必定生效的技能保留。可能只有單一數值。未假設每擊隨機浮動。區間只反映已建模的觸發機率。','Extremes show no optional procs vs all optional procs. Guaranteed effects always apply. A single result is possible. Only modeled procs vary. No arbitrary per-hit randomness is added.')+'</p></details></section>'
 }
 function refreshBand(m){
   const b=m?.bounds
   const key=b?.variable?JSON.stringify([m.members,m.params]):''
   if(worker && runningKey!==key){worker.terminate();worker=null;runningKey=''}
   if(!b)return
   const plot=root.querySelector('.sqPlot')
   if(!key){
     plot.style.visibility='hidden'
     root.querySelector('#sqTotalBand').textContent=t('模擬總傷害 ','Modeled total damage ')+n(m.dps*m.params.seconds,1)
     return
   }
   const pos=x=>Math.min(100,Math.max(0,100*(x-b.low)/(b.high-b.low)))+'%'
   plot.style.setProperty('--mean',pos(m.dps))
   const show=x=>{
     const low=x.low,high=x.high
     root.querySelector('#sqBandValue').textContent=rangeText(low,high)
     root.querySelector('#sqBandTitle').textContent=t('常見 DPS · P10–P90','Typical DPS · P10–P90')
     const seconds=m.params.seconds
     root.querySelector('#sqDamageBand').textContent=rangeText(low*seconds,high*seconds)
     root.querySelector('#sqTotalBand').textContent=t('512 場抽樣平均 ','512-fight sample mean ')+n(x.mean,1)+' DPS'
     plot.style.setProperty('--lo',pos(low));plot.style.setProperty('--hi',pos(high))
   }
   if(key===lastKey){show(lastBand);return}
   if(worker)return
   const fail=()=>{
     if(runningKey!==key)return
     worker?.terminate();worker=null;runningKey=''
     const el=root.querySelector('#sqBandTitle')
     if(el)el.textContent=t('抽樣暫不可用 · 情境值','Sampling unavailable · extremes')
   }
   try{
     runningKey=key
     worker=new Worker('/sim-engine.js?v=26')
     worker.onmessage=({data})=>{
       if(key!==runningKey)return
       worker.terminate();worker=null;runningKey=''
       lastKey=key;lastBand=data;show(data)
     }
     worker.onerror=fail
     worker.postMessage({team:m.members,opts:m.params,details:Object.fromEntries(m.members.map(h=>[h.id,detail[h.id]]))})
   }catch{fail()}
 }
 function metrics(m){
   const o=state.o
   function tile(k,title,suffix,caption){
     const diff=pinned?m[k]-pinned[k]:0
     return '<div><small>'+title+'</small><strong>'+n(m[k],k==='dps'||k==='coef'?1:2)+suffix+'</strong>'+
       (pinned?'<span class="sqDelta '+(diff<-.004?'neg':'')+'">'+(diff>.004?'+':'')+n(diff)+(suffix?t(' 個百分點',' pp'):'')+'</span>':'')+
       '<small>'+caption+'</small></div>'
   }
   return '<div class="sqMetrics" aria-live="polite">'+
     tile('dps',t('平均 DPS · 戰報推估','Mean DPS · PvP fit'),'',t('技能 ','Skills ')+n(m.combat.skillDps,1)+t(' · 普攻 ',' · Basic ')+n(m.combat.basicDps,1))+
     tile('coef',t('技能傷害係數','Skill coefficient'),'',o.seconds+t(' 秒累計','s total'))+
     tile('def',t('常駐防禦加成','Steady DEF'),'%','+'+n(m.conditional)+t('% 條件加成','% conditional'))+
     tile('combined',t('含條件防禦','Triggered DEF'),'%',t('各項同時觸發時','If all effects trigger'))+'</div>'
 }
 const line=(a,b)=>'<div class="sqLine"><span>'+a+'</span><b>'+b+'</b></div>'
 function dashboard(m){
   const {members,combat:c,base:b,s}=m,o=state.o,fx=c.effects
   const effect=e=>line(memberTag(e.id)+' · '+esc(t(e.zh,e.en)),n(e.value)+e.unit)
   let prop=info()?.effect||''
   if(kind(o)===13)prop=t('受到的遠程傷害降低 30%，獨立於防禦。','30% less ranged damage, separate from DEF.')
   if(kind(o)===6)prop=t('原地作戰每秒增傷 0.3%，上限 10 層。可在戰鬥設定另填距離增傷（最多 3%）。','Gain 0.3% damage per second while stationary, up to 10 stacks. Set up to 3% extra for range in combat settings.')
   if(kind(o)===14)prop=t('特殊地形增傷 8%，可在戰鬥設定啟用。','Enable special terrain in combat settings for 8% extra damage.')
   if(kind(o)===15)prop=t('附近每支友方象騎各增加 0.4% 傷害與減傷，最多 10 層。','Each nearby friendly elephant unit grants 0.4% damage and mitigation, up to 10 stacks.')
   if(kind(o)===18)prop=t('從背後普攻暴擊傷害加成 75%，可在戰鬥設定啟用。','Rear basic attacks gain 75% crit damage. Enable in combat settings.')
   if(kind(o)===8)prop=t('每 9 秒一次範圍傷害，總係數 210，由最多五隊分攤。','An extra 210 coefficient every 9 seconds, split among up to five squads.')
   return '<div class="sqBreak">'+
     '<div><h3>'+t('傷害分布','Damage breakdown')+'</h3>'+
     c.rows.map((r,i)=>'<div class="sqBar">'+line(memberTag(r.id),n(r.dps,1)+' DPS')+'<div><i style="width:'+(100*r.dps/(m.dps||1))+'%"></i></div><small>'+
     t('技能係數 ','Skill coeff. ')+n(r.coefficient,1)+' · '+t('普攻 ','Basic ')+n(r.basicDps,1)+' DPS</small></div>').join('')+
     (m.extra?line(t('虎豹騎','Cavalry hit'),n(m.extra,1)+' DPS'):'')+
     line(t('每秒技能係數','Skill coeff. / s'),n(m.coef/o.seconds))+
     line(t('部曲攻擊加成','Squad ATK'),plus(m.atk))+
     line(t('攻城加成','Siege bonus'),plus(s.siegePct))+
     line(t('推估上限 ／ 出戰兵量','Est. cap / troops deployed'),n(s.troops)+' / '+n(m.counts.start))+
     '</div><div><h3>'+t('防禦加成明細','Defense breakdown')+'</h3>'+
     line(t('統率合計','Combined CMD bonus'),plus(s.defPct-s.campPct))+
     line(t('同陣營攻防','Faction ATK & DEF')+(s.camp?' · '+campName(s.camp)+' × '+s.count:''),plus(s.campPct))+
     (o.extraDef?line(t('額外防禦','Extra DEF'),plus(o.extraDef)):'')+
     fx.filter(e=>e.kind==='def'&&!e.conditional).map(effect).join('')+
     line(t('常駐小計','Steady subtotal'),plus(m.def))+
     '<h4>'+t('條件觸發','Conditional bonuses')+'</h4>'+
     fx.filter(e=>e.kind==='def'&&e.conditional).map(effect).join('')+
     line(t('條件加成小計','Conditional subtotal'),plus(m.conditional))+
     '<small>'+t('按百分點相加。觸發時間可能錯開，防禦加成不能直接換算為減傷率。','Summed as percentage points. Buff windows can differ. DEF is separate from damage reduction.')+'</small></div>'+
     '</div><div class="sqBreak"><div><h3>'+t('兵種與特性','Troop stats')+'</h3>'+
     line(t('基礎攻擊 ／ 防禦','Base ATK / DEF'),n(b[0])+' / '+n(b[1]))+
     line(t('生命 ／ 移速 ／ 射程','HP / Speed / Range'),n(b[2])+' / '+n(b[3])+' / '+n(b[4]+c.effects.filter(a=>a.id===1047&&a.unit===''&&[4,5].includes(a.slot)).reduce((sum,a)=>sum+a.value,0)))+
     (prop?'<p>'+esc(prop)+'</p>':'')+
     (m.bonus?line(t('兵種平均增傷','Average damage bonus'),plus(m.bonus)):'')+
     (m.reduce?line(t('額外減傷','Damage reduction'),plus(m.reduce)):'')+
     '</div><div><h3>'+t('其他效果','Other effects')+'</h3>'+
     (fx.filter(e=>e.kind!=='def').map(effect).join('')||'<p>'+t('此隊的其他效果請見下方技能說明。','See the skill descriptions below for additional effects.')+'</p>')+
     members.map(h=>line(memberTag(h.id)+' · '+t('攻擊 ／ 防禦','ATK / DEF'),plus(h.stats.atkPct)+' / '+plus(h.stats.defPct))).join('')+
     '</div></div>'
 }
 function skillDetail(r,i){
   const h=byId.get(r.id),m=state.team[i]
   if(r.unavailable)return ''
   return '<details id="sqSkills'+i+'"><summary>'+memberTag(r.id)+' · '+t('技能與係數','Skills and coefficients')+'</summary>'+
    detail[h.id].filter(a=>a.slot!=='w').map(a=>{
      const row=r.skills[+a.slot-1],unlocked=row?row.level>0:m.book>=(a.id===24701?3:5)
      if(!a.text||!a.params)return ''
      let j=0
      const description=esc(lang(a.text)).replaceAll('%s',()=>{
        const p=a.params[j],val=row?row.base[j]:p?.[1][0]
        const unit=p?.[0]?'%':'',v=row?.values[j];j++
        if(!Number.isFinite(val))return '—'
        return '<b>'+n(val,4)+unit+(v!==undefined&&v!==val?' → '+n(v,4)+unit:'')+'</b>'
      })
      return '<div class="sqDesc"><img alt="" src="/heroes/skill/'+a.icon+'.png"><div><b>'+esc(lang(a.name))+'</b> · '+
       (unlocked?(a.slot==='4'?m.book+'★':row&&+a.slot<4?'Lv. '+row.level:t('兵書加成','Book bonus')):t('未解鎖','Locked'))+
       (unlocked?'<p>'+description+'</p><small>'+(row?.included?t('部分或全部參數已用於試算及效果明細。','Some or all parameters appear in the model or effect list.'):t('僅列說明，未計入合計。','Reference only. Excluded from totals.'))+'</small>':'')+
       '</div></div>'
    }).join('')+'</details>'
 }
 function method(){
   const paragraphs=t([
    '匯入戰報會在這個分頁解讀 warmailn 的單場紀錄或 JSON，不上傳檔案。自動帶入三將、星級、技能、可辨識的兵種和開戰／結束兵量。請核對加點與特殊兵種。複製編隊連結不包含戰報。',
    'V26 僅用資源地和 NPC 戰報驗證擊殺估計。戰前固定 30 秒，另以原戰報時長與實際出手回放比較。資源地的兵量範例取自樣本，仍需依偵查結果核對。各隊的預估合計不超過無補兵守軍的開戰兵量。',
    'NPC 預估擊殺以未校正總輸出乘 √(10 ÷ 兵種攻擊)、(30 ÷ 秒數)^0.75 和經驗倍率 4.868。秒數校正限 9～120 秒。單隊乘 0.75，資源地協攻盾隊乘 0.55，其餘為 1。資源地另乘我方開戰兵量 ÷ 守軍開戰兵量的 90%，限制在 0.25～1。這些倍率只用於估計擊殺，不會改變 DPS 或技能係數。',
    'NPC 回放依實際普攻與施放數校正輸出，缺少紀錄時依首尾兵量推演。時長指數為 0.5，另乘 (7 ÷ 守軍兵種代碼末兩位)^0.25 和經驗倍率 5.004。代碼混合或無法辨認時免除此項修正。玩家對戰僅沿用舊版模型。',
    '係數以台服技能表、武將星數和兵書星數計算，含模型支援的額外觸發與期望暴擊。主動技預設第 3、6、9 秒由主將、副將一、副將二依序施放，循環至設定秒數。普攻暫以每將每秒 1 次、係數 10 試算，可自行調整。',
    '普攻、單體技能的相對輸出沿用既有兵量與防禦曲線。戰報僅能核對擊殺，無法還原伺服器的原始傷害。',
    'N 為每秒開始時兵量，D 為敵方開戰防禦加成，輸入 100% 代入 1。普攻乘 (N/15000)^0.382 ÷ (1+D)^1.752，技能乘 (N/15000)^0.500 ÷ (1+D)^1.450。群攻、持續傷害與特殊兵種傷害暫套技能模型。超過 24,000 兵、野怪與比武均屬延伸試算。',
    '每秒分開累計普攻與技能係數，各乘兵量與敵防倍率、面板攻擊 ÷ 10、攻擊增益、兵種增傷、對位倍率和自訂倍率。總和除以指定秒數即平均 DPS。逐次技能表列的是換算前的係數，持續傷害分秒計入。',
    '開啟武將共鳴時，初始等級取最高武將等級，之後所有武將共用等級。每位上陣武將每級帶兵 +100，三人每級共 +300。一般部曲滿兵 ＝ 基礎 900 ＋ 各將帶兵總和 ＋ 軍事府每級 450。舊連結或戰報若等級不同，會保留各將等級，選擇共鳴等級後才統一試算。未計天賦、專武或特殊模式調整。比武大會與殘兵請填畫面上的出戰兵量，清空即可自動估算。',
    '面板換算是可關閉的試算。以三階普通騎兵為基準，輸出乘 7.2 ÷ 敵兵面板防禦 × 1.452 ÷ 敵兵生命。敵方攻勢依面板攻擊 ÷ 16.2 和我方對應的防禦、生命倍率換算。沒有固定兵種相剋，另算鐵甲對遠程減傷 30%，白馬義從按射程視為遠程。控場與走位不換算為傷害。',
    '逐秒推演預設來襲 300 兵／秒、技能占 50%，可自行調整。這是假設敵軍持續施壓，套用我方常駐及支援的條件防禦，按相同公式估算減損，再結算減傷、護盾及治療。取消「受到普攻」視為只受技能攻擊。指定首尾則線性內插每秒兵量，沒有還原逐擊戰損。',
    '武將支援包含劉備治療與仁澤、張角週期護盾、于吉符癒、左慈分身、張飛虛弱、龐統鐵索加防等。每秒來襲合併一次。張角兵書暫按護盾週期末觸發，馬超倒戈暫按技能輸出換算。治療、護盾每點係數預設折算 1 兵，未經戰報校準。條件防禦總表僅供核對，不會全程疊滿。',
    '武將屬性按初值與成長值推算。依台服版本，武將 2 星有 20 點、4 星累計 50 點可分配，另有指定星數強化技能。預設集中於主屬性。同陣營兩人攻防各加 2%，三人各加 5%。兵種適性只顯示評級。額外攻防預設為 0。',
    '防禦依技能面板百分比加總。若勾選試套用屬性曲線，會用遊戲參數分段估算，箭頭右側為估值。未完整模擬控制、召喚、傷害分攤、部分追加技、專武、天賦及賽季增益。'
   ],[
    'Import reads a single warmailn record or JSON locally in this tab. It loads generals, stars, skill levels, supported troop types and starting / ending troop counts. Check stat points and specialty manually. Copied squad links exclude the record.',
    'V26 validation covers land and NPC kills only. It compares a fixed 30s preset, matched duration, and replay with actual actions. Land presets are observed starting counts. Check scouting. For non-reinforced defenders, all squads share one opening-strength cap.',
    'NPC estimates multiply total output by √(10 / troop ATK), (30 / seconds)^0.75 and 4.868. Clamp the time factor to 9–120s. Solo attacks use ×0.75. Group land shields use ×0.55. Other squads use ×1. Land also uses starting troops divided by 90% of the garrison, limited to 0.25–1. These empirical factors affect kill estimates only.',
    'NPC replay uses observed actions, or troop endpoints if actions are missing. It uses a 0.5 time exponent, (7 / NPC troop code suffix)^0.25 and a 5.004 multiplier. Mixed or unknown codes use a neutral factor. PvP retains the previous model.',
    'Coefficients use TW skill data, general and book stars, modeled triggers and expected critical hits. By default the lead and deputies cast at 3, 6 and 9 seconds in rotation. Basic attacks assume 10 coefficient per general every second. Timing is editable.',
    'Basic and skill output retain the existing troop and defense curves. Reports measure kills. Raw server damage is unknown.',
    'N is strength at the start of each second and D is the opening enemy DEF bonus (100% = 1). Basic × (N/15000)^0.382 ÷ (1+D)^1.752. Skill × (N/15000)^0.500 ÷ (1+D)^1.450. Area, delayed and special attacks use the skill fit by assumption. PvE, tournament fights and counts above 24,000 are extrapolations.',
    'Multiply basic and skill coefficients separately each second by these factors, troop ATK / 10, ATK bonuses, specialty, matchup and custom scale. Divide total damage by the selected time for mean DPS. Listed coefficients precede scaling. Delayed damage is assigned to the relevant seconds.',
    'Resonance starts at the highest general level and shares it across generals. Each deployed general adds 100 troops per level, or 300 per level for three. Regular capacity = 900 base + all general contributions + 450 per Military Hall level. Reports and links with different levels retain them until you select a shared level. Talents, weapons and special mode rules excluded. Enter the displayed count for tournament or damaged units. Clear to use the estimate.',
    'Optional tier estimate relative to tier-3 cavalry. Outgoing × 7.2 / enemy base DEF × 1.452 / enemy HP. Incoming × enemy ATK / 16.2 and the equivalent factors for our own DEF and HP. No generic counter triangle. Ironclads take 30% less ranged damage, including White Horse attacks. Movement and control are excluded.',
    'The simulation assumes constant enemy pressure of 300 troops/s by default, 50% skills. Incoming damage follows the same DEF fits with steady and selected conditional bonuses, then mitigation, shields and healing apply. Turn off Taking basic hits for skill-only incoming damage. Start / end mode interpolates counts and skips loss modeling.',
    'Modeled support includes Liu Bei healing, Zhang Jiao shields, Yu Ji heals, Zuo Ci clones, Zhang Fei weakness and Pang Tong DEF. One incoming packet per second. Zhang Jiao’s book uses scheduled shield expiry. Ma Chao lifesteal uses modeled skill damage. Healing and shields assume one troop per coefficient by default. Conditional DEF is only partially simulated.',
    'Stats use starting values and growth. TW data assigns 20 points at 2★ and 50 total at 4★, allocated to the main stat by default. Other ranks boost specific effects. Two / three same-faction generals add 2% / 5% ATK and DEF. Aptitude is displayed only. Extra stats default to zero.',
    'Defense adds skill percentages. Optional experimental curves estimate stat scaling, shown after arrows. Control, summons, damage sharing, some follow-ups, weapons, talents and seasonal buffs are not fully modeled.'
   ])
   return '<details id="sqMethod"><summary>'+t('試算公式與限制','Model and limitations')+'</summary>'+
     paragraphs.map(p=>'<p>'+p+'</p>').join('')+
     '<a href="https://str.uj.com.tw/news-content.php?class=10&amp;news=11237" target="_blank" rel="noopener">'+t('兵種特性說明 ↗','Troop roles ↗')+'</a>　'+
     '<a href="https://str.uj.com.tw/guide.php?class=192&amp;id=971" target="_blank" rel="noopener">'+t('台服武將養成指南 ↗','TW general guide ↗')+'</a></details>'
 }

 // The squad and per-general settings live only for this tab.
 const roster={query:'',camp:'',arm:'',page:0}
 const mobile=matchMedia('(max-width:760px)')
 const archive=new Map()
 let previous=null,drag=null,releaseClick=0
 const full=()=>state.team.every(Boolean)
 const slotFor=id=>state.team.findIndex(h=>h?.id===id)
 const roleName=i=>roles(i)+(state.team[i]?' · '+name(byId.get(state.team[i].id)):'')
 const nativeOff=' draggable="false"'
 const tileArt=h=>pic(h).replace('<img','<img'+nativeOff)+swatch(h).replace('<img','<img'+nativeOff)
 function remember(){
   previous={team:structuredClone(state.team),sharedLv:state.sharedLv,slot:activeSlot}
   for(const h of state.team)if(h)archive.set(h.id,structuredClone(h))
 }
 function place(id,dest){
   if(!byId.has(id)||![0,1,2].includes(dest))return
   const source=slotFor(id),team=state.team
   if(source===dest){selectSeat(dest);return}
   remember()
   if(source>=0){
     const held=team[dest];team[dest]=team[source];team[source]=held
   }else{
     const sample=samples.find(s=>s[4]&&s[3].includes(id))
     const lv=state.sharedLv||team[dest]?.lv||defaultLevel
     team[dest]=archive.has(id)?structuredClone(archive.get(id)):inputHero(id,lv,sample?.[4][sample[3].indexOf(id)])
     team[dest].lv=lv
   }
   const next=team.indexOf(null)
   activeSlot=next<0?dest:next
   message=''
   render()
   announce(t('已上陣','Deployed')+' · '+roleName(dest))
 }
 function selectSeat(i){
   activeSlot=i
   for(const seat of root.querySelectorAll('[data-seat]'))seat.setAttribute('aria-pressed',+seat.dataset.seat===i)
   for(const card of root.querySelectorAll('[data-slot]'))card.classList.toggle('showing',+card.dataset.slot===i)
   for(const tab of root.querySelectorAll('.sqTabs button'))tab.setAttribute('aria-pressed',tab.dataset.do==='slot-'+i)
   const hint=root.querySelector('#sqTarget')
   if(hint)hint.textContent=roles(i)
 }
 function announce(s){
   const live=root.querySelector('#sqAnnounce')
   if(live)live.textContent=s
 }
 // Keep the rating beside the drag handle, so a star is a native button
 // with independent focus, touch, and click behavior.
 function starRow(m,i,title){
   const label=t(title+'目前 '+m.star+' 星，點選星數，再點同一顆歸零',
     title+' · '+m.star+' stars. Select a rating, or press the current rating to reset.')
   return '<div class="sqStars" role="group" data-current="'+m.star+'" aria-label="'+esc(label)+'">'+
     first(1,5).map(rank=>{
       const current=rank===m.star
       const action=current?t('再點一次歸零','Press again to reset'):t('點選設定','Set rating')
       return button('star-'+i+'-'+rank,'★','class="sqStar'+(rank<=m.star?' lit':'')+
         '" data-star="'+rank+'" aria-pressed="'+current+'" aria-label="'+esc(title+' · '+rank+'★ · '+action)+'"')
     }).join('')+'</div>'
 }
 function previewStars(el){
   const row=el.parentElement,rank=+el.dataset.star,current=+row.dataset.current
   if(row.dataset.preview===String(rank))return
   for(const star of row.children){
     const k=+star.dataset.star
     star.classList.toggle('lit',k<=rank)
     star.classList.toggle('pending',k<=rank && (rank<current||k>current))
   }
   row.dataset.preview=rank
 }
 function restoreStars(row){
   if(!row?.hasAttribute('data-preview'))return
   for(const star of row.children){
     star.classList.toggle('lit',+star.dataset.star<=+row.dataset.current)
     star.classList.remove('pending')
   }
   delete row.dataset.preview
 }
 root.addEventListener('pointermove',e=>{
   if(drag||e.pointerType==='touch'||e.buttons)return
   const el=e.target.closest('[data-star]')
   if(el)previewStars(el)
 },{passive:true})
 root.addEventListener('pointerout',e=>{
   const row=e.target.closest('.sqStars')
   if(row&&!row.contains(e.relatedTarget))restoreStars(row)
 })
 root.addEventListener('focusin',e=>{
   if(e.target.matches('[data-star]:focus-visible'))previewStars(e.target)
 })
 root.addEventListener('focusout',e=>restoreStars(e.target.closest('.sqStars')))
 function seat(m,i){
   const h=m&&byId.get(m.id),title=h?name(h):t('空位','Empty')
   const label=esc(roles(i)+' · '+title+t('，點選或拖曳換位',', select or drag to exchange'))
   const flag='<span class="sqFlag">'+roles(i)+'</span>'
   const art=h?tileArt(h):'<span class="sqVacancy"><b>＋</b>'+t('拖到此處','Drop here')+'</span>'
   return '<div class="sqSeatBox"><div class="sqSeatArt">'+
     button('seat-'+i,flag+art,'class="sqSeat" data-seat="'+i+'" data-id="'+(h?h.id:'')+'" aria-pressed="'+(activeSlot===i)+'" aria-label="'+label+'"')+
     (h?'<div class="sqFoot"><div class="sqToolLine">'+
       '<span class="sqRank">'+mark(badges[state.o.unit])+h.grades[front[state.o.unit]]+'</span>'+
       button('out-'+i,'×','class="sqOut" title="'+esc(t('卸下','Remove ')+title)+'" aria-label="'+esc(t('卸下','Remove ')+title)+'"')+
       '</div>'+starRow(m,i,title)+
       '<span class="sqName"><small>Lv.'+m.lv+'</small>'+esc(title)+'</span></div>':'')+
     '</div><div class="sqContribution">'+(h?t('帶兵 ','Troops ')+'<b>+'+n(simStats.troopsForLevel(m.lv))+'</b>':'—')+'</div></div>'
 }
 function levelBar(filled,cap){
   const lv=sharedLevel()
   const title=t('共鳴等級','Resonance')
   const options=first(1,50).map(i=>[i,'Lv. '+i])
   if(!lv)options.unshift([0,t('各自等級','Mixed')])
   const gain=lv&&lv<50?filled*(simStats.troopsForLevel(lv+1)-simStats.troopsForLevel(lv)):0
   const hint=!lv?t('選擇等級同步全隊','Pick a level to sync'):lv===50?t('已滿級','Max level'):
     gain?t('下級 +','Next +')+n(gain):t('每將每級 +100','+100 per level each')
   return '<div class="sqLevels">'+label(title,select('sharedLv',title,lv,options))+
     '<small>'+hint+'</small><div class="sqFull">'+t('滿兵','Full')+' <b>'+n(cap.max)+'</b></div></div>'
 }
 function capLine(cap){
   return '<div class="sqCapLine" role="status">'+
     '<span>'+t('基礎','Base')+' <b>'+n(cap.baseTroops)+'</b></span>＋'+
     '<span>'+t('武將','Generals')+' <b>'+n(cap.heroTroops)+'</b></span>＋'+
     '<span>'+t('軍事府','Hall')+' <b>'+n(cap.hallBonus)+'</b></span></div>'+
     (state.o.startCount?'<div class="sqFixed">'+t('固定開戰兵量 ','Fixed start ')+n(cap.start)+' '+
       button('autotroops',t('恢復滿兵','Use full strength'))+'</div>':'')
 }
 function stage(){
   const team=state.team,filled=team.filter(Boolean).length,cap=troops()
   return '<div class="sqStage"><div class="sqField">'+
     '<div class="sqBarHead"><h3>'+t('出戰部曲','Active squad')+' <small>'+filled+' / 3</small></h3><div class="sqActions">'+
     button('undo',t('復原','Undo'),previous?'':'disabled')+
     button('empty',t('清空','Clear'),filled?'':'disabled')+'</div></div>'+
     levelBar(filled,cap)+'<div class="sqSeats">'+team.map(seat).join('')+'</div>'+capLine(cap)+
     '<div class="sqTip">'+t('拖曳換將或換位，點星星調整，再點同一顆歸零。','Drag to swap. Tap a star to set it, tap it again to reset.')+'</div>'+
     '<div class="sqFormation">'+dropdown('unit',t('兵種','Unit'),front.map((a,i)=>[i,unitName(i)]))+
     dropdown('tier',t('兵階','Tier'),first(1,5).map(i=>[i,t(i+' 階','Tier '+i)]))+
     dropdown('type',t('兵種專精','Specialty'),[[0,t('一般'+unitName(state.o.unit),'Standard')],...(state.o.tier>=3?formations[slug[state.o.unit]].map((a,i)=>[i+1,a.title]):[])])+'</div>'+
     '</div><div class="sqPool"><div class="sqBarHead"><h3>'+t('武將庫','Generals')+' <small id="sqCount"></small></h3>'+
     '<small>'+t('點選上陣至 ','Tap to fill ')+'<b id="sqTarget">'+roles(activeSlot)+'</b></small></div>'+
     '<div class="sqFilters"><input type="search" id="sqFind" aria-label="'+t('搜尋武將','Search generals')+'" placeholder="'+t('搜尋武將','Find a general')+'" autocomplete="off" value="'+esc(roster.query)+'">'+
     '<select id="sqCamp" aria-label="'+t('篩選陣營','Filter faction')+'">'+optsList([['',t('全陣營','Faction')],...['魏','蜀','吳','群'].map(c=>[c,campName(c)])],roster.camp)+'</select>'+
     '<select id="sqArm" aria-label="'+t('篩選擅長兵種','Filter preferred unit')+'">'+optsList([['',t('全兵種','Any unit')],...front.map((k,i)=>[k,unitName(i)])],roster.arm)+'</select></div>'+
     '<div class="sqShelf" id="sqShelf"></div>'+
     '<div class="sqPages">'+button('backpage','‹','aria-label="'+t('上一頁','Previous page')+'"')+'<span id="sqPage"></span>'+button('nextpage','›','aria-label="'+t('下一頁','Next page')+'"')+
     button('unfilter',t('清除篩選','Clear filters'))+'</div></div></div><div class="sr" id="sqAnnounce" role="status"></div>'
 }
 function paintShelf(){
   const wrap=root.querySelector('#sqShelf')
   if(!wrap)return
   const per=mobile.matches?12:18,q=normalize(roster.query.trim()).replaceAll(' ','')
   const entries=all.filter(h=>(!roster.camp||roster.camp===h.camp)&&(!roster.arm||roster.arm===h.unit)&&
     [h.name,h.en,...(h.aliases||[])].some(s=>normalize(s).replaceAll(' ','').includes(q)))
   const grade=h=>h.grades[front[state.o.unit]]
   entries.sort((a,b)=>'SABC'.indexOf(grade(a))-'SABC'.indexOf(grade(b)))
   const pages=Math.max(1,Math.ceil(entries.length/per))
   roster.page=Math.max(0,Math.min(roster.page,pages-1))
   wrap.innerHTML=entries.slice(roster.page*per,(roster.page+1)*per).map(h=>{
     const i=slotFor(h.id)
     const label=esc(name(h)+' · '+campName(h.camp)+' · '+unitName(state.o.unit)+' '+grade(h)+(i>=0?' · '+roles(i):''))
     return button('recruit-'+h.id,tileArt(h)+'<span class="sqBadges">'+mark(badges[state.o.unit])+grade(h)+'</span>'+
       (i>=0?'<span class="sqDeployed">'+roles(i)+'</span>':'')+
       '<span class="sqTileName">'+memberTag(h.id)+'</span>',
       'class="sqToken'+(i>=0?' selected':'')+'" data-pool="'+h.id+'" aria-label="'+label+'" title="'+label+'"')
   }).join('')||'<span class="sqNothing">'+t('找不到武將，請調整篩選。','No match. Try different filters.')+'</span>'
   root.querySelector('#sqCount').textContent=entries.length
   root.querySelector('#sqPage').textContent=(roster.page+1)+' / '+pages
   root.querySelector('[data-do="backpage"]').disabled=roster.page===0
   root.querySelector('[data-do="nextpage"]').disabled=roster.page===pages-1
 }
 function filterShelf(e){
   const key=({sqFind:'query',sqCamp:'camp',sqArm:'arm'})[e.target.id]
   if(!key)return
   roster[key]=e.target.value
   roster.page=0;paintShelf()
 }
 root.addEventListener('input',filterShelf)
 root.addEventListener('change',filterShelf)
 mobile.addEventListener('change',()=>{if(state)paintShelf()})

 // Pointer capture makes the same drop targets usable by touch, mouse and pen.
 const draggable='[data-pool], [data-seat][data-id]:not([data-id=""]), .sqPortrait, .sqTabs button'
 function targetAt(x,y){
   const node=document.elementFromPoint(x,y)?.closest('[data-seat],.sqSeatBox,.sqCard,.sqTabs button')
   if(!node||!root.contains(node))return null
   return node.classList.contains('sqSeatBox')?node.querySelector('[data-seat]'):node
 }
 function destination(node){
   if(!node)return -1
   return Number(node.dataset.seat??node.dataset.slot??node.dataset.do?.split('-')[1])
 }
 function cancelDrag(){
   if(!drag)return
   const d=drag
   drag=null
   if(d.ghost){
     d.ghost.remove()
     d.source.classList.remove('sqMoving')
     d.over?.classList.remove('sqOver')
     root.classList.remove('sqDragging')
     releaseClick=performance.now()+360
   }
   if(d.source.hasPointerCapture(d.pointer))d.source.releasePointerCapture(d.pointer)
 }
 root.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||drag)return
   releaseClick=0
   const source=e.target.closest(draggable)
   if(!source)return
   const id=Number(source.dataset.pool||source.dataset.id||state.team[+(source.dataset.do||'').split('-')[1]]?.id)
   if(!byId.has(id))return
   drag={source,id,pointer:e.pointerId,x:e.clientX,y:e.clientY}
   source.setPointerCapture(e.pointerId)
 })
 root.addEventListener('pointermove',e=>{
   if(!drag||drag.pointer!==e.pointerId)return
   const d=drag
   if(!d.ghost){
     if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return
     d.ghost=document.createElement('div')
     d.ghost.className='sqGhost'
     d.ghost.setAttribute('aria-hidden','true')
     d.ghost.innerHTML=pic(byId.get(d.id))+'<span>'+memberTag(d.id)+'</span>'
     document.body.append(d.ghost)
     d.source.classList.add('sqMoving')
     root.classList.add('sqDragging')
   }
   d.ghost.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)'
   const over=targetAt(e.clientX,e.clientY)
   if(d.over!==over){
     d.over?.classList.remove('sqOver')
     d.over=over
     over?.classList.add('sqOver')
   }
 },{passive:true})
 root.addEventListener('pointerup',e=>{
   if(!drag||drag.pointer!==e.pointerId)return
   const {id,ghost}=drag
   const slot=destination(targetAt(e.clientX,e.clientY))
   cancelDrag()
   if(!ghost)return
   e.preventDefault()
   if(slot>=0&&slotFor(id)!==slot)place(id,slot)
 })
 for(const event of ['lostpointercapture','pointercancel'])root.addEventListener(event,e=>{
   if(drag?.pointer===e.pointerId)cancelDrag()
 })
 root.addEventListener('dragstart',e=>{if(e.target.closest(draggable))e.preventDefault()})
 root.addEventListener('contextmenu',e=>{if(drag&&e.target.closest(draggable))e.preventDefault()})
 root.addEventListener('click',e=>{
   if(e.detail&&performance.now()<releaseClick){e.preventDefault();e.stopImmediatePropagation()}
 },true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')cancelDrag()})
 window.addEventListener('blur',cancelDrag)
 window.addEventListener('hashchange',cancelDrag)
 function edit(k,a,b){
   if(k==='star'){
     const hero=state.team[+a]
     if(!hero||!valid(+b,1,5))return true
     remember()
     hero.star=hero.star===+b?0:+b
     if(full())activeSlot=+a
     render()
     restoreStars(document.activeElement.closest('.sqStars'))
     announce(roleName(+a)+' · '+hero.star+t(' 星',' stars'))
     return true
   }
   if(k==='seat'){selectSeat(+a);return true}
   if(k==='recruit'){place(+a,activeSlot);return true}
   if(k==='empty'||k==='out'){
     remember()
     const highest=Math.max(...state.team.map(h=>h?.lv||1))
     if(k==='empty'){state.team=[null,null,null];activeSlot=0}
     else{state.team[+a]=null;activeSlot=+a}
     if(!state.team.some(Boolean))state.sharedLv=highest
     render();return true
   }
   if(k==='undo'&&previous){
     state.team=previous.team;state.sharedLv=previous.sharedLv;activeSlot=previous.slot;previous=null;render();return true
   }
   if(k==='backpage'||k==='nextpage'){
     roster.page+=k==='backpage'?-1:1
     paintShelf();return true
   }
   if(k==='unfilter'){
     Object.assign(roster,{camp:'',arm:'',query:'',page:0})
     for(const key of ['sqCamp','sqArm','sqFind'])root.querySelector('#'+key).value=''
     paintShelf();return true
   }
   return false
 }
 function render(){
   cancelDrag()
   const before=[...root.querySelectorAll('details[open]')].map(e=>e.id)
   const hadFocus=root.contains(document.activeElement),focused=document.activeElement.dataset
   const o=state.o,m=full()?measure():null,c=m?.combat, team=state.team
   
   const match=samples.findIndex(a=>a[2]===o.unit&&a[3].every((v,j)=>v===team[j]?.id))
   const selected=langIndex=>samples.map((s,i)=>button('preset-'+i,s[langIndex],'aria-pressed="'+(i===match)+'"')).join('')
   root.innerHTML='<header class="sqHeader"><h2>'+t('編隊模擬器','Squad Simulator')+' <span class="sqVersion">V27</span></h2><div class="sqActions">'+button('war',t('匯入戰報','Import'),'title="'+t('在本機讀取 warmailn 的單場戰報或 JSON，不上傳檔案','Read a warmailn record or JSON locally. No file upload.')+'"')+'<input id="sqFile" type="file" hidden>'+button('share',t('複製連結','Copy link'),m?'':'disabled')+button('reset',t('重設','Reset'))+'</div></header>'+
   '<div class="sqSamples"><small>'+t('套用範例','Presets')+'</small>'+selected(+en)+'</div>'+
   '<div id="sqMessage" role="status">'+esc(message)+'</div>'+
   stage()+observedPanel(m)+
   '<div class="sqPanel sqFight">'+modeInputs(m)+'<div class="sqConfig">'+
    dropdown('seconds',t('戰鬥時間','Duration'),[...new Set([9,15,30,60,90,120,180,300,o.seconds])].sort((a,b)=>a-b).map(v=>[v,v+t(' 秒','s')]))+
    dropdown('targets',t('目標數','Targets'),first(1,5).map(v=>[v,v+t(' 隊','')]))+'</div>'+
   '<details id="sqAdjust"><summary>'+t('進階設定 · 智力、觸發與科技','Advanced · Stats, procs and research')+'</summary>'+settings()+'</details>'+capacityControls()+'</div>'+
   (!m?'<div class="sqIncomplete" role="status">'+t('再選 '+team.filter(v=>!v).length+' 位武將，即可試算傷害與防禦。','Choose '+team.filter(v=>!v).length+' more to calculate damage and defense.')+(pinned?button('restore',t('還原對照隊','Restore baseline')):'')+'</div>':
   '<div class="sqCompare"><span>'+t('即時試算','Live model')+' · '+(m.s.camp?campName(m.s.camp)+' × '+m.s.count+' '+t('攻防','ATK / DEF')+' '+plus(m.s.campPct):t('無陣營加成','No faction bonus'))+'</span><div class="sqActions">'+
   (pinned?button('restore',t('還原對照隊','Restore'))+button('unpin',t('清除對照','Clear')):button('pin',t('設為比較基準','Set baseline')))+'</div></div>'+
   (pinned?'<small class="sqPinned">'+t('比較基準　','Baseline · ')+pinned.state.team.map(h=>memberTag(h.id)).join(' / ')+' · '+unitName(pinned.state.o.unit)+' · '+pinned.state.o.seconds+'s · '+n(pinned.dps,1)+' DPS</small>':'')+
   metrics(m)+(o.mode===1?validationPanel():'')+bandPanel(m)+flowPanel(m)+
   comparePang(m,records[recordIndex])+
   '<div class="sqExplanation"><small>'+t('DPS 用來比較相對輸出。預估擊殺另按模式校正，匯入戰報可看實際落差。','DPS compares relative output. Kills use a separate mode calibration. Import a report to check the error.')+'</small>'+button('formula',t('看公式','Formula'))+'</div>'+
   (o.tier<3?'<p>'+t('特殊兵種從三階開放。','Specialties unlock at tier 3.')+'</p>':'')+
   (c.rows.some(r=>r.unavailable)?'<p class="sqAlert">'+t('呂蒙的技能係數尚未確認，只計基本屬性與普攻。','Lü Meng’s skill values are unavailable. Only stats and basic attacks are counted.')+'</p>':'')+
   '<div class="sqMini" hidden><span>DPS <b>'+n(m.dps,1)+'</b></span><span>'+t('係數','Coeff.')+' <b>'+n(m.coef,1)+'</b></span><span>'+t('常駐防禦','DEF')+' <b>'+n(m.def)+'%</b></span></div>'+
   '<div class="sqTabs">'+team.map((h,i)=>button('slot-'+i,pic(byId.get(h.id))+'<small>'+roles(i)+'</small>'+memberTag(h.id),'aria-pressed="'+(i===activeSlot)+'"')).join('')+'</div>'+
   '<div class="sqCards">'+m.members.map((v,i)=>card(v,i,c.rows[i])).join('')+'</div>'+
   '<div class="sqPanel sqReport">'+dashboard(m)+timeline(c)+
   (c.notes.length?'<div class="sqNotes">'+c.notes.map(k=>'<p>'+esc(t(k.zh,k.en))+'</p>').join('')+'</div>':'')+
   c.rows.map(skillDetail).join('')+method()+'</div>')+
   '<dialog id="sqDialog" aria-labelledby="sqDialogLabel"></dialog>'
   paintShelf()
   for(const k of before){const d=root.querySelector('#'+k);if(d)d.open=true}
   floatMetrics()
   refreshBand(m)
   if(m)bindFlow(c)
   if(hadFocus){
     const key=focused.key?'key':focused.fast?'fast':focused.do?'do':null
     if(key)root.querySelector('[data-'+key+'="'+focused[key]+'"]')?.focus({preventScroll:true})
   }
 }
 function floatMetrics(){
   if(root.hidden)return
   const mini=root.querySelector('.sqMini')
   if(!mini)return
   const top=innerWidth<=1000?60:0
   const visible=root.querySelector('.sqMetrics').getBoundingClientRect().bottom<top &&
     root.querySelector('.sqCards').getBoundingClientRect().bottom>top+45
   if(visible===mini.hidden)mini.hidden=!visible
 }
 window.addEventListener('scroll',floatMetrics,{passive:true})
 window.addEventListener('resize',floatMetrics)
 function picker(i){
   const modal=root.querySelector('#sqDialog'),o=state.o
   modal.innerHTML='<div class="sqHeader"><h3 id="sqDialogLabel">'+t('選擇','Choose ')+roles(i)+'</h3>'+button('close','×','aria-label="'+t('關閉','Close')+'"')+'</div>'+
     '<div class="sqSearch"><input type="search" autofocus placeholder="'+t('搜尋姓名或別名','Search name or alias')+'" aria-label="'+t('搜尋武將','Search generals')+'">'+
     '<select aria-label="'+t('勢力','Faction')+'">'+optsList([['',t('全陣營','All factions')],...['魏','蜀','吳','群'].map(k=>[k,campName(k)])],'')+'</select></div>'+
     '<div class="sqRoster"></div>'
   const q=modal.querySelector('input'),f=modal.querySelector('select'),grid=modal.querySelector('.sqRoster')
   const draw=()=>{
     const text=normalize(q.value.trim())
     const matches=all.filter(h=>(!f.value||f.value===h.camp)&&normalize([h.name,h.en,...h.aliases||[]].join(' ')).includes(text))
       .sort((a,b)=>'SABC'.indexOf(a.grades[front[o.unit]])-'SABC'.indexOf(b.grades[front[o.unit]]))
     grid.innerHTML=matches.map(h=>{
       const slot=state.team.findIndex(p=>p.id===h.id)
       return button('hero-'+i+'-'+h.id,pic(h)+swatch(h)+'<strong>'+memberTag(h.id)+'</strong><small>'+unitName(o.unit)+' '+h.grades[front[o.unit]]+
         (slot!==-1?' · '+roles(slot):h.incomplete?t(' · 資料缺',' · Partial'):'')+'</small>',slot!==-1?'disabled':'')
     }).join('')||'<p>'+t('找不到符合的武將。','No matching generals.')+'</p>'
     grid.scrollTop=0
   }
   draw();q.oninput=draw;f.onchange=draw;modal.showModal()
   modal.onclick=e=>{if(e.target===modal&&(e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close()}
 }
 root.addEventListener('change',e=>{
   if(e.target.id==='sqFile'){importRecord(e.target.files[0]);return}
   const key=e.target.dataset.key||e.target.dataset.fast
   if(!key)return
   if(key==='record'){loadRecord(+e.target.value);return}
   if(key==='sharedLv'){
     setLevel(+e.target.value);message='';render()
     announce(t('共鳴等級 ','Resonance ')+sharedLevel()+t('，滿兵 ', ', full strength ')+n(troops().max))
     return
   }
   if(key==='landPreset'){
     const entry=landCounts.find(([lv])=>lv===+e.target.value)
     if(entry)state.o.scenario=2+state.o.scenario%2
     state.o.defenders=entry?.[1]||0
     render();return
   }
   const el=e.target
   message=''
   if(/^h[012]\./.test(key)){
     const [k,f]=key.slice(1).split('.'),h=state.team[+k]
     activeSlot=+k
     if(f==='spec')h.spec=el.value
     else if(['star','book'].includes(f))h[f]=+el.value
     else h.skills[+f]=+el.value
   }else{
     const rule=config[key]
     if(['startCount','endCount','enemyTroops','totalAtk','defenders','def2','def3','def4','def5'].includes(key)&&el.value===''&&!el.validity.badInput)state.o[key]=rule[0]
     else if(typeof rule==='boolean')state.o[key]=el.checked
     else if(el.value!==''&&el.validity.valid&&valid(+el.value,...rule.slice(1)))state.o[key]=+el.value
     else{el.value=state.o[key];message=t('請輸入範圍內的數值。','Use a value within the indicated range.')}
     if(key==='mode'){
       state.o.uptime=contact[state.o.mode]
       if(state.o.recordCounts)state.o.totalAtk=state.o.mode===0?records[recordIndex]?.atk??-1:-1
     }
     if(key==='unit'){roster.page=0;state.o.type=state.o.tier<3?0:[2,1,1][state.o.unit]}
     if(state.o.tier<3)state.o.type=0
     if(key==='enemyUnit'||state.o.enemyTier<3)state.o.enemyType=0
   }
   render()
 })
 root.addEventListener('click',async e=>{
   const btn=e.target.closest('button[data-do]')
   if(!btn)return
   const [k,a,b]=btn.dataset.do.split('-')
   message=''
   if(edit(k,a,b))return
   if(k==='autotroops'){state.o.startCount=0;state.o.endCount=-1;render();return}
   if(k==='retry'){show(loadedHash);return}
   if(k==='pick'){picker(+a);return}
   if(k==='close'){root.querySelector('dialog').close();return}
   if(k==='slot'){selectSeat(+a);return}
   if(k==='hero'){
     root.querySelector('dialog').close()
     place(+b,+a);return
   }
   if(k==='swap'){place(state.team[+a].id,+b);return}
   if(k==='war'){const file=root.querySelector('#sqFile');file.value='';file.click();return}
   if(k==='forget'){forgetImported();render();return}
   if(k==='autoatk'){state.o.totalAtk=-1;render();return}
   if(k==='contact'){state.o.uptime=contact[state.o.mode];render();return}
   if(k==='loadrecord'){loadRecord(recordIndex);return}
   if(k==='preset'){forgetImported();state.o.critBonus=0;state.o.pangNpc=false;previous=null;roster.page=0;preset(+a)}
   if(k==='reset'){cursorSec=Infinity;clearRecords();state=null;pinned=null;archive.clear();previous=null;Object.assign(roster,{camp:'',arm:'',query:'',page:0});preset(0)}
   if(k==='pin')pinned={...measure(),state:structuredClone(state)}
   if(k==='restore'){state=structuredClone(pinned.state);previous=null}
   if(k==='unpin')pinned=null
   if(k==='share'){
     const url=location.href.split('#')[0]+encode()
     try{await navigator.clipboard.writeText(url);root.querySelector('#sqMessage').textContent=t('已複製編隊與設定。未包含戰報原始兵量及匯入的攻擊加成。','Link copied without reported troop counts or imported ATK.')}
     catch{const input=document.createElement('input');input.value=url;input.readOnly=true;input.setAttribute('aria-label',t('複製連結','Copy link'));root.querySelector('#sqMessage').replaceChildren(input);input.select()}
     return
   }
   if(k==='formula'){const el=root.querySelector('#sqMethod');el.open=true;el.scrollIntoView({block:'center'});return}
   render()
 })
 return {link,show,sharedLevel,setLevel}
})()
