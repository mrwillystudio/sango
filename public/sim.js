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
   hit:true,chain:false,wild:false,attributeScale:false,terrain:false,behind:false,normal:true,stationary:true,beacon:false
 }
 const defaults=()=>Object.fromEntries(Object.entries(config).map(([k,v])=>[k,typeof v==='boolean'?v:v[0]]))
 let state, pinned, activeSlot=0, detail, pending, loadedHash='', message=''
 const inputHero=(id,i,sk)=>({id,lv:38,star:id===1003?2:1,skills:sk?sk.slice():[7,7,7],book:0,spec:'auto'})
 function useTeam(i,ids,levels,kind){
   const o=state?.o||defaults()
   o.unit=i;o.type=o.tier>=3?kind:0
   state={o,team:ids.map((id,j)=>inputHero(id,j,levels?.[j]))}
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
   const head=Object.keys(config).map(k=>+state.o[k]).join(',')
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
     const ready=header.length===keys.length&&header.every((v,j)=>{
       const key=keys[j],rule=config[key],bool=typeof rule==='boolean'
       o[key]=bool?!!v:v
       return bool?(v===0||v===1):valid(v,...rule.slice(1))
     })
     if(ready&&(o.type===0||o.tier>=3)&&members.length===3&&new Set(members.map(r=>r[0])).size===3&&members.every(a=>
       a.length===8&&byId.has(a[0])&&valid(a[1],1,50)&&valid(a[2],0,5)&&a.slice(3,6).every(v=>valid(v,1,10))&&valid(a[6],-1,5)&&valid(a[7],0,prefs.length-1))){
       state={o,team:members.map(a=>({id:a[0],lv:a[1],star:a[2],skills:a.slice(3,6),book:a[6],spec:prefs[a[7]]}))}
       return
     }
   }
   message=t('連結格式無效，已保留目前編隊。','Invalid link. Your current squad was kept.')
 }
 const dep=src=>new Promise((ok,bad)=>{
   const tag=document.createElement('script');tag.src='/'+src+'.js?v=20';tag.onload=ok;tag.onerror=()=>{tag.remove();bad()};document.head.append(tag)
 })
 async function show(hash){
   if(!state)preset(0)
   if(hash!==loadedHash){message='';decode(hash);loadedHash=hash}
   if(!detail){
     root.textContent=t('正在載入武將與技能…','Loading generals and skills…')
     try{
       if(!pending)pending=Promise.all([fetch('/heroes/details.json').then(r=>{if(!r.ok)throw Error();return r.json()}),dep('sim-stats'),dep('sim-engine')])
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
 function settings(){
   const o=state.o,u=kind(o)
   return '<div class="sqInputs">'+
    field('targetInt',t('敵方最低智力','Lowest enemy INT'))+field('targetStr',t('敵方武力','Enemy STR'))+
    field('nearby',t('身邊敵隊數','Enemies nearby'))+field('stacks',t('已擊潰隊數','Defeats so far'))+
    field('speedDiff',t('移速優勢','Speed advantage'))+field('interval',t('主動技間隔（秒）','Skill interval (s)'))+
    field('basicInterval',t('普攻間隔（秒）','Basic interval (s)'))+
    field('scale',t('每係數傷害倍率','Damage scale'))+
    field('extraAtk',t('額外攻擊 %','Extra ATK %'))+field('extraDef',t('額外防禦 %','Extra DEF %'))+
    (u===6?field('distance',t('距離增傷 0–3%','Range bonus 0–3%')):'')+
    (u===15?field('elephants',t('附近友軍象騎數','Nearby elephants')):'')+
    '</div><div class="sqFlags">'+field('normal',t('計入普攻','Include basic attacks'))+
    field('hit',t('受到普攻','Taking basic hits'))+
    field('wild',t('對野怪','Monster target'))+field('beacon',t('在烽火臺範圍','Within beacon range'))+
    field('chain',t('每次觸發鐵索二段','Always trigger Iron Chain'))+
    field('attributeScale',t('試套用屬性曲線','Experimental stat curves'))+
    (u===6?field('stationary',t('原地持續作戰','Stationary combat')):'')+
    (u===14?field('terrain',t('特殊地形','Special terrain')):'')+
    (u===18?field('behind',t('背後普攻','Rear attacks')):'')+
    '</div><p>'+t('額外攻防可填兵營與科技的合計，不含武將和陣營。變更戰鬥條件也會改變可觸發的加成。','Enter combined barracks and research bonuses, excluding generals and faction. Conditions determine which effects can trigger.')+'</p>'
 }
 function measure(){
   const o=state.o,u=kind(o),unit=front[o.unit],base=soldier(o)
   const members=state.team.map(h=>({...h,stats:simStats.get(h.id,h.lv,h.star,unit,{spec:h.spec})}))
   const s=simStats.team(members.map(h=>h.stats))
   const atk=s.atkPct+o.extraAtk, defense=s.defPct+o.extraDef
   let bonus=0,reduce=0
   if(u===6){
     if(o.stationary)for(let sec=1;sec<=o.seconds;sec++)bonus+=.3*Math.min(sec,10)/o.seconds
     bonus+=o.distance
   }
   if(u===14&&o.terrain)bonus=8
   if(u===15)reduce=bonus=.4*o.elephants
   // Normalize one coefficient at 10 base ATK. Optional scale is a calibration, not a server damage formula.
   const factor=base[0]/10*o.scale*(1+bonus/100)
   const basic=o.normal?10*factor/o.basicInterval*(u===18&&o.behind?1.75:1):0
   const combat=simEngine.run(members,{...o,unit,scale:factor,basic,attackPct:atk},detail)
   const rider=u===8?Math.floor(o.seconds/9)*210:0
   const extra=rider*factor*(1+atk/100)/o.seconds
   const dps=combat.dps+extra, coef=combat.coefficient+rider
   const def=defense+combat.defPct, conditional=combat.conditionalDefPct
   return {s,members,combat,base,atk,bonus,reduce,extra,dps,coef,def,conditional,combined:def+conditional,defense}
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
    '<div class="sqBuild"><div class="sqPair">'+label(t('等級','Level'),sel('lv',t('等級','level'),m.lv,first(1,50).map(v=>[v,v])))+
    label(t('星數','Stars'),sel('star',t('星數','stars'),m.star,first(0,5).map(v=>[v,v+' ★'])))+'</div>'+
    skillRows+
    '<div class="sqPoints">'+label(t('加點','Points')+' +'+s.points,sel('spec',t('加點','stat'),m.spec,prefs.map(k=>[k,k==='auto'?t('主屬 · ','Auto · ')+attribute(s.main):attribute(k)])))+'</div>'+
    '<div class="sqStats">'+['str','int','cmd'].map(k=>'<div><small>'+attribute(k)+'</small><b>'+n(s[k])+'</b></div>').join('')+'</div>'+
    '<div class="sqBottom"><a href="#heroes-'+h.id+'">'+t('圖鑑','Profile')+' ↗</a><span>'+t('施放 ','Casts ')+r.casts+' · '+n(r.dps,1)+' DPS</span></div></div></article>'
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
     tile('dps',t('基準 DPS','Modeled DPS'),'',t('技能 ','Skills ')+n(m.combat.skillDps+m.extra,1)+t(' · 普攻 ',' · Basic ')+n(m.combat.basicDps,1))+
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
     line(t('估計帶兵（未含軍事府）','Est. troops before Hall'),n(s.troops))+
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
     line(t('生命 ／ 移速 ／ 射程','HP / Speed / Range'),n(b[2])+' / '+n(b[3])+' / '+n(b[4]))+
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
    '係數以台服技能表、武將星數和兵書星數計算，含模型支援的額外觸發與期望暴擊。主動技預設第 3、6、9 秒由主將、副將一、副將二依序施放，循環至設定秒數。普攻暫以每將每秒 1 次、係數 10 試算，可自行調整。',
    '基準 DPS ＝（每秒技能係數 ＋ 每秒普攻係數）× 兵種面板基礎攻擊 ÷ 10 × 攻擊加成倍率 × 兵種增傷倍率 × 自訂倍率。基準為攻擊 10、每點係數 1 傷害。適合在相同條件下比較編隊，未代入敵防、兵力衰減與伺服器傷害換算。',
    '武將屬性按初值與成長值推算。依台服版本，武將 2 星有 20 點、4 星累計 50 點可分配，另有指定星數強化技能。預設集中於主屬性。同陣營兩人攻防各加 2%，三人各加 5%。兵種適性只顯示評級。額外攻防預設為 0。',
    '防禦依技能面板百分比加總。若勾選試套用屬性曲線，會用遊戲參數分段估算，箭頭右側為估值。假設全程交戰，未完整模擬控制、召喚、傷害分攤、部分追加技、專武、天賦及賽季增益。'
   ],[
    'Coefficients use TW skill data, general and book stars, modeled triggers and expected critical hits. By default the lead and deputies cast at 3, 6 and 9 seconds in rotation. Basic attacks assume 10 coefficient per general every second. Timing is editable.',
    'Modeled DPS = (skill + basic coefficients per second) × base troop ATK / 10 × ATK multiplier × troop damage multiplier × custom scale. At 10 base ATK one point is one benchmark damage. Compare under identical conditions. Enemy DEF, losses, and server damage conversion are unknown.',
    'Stats use starting values and growth. TW data assigns 20 points at 2★ and 50 total at 4★, allocated to the main stat by default. Other ranks boost specific effects. Two / three same-faction generals add 2% / 5% ATK and DEF. Aptitude is displayed only. Extra stats default to zero.',
    'Defense adds skill percentages. Optional experimental curves estimate stat scaling, shown after arrows. Assumes continuous combat. Control, summons, damage sharing, some follow-ups, weapons, talents and seasonal buffs are not fully modeled.'
   ])
   return '<details id="sqMethod"><summary>'+t('試算公式與限制','Model and limitations')+'</summary>'+paragraphs.map(p=>'<p>'+p+'</p>').join('')+
     '<a href="https://str.uj.com.tw/guide.php?class=192&amp;id=971" target="_blank" rel="noopener">'+t('台服武將養成指南 ↗','TW general guide ↗')+'</a></details>'
 }

 function render(){
   const before=[...root.querySelectorAll('details[open]')].map(e=>e.id)
   const hadFocus=root.contains(document.activeElement),focused=document.activeElement.dataset
   const o=state.o,m=measure(),c=m.combat, team=state.team
   
   const match=samples.findIndex(a=>a[2]===o.unit&&a[3].every((v,j)=>v===team[j].id))
   const selected=langIndex=>samples.map((s,i)=>button('preset-'+i,s[langIndex],'aria-pressed="'+(i===match)+'"')).join('')
   root.innerHTML='<header class="sqHeader"><h2>'+t('編隊模擬器','Squad Simulator')+'</h2><div class="sqActions">'+button('share',t('複製編隊連結','Copy link'))+button('reset',t('重設','Reset'))+'</div></header>'+
   '<div class="sqSamples"><small>'+t('套用範例','Presets')+'</small>'+selected(+en)+'</div>'+
   '<div id="sqMessage" role="status">'+esc(message)+'</div>'+
   '<div class="sqPanel">'+
   '<div class="sqConfig">'+dropdown('unit',t('兵種','Unit'),front.map((a,i)=>[i,unitName(i)]))+
    dropdown('tier',t('兵階','Tier'),first(1,5).map(i=>[i,t(i+' 階','Tier '+i)]))+
    dropdown('type',t('兵種專精','Specialty'),[[0,t('一般'+unitName(o.unit),'Standard')],...(o.tier>=3?formations[slug[o.unit]].map((a,i)=>[i+1,a.title]):[])])+
    dropdown('seconds',t('戰鬥時間','Duration'),[9,15,30,60,90,120,180,300].map(v=>[v,v+t(' 秒','s')]))+
    dropdown('targets',t('目標數','Targets'),first(1,5).map(v=>[v,v+t(' 隊','')]))+'</div>'+
   '<details id="sqAdjust"><summary>'+t('戰鬥設定 · 敵方屬性、觸發條件與科技','Combat settings · Enemy stats, conditions and research')+'</summary>'+settings()+'</details></div>'+
   '<div class="sqCompare"><span>'+t('即時試算','Live model')+' · '+(m.s.camp?campName(m.s.camp)+' × '+m.s.count+' '+t('攻防','ATK / DEF')+' '+plus(m.s.campPct):t('無陣營加成','No faction bonus'))+'</span><div class="sqActions">'+
   (pinned?button('restore',t('還原對照隊','Restore'))+button('unpin',t('清除對照','Clear')):button('pin',t('設為比較基準','Set baseline')))+'</div></div>'+
   (pinned?'<small class="sqPinned">'+t('比較基準　','Baseline · ')+pinned.state.team.map(h=>memberTag(h.id)).join(' / ')+' · '+unitName(pinned.state.o.unit)+' · '+pinned.state.o.seconds+'s · '+n(pinned.dps,1)+' DPS</small>':'')+
   metrics(m)+
   '<div class="sqExplanation"><small>'+t('DPS 採用基準傷害，供同條件比較。未計敵防及實際戰損。','Benchmark damage for like-for-like comparisons. Enemy DEF and losses excluded.')+'</small>'+button('formula',t('看公式','Formula'))+'</div>'+
   (o.tier<3?'<p>'+t('特殊兵種從三階開放。','Specialties unlock at tier 3.')+'</p>':'')+
   (c.rows.some(r=>r.unavailable)?'<p class="sqAlert">'+t('呂蒙的技能係數尚未確認，只計基本屬性與普攻。','Lü Meng’s skill values are unavailable. Only stats and basic attacks are counted.')+'</p>':'')+
   '<div class="sqMini" hidden><span>DPS <b>'+n(m.dps,1)+'</b></span><span>'+t('係數','Coeff.')+' <b>'+n(m.coef,1)+'</b></span><span>'+t('常駐防禦','DEF')+' <b>'+n(m.def)+'%</b></span></div>'+
   '<div class="sqTabs">'+team.map((h,i)=>button('slot-'+i,pic(byId.get(h.id))+'<small>'+roles(i)+'</small>'+memberTag(h.id),'aria-pressed="'+(i===activeSlot)+'"')).join('')+'</div>'+
   '<div class="sqCards">'+m.members.map((v,i)=>card(v,i,c.rows[i])).join('')+'</div>'+
   '<div class="sqPanel sqReport">'+dashboard(m)+
   (c.notes.length?'<div class="sqNotes">'+c.notes.map(k=>'<p>'+esc(t(k.zh,k.en))+'</p>').join('')+'</div>':'')+
   c.rows.map(skillDetail).join('')+method()+'</div>'+
   '<dialog id="sqDialog" aria-labelledby="sqDialogLabel"></dialog>'
   for(const k of before){const d=root.querySelector('#'+k);if(d)d.open=true}
   floatMetrics()
   if(hadFocus){
     const key=focused.key?'key':focused.do?'do':null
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
   const key=e.target.dataset.key
   if(!key)return
   const el=e.target
   message=''
   if(/^h[012]\./.test(key)){
     const [k,f]=key.slice(1).split('.'),h=state.team[+k]
     activeSlot=+k
     if(f==='spec')h.spec=el.value
     else if(['lv','star','book'].includes(f))h[f]=+el.value
     else h.skills[+f]=+el.value
   }else{
     const rule=config[key]
     if(typeof rule==='boolean')state.o[key]=el.checked
     else if(el.value!==''&&valid(+el.value,...rule.slice(1)))state.o[key]=+el.value
     else{el.value=state.o[key];message=t('請輸入範圍內的數值。','Use a value within the indicated range.')}
     if(key==='unit')state.o.type=state.o.tier<3?0:[2,1,1][state.o.unit]
     if(state.o.tier<3)state.o.type=0
   }
   render()
 })
 root.addEventListener('click',async e=>{
   const btn=e.target.closest('button[data-do]')
   if(!btn)return
   const [k,a,b]=btn.dataset.do.split('-')
   message=''
   if(k==='retry'){show(loadedHash);return}
   if(k==='pick'){picker(+a);return}
   if(k==='close'){root.querySelector('dialog').close();return}
   if(k==='slot'){activeSlot=+a}
   if(k==='hero'){
     root.querySelector('dialog').close()
     const slot=+a,known=samples.find(s=>s[4]&&s[3].includes(+b))
     state.team[slot]=inputHero(+b,slot,known?.[4]?.[known[3].indexOf(+b)])
     activeSlot=slot
   }
   if(k==='swap'){
     const team=state.team
     ;[team[+a],team[+b]]=[team[+b],team[+a]]
     activeSlot=+b
   }
   if(k==='preset')preset(+a)
   if(k==='reset'){state=null;pinned=null;preset(0)}
   if(k==='pin')pinned={...measure(),state:structuredClone(state)}
   if(k==='restore')state=structuredClone(pinned.state)
   if(k==='unpin')pinned=null
   if(k==='share'){
     const url=location.href.split('#')[0]+encode()
     try{await navigator.clipboard.writeText(url);root.querySelector('#sqMessage').textContent=t('已複製含武將與戰鬥設定的連結。','Link copied with squad and combat settings.')}
     catch{const input=document.createElement('input');input.value=url;input.readOnly=true;input.setAttribute('aria-label',t('複製連結','Copy link'));root.querySelector('#sqMessage').replaceChildren(input);input.select()}
     return
   }
   if(k==='formula'){const el=root.querySelector('#sqMethod');el.open=true;el.scrollIntoView({block:'center'});return}
   render()
 })
 return {link,show}
})()

