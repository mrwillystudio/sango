// Season-start references. Keep the player's trial levels separate from the Taiwan guide.
const openingGuide = (() => {
  const root = document.getElementById('start')
  const generals = new Map(heroCatalog.items.map(h => [h.id, h]))
  const sheet = 'https://docs.google.com/spreadsheets/d/1XHILKIVYdX1KEBFlfnIdqNteaXQUkq2B5lPUG88RnuQ/edit?gid='
  const seasons = {
    s2: {
      title:['凌空對決','Aerial Clash'], prep:0, progress:61940802, guide:'194&amp;id=996',
      // Land 6 to 15: suggested level(s), then one player's trial.
      levels:[[15,16],[18],[23],[27,28],[30],[33,34],[37,38],[40],[41],[42]],
      compare:[11,16,21,26,30,33,37,40,null,null]
    },
    s3: {
      title:['漢魏爭鋒','Han–Wei Clash'], prep:1592573235, progress:805614364, guide:'195&amp;id=1006',
      // Same land order. The second set is from the official Taiwan S3 guide.
      levels:[[15,16],[16,18],[23,25],[27,28],[30,32],[33,34],[37,38],[40],[41],[42]],
      compare:[16,19,22,25,30,34,37,null,null,null]
    }
  }
  const arms = {bow:['弓兵','Archers','gong'],shield:['盾兵','Shields','dun'],ride:['騎兵','Cavalry','qi']}
  const titles = {land:['打地進度','Land levels'],bow:['開荒配隊','Starter teams'],prep:['準備清單','Checklist']}
  const t = (zh,eng) => tr(zh,eng)
  const label = pair => t(pair[0],pair[1])
  const route = (s,p) => '#start-'+s+(p==='land'?'':'-'+p)
  const lv = n => t(n+' 級','Lv. '+n)
  const land = n => t(n+' 級地','Land '+n)
  const general = h => t(h.name,h.en)
  const attr = on => on?' aria-current="page"':''
  const link = (href,text,on) => `<a href="${href}"${attr(on)}>${text}</a>`
  const storageKey = (s,key) => 'sango.opening.'+s+'.'+key
  const memory = new Map()
  function load(s,key){
    const id=storageKey(s,key)
    try{return localStorage.getItem(id)??memory.get(id)}catch{return memory.get(id)}
  }
  function save(s,key,value){
    const id=storageKey(s,key)
    memory.set(id,value)
    try{localStorage.setItem(id,value)}catch{}
  }
  function references(s,p){
    const info=seasons[s]
    const source=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`
    const tab=gid=>sheet+gid+'#gid='+gid
    const reference=p==='land'?info.progress:info.prep
    const links=[source(tab(reference),t('玩家攻略原表','Player guide spreadsheet'))]
    if(p==='prep')links.push(source(tab(info.progress),t('進度原表','Progress sheet')))
    if(s==='s3'||p==='shield')links.push(source('https://str.uj.com.tw/guide.php?class='+info.guide,t('台服官網 · ','Taiwan guide · ')+s.toUpperCase()))
    return `<div class="opSources">${links.join('')}</div>`
  }
  function show(hash) {
    const [,season,view,index]=hash.split('-')
    const s=season==='s3'?'s3':'s2'
    const teams=Object.hasOwn(arms,view)
    const p=teams||view==='prep'?view:'land'
    const current=teams?'bow':p
    const name=s.toUpperCase()+' '+label(seasons[s].title)
    document.title=name+' · '+label(titles[current])+' · '+t('九州攻略誌','Nine Provinces')
    root.innerHTML=`<div class="opHead"><h2>${t('賽季開荒','Season Start')}</h2>
      <nav class="opSeason" aria-label="${t('選擇賽季','Select season')}">${Object.entries(seasons).map(([k,info])=>link(route(k,p),k.toUpperCase()+' '+label(info.title),k===s)).join('')}</nav></div>
      <nav class="opTabs" aria-label="${t('開荒指南','Season guide')}">${Object.keys(titles).map(k=>link(route(s,k),label(titles[k]),k===current)).join('')}</nav>
      <a class="opSeasonLink" href="#seasons-${s}">${s.toUpperCase()} ${t('賽季新系統與玩法','mechanics and strategies')} ›</a>
      <div id="opView"></div>${references(s,p)}`
    const viewEl=root.querySelector('#opView')
    if(p==='land')progress(viewEl,s)
    else if(p==='prep')checklist(viewEl,s)
    else lineups(viewEl,s,p,Number(index))
  }
  function nextStep(s,level,target){
    if(level<15)return s==='s3'
      ? t('先跟主線升君主殿、校場。台服官網建議主隊 6、8、12 級依序試 3、4、5 級地。','Follow the main quests and upgrade the palace and drill ground. The Taiwan guide pairs levels 6, 8 and 12 with land 3, 4 and 5.')
      : t('先跟主線升君主殿，偵查守軍再出兵。盾隊扛傷，弓隊集火，先穩定拿下 5 級地。','Follow the main quests and upgrade the palace. Scout first. Let shields take the hits and archers focus fire. Aim to clear land 5 consistently.')
    if(s==='s3'&&level===15)return t('台服官網建議校場 7 級、主隊 16 級再試 6 級地。若戰損高，先掃蕩 5 級地，17–18 級再試。','The Taiwan guide suggests drill ground 7 and team level 16 for land 6. If losses are high, sweep land 5 and retry at 17–18.')
    if(s==='s3'&&level<19)return t('玩家攻略建議 16–18 級可試 7 級地，台服官網建議等到 19 級。若打 6 級地還很吃力，先穩住兵力。','The player guide suggests land 7 at 16–18. The Taiwan guide suggests 19. Hold off if land 6 still drains your reserves.')
    if(level<18)return t('先挑好打的守軍。拿下 6 級地後，如果補兵跟不上，回頭掃蕩 5 級地。','Scout for a favorable matchup. If you cannot replace losses on land 6, sweep land 5.')
    if(target<9)return t('先在內城試高一級，再打外城。18 級開啟蕩寇後，遇到盾弓守軍可試盾騎，先集火弓兵。','Try the higher tier inside your city first. Once bandit hunts open at 18, consider shields and cavalry against shield–archer guards. Focus the archers.')
    if(target===9)return t('補足兵營、帶兵量與主力科技。10 級地可等二階兵解鎖再打，減少預備兵消耗。','Upgrade your barracks, troop capacity and core research. Wait for tier II troops before land 10 to conserve reserves.')
    if(target<12)return s==='s3'
      ? t('台服官網建議先開二階兵，34 級試 11 級地。若損兵過多，先掃蕩 10 級地，35–36 級再試。','The Taiwan guide suggests tier II troops and level 34 for land 11. If losses are high, sweep land 10 and retry at 35–36.')
      : t('補齊二階兵和主力科技。若挑戰 11 級地損兵過多，先掃蕩 10 級地再試。','Prepare tier II troops and core research. If land 11 costs too many troops, sweep land 10 before trying again.')
    return t('看戰報逐級推進。先確認兩隊都能持續補兵，再把稀有材料投入正式對戰陣容。','Advance one tier at a time. Check both teams can replace losses before investing rare materials in your PvP lineup.')
  }
  function progress(box,s){
    const {levels,compare}=seasons[s]
    const s3=s==='s3'
    const saved=Number(load(s,'level'))
    const initial=Number.isInteger(saved)&&saved>=1&&saved<=50?saved:18
    box.innerHTML=`<div class="opProgress"><div>
      <div class="opEstimate">
        <div class="opLevel"><label for="opLevel">${t('主隊等級','Team level')}</label>
          <div><button type="button" aria-label="${t('降低一級','Level down')}" data-delta="-1">−</button>
          <input id="opLevel" type="number" min="1" max="50" step="1" value="${initial}" inputmode="numeric" required>
          <button type="button" aria-label="${t('提高一級','Level up')}" data-delta="1">+</button></div>
        </div>
        <input type="range" min="1" max="50" value="${initial}" aria-label="${t('調整主隊等級','Adjust team level')}">
        <div id="opResult" role="status"></div>
      </div>
      <div class="opAdvice"><h3>${t('這階段怎麼打','What to do now')}</h3><p id="opHint"></p>
      <div class="opQuick"></div></div>
      </div>
      <div class="opTable"><table><caption>${t('打地等級對照','Land level reference')}<small>${t('表內數字為主隊等級','Numbers show team level')}</small></caption>
        <thead><tr><th>${t('目標','Target')}</th><th>${t('玩家建議','Player guide')}</th><th>${s3?t('台服官網','Taiwan guide'):t('玩家實測','Player test')}</th></tr></thead>
        <tbody>${levels.map((r,i)=>`<tr><th scope="row">${land(i+6)}</th><td>${r.join('–')}</td><td>${compare[i]??'—'}</td></tr>`).join('')}</tbody>
      </table>
      <small>${s3?t('官網提醒，25 級試 9 級地有失敗風險。打 11 級地前先解鎖二階兵。','The Taiwan guide warns land 9 is risky at 25. Unlock tier II troops for land 11.'):t('實測僅供參考，來自單一玩家的紀錄。破折號表示原表未列實測等級。','The last column shows one player’s results. Dashes mark unreported levels.')}</small></div></div>
      <details id="opDays" class="opDays"><summary>${t('每天打到幾級地？','Daily land targets')}</summary>
        <div>${[
          [t('第一天','Day 1'),t('1–8 級地','Land 1–8'),t('先穩刷 5 級地，睡前再試 8 級。','Secure land 5 first. Try 8 by the end of the day.')],
          [t('第二天','Day 2'),t('8–10 級地','Land 8–10'),t('補兵營與科技，等二階兵。','Upgrade barracks and research. Prepare tier II troops.')],
          [t('第三天','Day 3'),t('10–12 級地','Land 10–12'),t('資源留給兩隊，準備轉對戰。','Focus on two teams and prepare for PvP.')],
          [t('第四天起','Day 4+'),t('12–15 級地','Land 12–15'),t('依戰報逐級試，保留預備兵。','Check reports at each step and keep reserves.')],
        ].map(([day,goal,tip])=>`<div><b>${day} · ${goal}</b><small>${tip}</small></div>`).join('')}</div>
        <small>${t('依玩家進度表整理，可按自己的戰損放慢。','Based on the player guide’s schedule. Slow down if losses are high.')}</small>
      </details>
      <p class="opCaution">${t('以低戰損為優先。星數、技能、科技和守軍配置都會影響結果，補兵跟不上就降一級掃蕩。','Keep losses low. Stars, skills, research and defenders affect each fight. Sweep a lower tier if reserves run short.')}</p>`
    const field=box.querySelector('#opLevel'), slider=box.querySelector('[type=range]')
    const rows=box.querySelectorAll('tbody tr')
    const result=box.querySelector('#opResult'), hint=box.querySelector('#opHint'), quick=box.querySelector('.opQuick')
    function update(level){
      const invalid=!Number.isInteger(level)||level<1||level>50
      field.setAttribute('aria-invalid',String(invalid))
      for(const button of box.querySelectorAll('[data-delta]')){
        const nextLevel=level+Number(button.dataset.delta)
        button.disabled=!invalid&&(nextLevel<1||nextLevel>50)
      }
      const i=invalid?-1:levels.findLastIndex(r=>r[0]<=level)
      rows.forEach((row,n)=>row.classList.toggle('opActive',i===n))
      if(invalid){
        result.textContent=t('請輸入 1–50 的整數。','Enter a whole number from 1 to 50.')
        hint.textContent=quick.textContent=''
        return
      }
      slider.value=level
      const target=i+6, next=levels[i+1]
      const line=i<0?t('起步目標','Opening goals'):t('建議挑戰','Suggested target')
      const goal=i<0?t('1–5 級地','Land 1–5'):land(target)
      const later=next?t('下一階　','Next  ')+land(target+1)+' · '+lv(next.join('–')):t('已達原表最高目標','Top tier in the guide')
      result.innerHTML=`<small>${line}</small><strong>${goal}</strong><span>${later}</span>`
      hint.textContent=nextStep(s,level,target)
      quick.innerHTML=link(route(s,'bow'),t('首發盾弓','Starting teams')+' ›')+
        (level>=18?link(route(s,'ride'),t('轉騎選擇','Cavalry')+' ›'):link(route(s,'prep'),t('開服準備','Preparation')+' ›'))
    }
    function change(level){
      update(level)
      if(field.validity.valid)save(s,'level',String(level))
    }
    field.oninput=()=>change(field.valueAsNumber)
    slider.oninput=()=>{field.value=slider.value;change(slider.valueAsNumber)}
    for(const button of box.querySelectorAll('[data-delta]'))button.onclick=()=>{
      field.value=Math.max(1,Math.min(50,slider.valueAsNumber+Number(button.dataset.delta)))
      change(field.valueAsNumber)
    }
    update(initial)
  }
  function tasksFor(s){
    const s3=s==='s3'
    return [
      {name:['開服前','Before launch'], tasks:[
        ['rewards','領上季結算獎勵，核對星石與稀有材料的繼承規則。','Claim settlement rewards. Check which Star Stones and rare materials carry over.'],
        ['store',s3?'天相圖選祿存，優先換折扣技能經驗與徵募令。':'天相圖選武曲或祿存其一，優先換折扣技能經驗與徵募令。',
          s3?'Pick Lucun and prioritize discounted skill EXP and recruitment orders.':'Pick Wuqu or Lucun and prioritize discounted skill EXP and recruitment orders.'],
        ['pair','先組一盾一弓，預留兩隊的技能經驗。','Build a shield team and an archer team first. Set aside skill EXP for both.']
      ]},
      {name:['第一天','Day 1'],tasks:[
        ['quest','跟主線升君主殿和主力兵營。首戰先偵查，優先挑盾弓或雙弓守軍。','Follow the main quests and upgrade the palace and core barracks. Scout for shield–archer or double-archer guards.'],
        ...(s3?[
          ['beacon','能建四方館後先入盟，協建烽火臺賺貢獻，換木材與石料，優先把校場升到 7 級。','Join an alliance when the embassy opens. Help build beacons, trade contributions for wood and stone, and raise the drill ground to 7.'],
          ['materials','先拿木、石、黃金地。資源建築依序升石作坊、木工坊、磨坊、民居。','Favor wood, stone and gold. Upgrade the stone workshop, lumber mill, mill and homes in that order.'],
          ['daily','完成日常和主城陳情。預算足夠可買 3 次屯田令，在最高級地屯田。','Finish daily tasks and city requests. If affordable, buy farming orders three times and farm your highest land.']
        ]:[
          ['materials','先補當前升建築缺的資源，把科技集中給主力。','Farm what your next upgrade needs. Focus research on your main teams.']
        ]),
        ['swap','18 級開蕩寇後看戰報，再決定是否改為盾騎。','Review reports after bandit hunts open at level 18 before switching to shields and cavalry.'],
        ['night','睡前用剩餘體力掃蕩，在最高級內城地屯田。缺兵時優先補糧。','Use remaining stamina to sweep before logging off. Farm your best inner tile and favor food if reserves run low.']
      ]},
      {name:['第二天起','Day 2 onward'],tasks:[
        ...(s3?[
          ['bandit','領破賊平寇掛機獎勵，補武將技能經驗。','Claim idle bandit rewards for skill EXP.'],
          ['research','資源足夠再升君主殿、校場至 10 級。研學館升到 2 級，先研究主力輸出再補盾防。','If resources allow, raise palace and drill ground to 10 and the academy to 2. Research damage for your main unit, then shield defense.']
        ]:[]),
        ['t2','補兵營和帶兵量，等二階兵與主力科技到位再挑戰 10 級地。','Upgrade barracks and troop capacity. Prepare tier II troops and core research before taking on land 10.'],
        ['pvp','第三天起逐步轉對戰陣容，至少保留一隊能低損打地。','From day 3, shift toward PvP and keep one low-loss land team.'],
        ['late','第四天後依戰報逐級試 13–15 級地，留足預備兵。','From day 4 onward, try land 13–15 one at a time as reports allow. Keep troops in reserve.']
      ]}
    ]
  }
  function checklist(box,s){
    const groups=tasksFor(s)
    const checked=new Set((load(s,'tasks')||'').split(','))
    box.innerHTML=`<div class="opMeter"><strong id="opCount" role="status"></strong><progress value="0" aria-labelledby="opCount"></progress>
      <button type="button" id="opClear">${t('重設本季','Reset season')}</button></div>
      <p class="opSub">${t('清單依賽季儲存在這台裝置。換齊清單中的商店物品預估需 4,600 積分，實際價格看當季商店。','Progress is saved per season on this device. The listed shop items cost about 4,600 points. Check current prices.')}</p>
      <div class="opTasks">${groups.map((g,i)=>`<div><h3>${label(g.name)}</h3>${g.tasks.map(([id,zh,eng])=>`<label><input type="checkbox" value="${id}" ${checked.has(id)?'checked':''}><span>${t(zh,eng)}</span></label>`).join('')}
        ${i===0?`<div class="opQuick">${link(route(s,'shield'),t('首發盾隊','Shield teams')+' ›')}${link(route(s,'bow'),t('首發弓隊','Archer teams')+' ›')}</div>`:''}
        ${i===2?`<div class="opQuick">${link('#jobs',t('典籍天職','Professions')+' ›')}${link('#talent',t('天賦配點','Talents')+' ›')}</div>`:''}</div>`).join('')}</div>
      ${s==='s3'?`<p class="opCaution">${t('台服 S3 官網提醒，開局 48 小時內主動攻擊其他玩家會立即失去新手保護。','The Taiwan S3 guide warns that attacking another player in the first 48 hours ends beginner protection immediately.')}</p>`:''}`
    const items=[...box.querySelectorAll('input')]
    const meter=box.querySelector('progress'),clear=box.querySelector('#opClear')
    meter.max=items.length
    function sync(persist){
      const done=items.filter(item=>item.checked)
      box.querySelector('#opCount').textContent=t('完成 ','Done ')+done.length+' / '+items.length
      clear.disabled=!done.length
      meter.value=done.length
      if(persist)save(s,'tasks',done.map(item=>item.value).join(','))
    }
    for(const item of items)item.onchange=()=>sync(true)
    clear.onclick=()=>{
      if(!confirm(s.toUpperCase()+t(' 的清單要全部取消勾選嗎？',' · Uncheck every task in this season?')))return
      items.forEach(item=>item.checked=false)
      sync(true)
    }
    sync(false)
  }
  const sources={player:['玩家攻略','Player guide'],official:['台服官網','Taiwan guide'],both:['玩家・台服官網','Player + Taiwan guide']}
  function teamCard(team,selected,season){
    const members=team.ids.map(id=>generals.get(id))
    const skillOrder=team.skills?.map(order=>order.replaceAll('>',' → ').replaceAll('+',' + '))
    const skillNotes=skillOrder?members.map((h,j)=>{
      const skill=n=>h.skills[Number(n)-1][+en]
      const names=team.skills[j].split('>').map(group=>group.split('+').map(n=>skill(n)).join(' + ')).join(' → ')
      return `<p><b>${general(h)}</b>　${names}</p>`
    }).join(''):''
    return `<article class="opTeam${selected?' opSelected':''}"><header><h3>${label(team.name)}</h3><small>${label(sources[team.source])}</small></header>
      <div class="opTrio">${members.map((h,j)=>`<a href="#heroes-${h.id}" data-hero="${h.id}">
        <div><img src="/heroes/portrait/${h.id}.png" alt="" loading="lazy">
        ${j===0?`<span>${t('主將','Lead')}</span>`:''}</div>
        <strong>${general(h)}</strong>${skillOrder?`<small>${skillOrder[j]}</small>`:''}</a>`).join('')}</div>
      <p>${label(team.note)}</p>
      ${season==='s3'?appointmentGuide.lineupLink(team.ids):''}
      ${skillOrder?`<details id="opSkills-${team.ids.join('-')}"><summary>${t('查看技能順序','Show skills')} · ${label(sources[team.source==='official'?'official':'player'])}</summary>
        ${skillNotes}
        ${team.source==='both'?`<p>${t('台服官網另建議龐統第 1、2 技均升。','The Taiwan guide suggests leveling Pang Tong’s skills 1 and 2 evenly.')}</p>`:''}
      </details>`:''}</article>`
  }
  function lineups(box,s,p,index){
    const teams=openingTeams[s][p]
    const advice={
      bow:t('帶龐統並解鎖第 2 技後，主將智力須全隊最高，施放主動技時才有機會暴擊。換裝後再核對一次。','With Pang Tong’s skill 2 unlocked, the lead needs the highest INT for active skills to have a chance to crit. Recheck after changing gear.'),
      ride:t('18 級後可評估改用盾騎，遇到盾弓守軍先集火弓隊。若連續損兵，繼續用原本的盾弓。','Consider shields and cavalry from level 18. Focus enemy archers first. Stick to shields and archers if casualties rise.'),
      shield:t('開局先讓盾隊接敵，弓隊留在後方。技能經驗有限時，盾隊先補防禦，弓隊先補輸出。','Engage with shields and keep archers behind them. Prioritize defense for shields and damage for archers.')
    }
    const ordered=teams.map((team,i)=>teamCard(team,i+1===index,s))
    if(ordered[index-1])ordered.unshift(...ordered.splice(index-1,1))
    box.innerHTML=`<nav class="opArms" aria-label="${t('選擇兵種','Choose a troop type')}">${['shield','bow','ride'].map(k=>link(route(s,k),
      `<img src="/heroes/mark/${arms[k][2]}.png" alt="">${label(arms[k])} <small>${openingTeams[s][k].length}</small>`,p===k)).join('')}</nav>
      <p class="opSub">${advice[p]}</p>
      ${teams.some(team=>team.skills)?`<small class="opKey">${t('技能優先序　1 主動技、2 被動一（15 級）、3 被動二（25 級）。＋ 表示均升，→ 表示先後。','Priority · 1 active, 2 first passive (Lv. 15), 3 second passive (Lv. 25). + means level evenly, → means then.')}</small>`:''}
      <div class="opCards">${ordered.join('')}</div>
      <p class="opCaution">${t('標籤標示配隊出處。主副將位置與打法短評為本站建議，點武將可查技能與兵書。','Labels identify lineup sources. Lead positions and tactics are our suggestions. Select a general for skills and books.')}</p>`
  }
  function searchIndex(add){
    for(const s of Object.keys(seasons)){
      const name=s.toUpperCase()+' '+label(seasons[s].title)
      const keywords=s+'開荒 '+seasons[s].title.join(' ')+' 開荒 玩家攻略 season start player guide'
      add(name+' · '+label(titles.land),route(s,'land'),keywords+' 等級 主隊 掃蕩 進度 低戰損 盾騎 第一天 第二天 第三天 第四天 1級地 2級地 3級地 4級地 5級地 land level daily '+seasons[s].levels.map((_,i)=>(6+i)+'級地').join(' '),'打地進度 Land levels '+s)
      add(name+' · '+label(titles.prep),route(s,'prep'),keywords+' 開服前 事前須知 賽季商店 4600 checklist '+tasksFor(s).flatMap(g=>g.tasks.flat()).join(' '),'準備清單 preparation '+s)
      for(const [p,teams] of Object.entries(openingTeams[s])){
        const tag=keywords+' 配隊 陣容 starter teams '+arms[p].join(' ')+(p==='ride'?' 18級轉騎 盾騎':' 首發')
        teams.forEach((team,i)=>{
          const roster=team.ids.map(id=>generals.get(id))
          const names=roster.flatMap(h=>[h.name,h.en,...h.aliases]).join(' ')
          add(s.toUpperCase()+' '+label(titles.bow)+' · '+label(team.name)+'　'+roster.map(general).join(t('、',', ')),route(s,p)+'-'+(i+1),
            tag+' '+team.note.join(' '),team.name.join(' ')+' '+names+' '+roster.map(h=>h.name).join(''))
        })
      }
    }
  }
  return {show,searchIndex}
})()
