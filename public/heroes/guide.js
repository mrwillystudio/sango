// Game cards and per-general stats. Only the small catalogue loads with the home page.
const heroGuide = (() => {
  const root = document.getElementById('heroes')
  const list = heroCatalog.items
  const base = '/heroes/'
  const lookupById = new Map(list.map(h => [String(h.id), h]))
  const lookupByName = new Map(list.map(h => [h.name,h]))
  const camps = {蜀:['shu','Shu'], 魏:['wei','Wei'], 吳:['wu','Wu'], 群:['qun','Qun']}
  const arms = {盾:['dun','Shield'], 弓:['gong','Archer'], 騎:['qi','Cavalry']}
  const traits = {武力:'STR',統率:'CMD',智力:'INT'}
  const tiers = {君主級:'Ruler',一階:'Tier I',二階:'Tier II',稀有:'Rare'}
  const seasonNumber = {'漢魏爭鋒':'S3','群英並起':'S4'}
  const scenarios = {'漢魏爭鋒':'Han–Wei Clash','群英並起':'Rise of Heroes'}
  const filters = {camp:'',arm:'',season:'',query:''}

  let loaded, cached, lastCard, backY, profile
  const t = (zh,eng) => en ? eng : zh
  const byId = id => document.getElementById(id)
  const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const grade = h => h.grades[h.unit]
  const unitName = u => t(u+'兵',arms[u][1])
  const title = h => t(h.name,h.en)
  const photo = id => base+'portrait/'+id+'.png'
  const badge = (name,alt='') => `<img alt="${alt}" src="${base}mark/${name}.png">`
  // Compare release order, not absolute season numbers, between the two versions.
  const waves = [
    [5,'虎步中原','March on the Central Plains',[1014,1063],'821077619385565845'],
    [6,'披甲執銳','Armed for Battle',[1035,1073],'835953602815068711'],
    [7,'風起潮湧','Rising Tides',[1075],'852282710310258417'],
    [8,'群英並起・煥新版','Rise of Heroes · Revisited',[1076,1077],'870375423639290395']
  ]
  const waveOf = h => waves.find(w=>w[3].includes(h.id))
  const nextLabel=h=>waveOf(h)?t('推估 S','Est. S')+waveOf(h)[0]:t('台服待確認','Unconfirmed')
  const article = id => `<a href="https://www.taptap.cn/moment/${id}" target="_blank" rel="noopener">${t('陸服公告','CN post')} ↗</a>`
  function forecast(h) {
    const wave=waveOf(h)
    let body=wave? t('若台服沿用陸服劇本順序，推估在 S'+wave[0]+'「'+wave[1]+'」登場。','Projected for S'+wave[0]+' · '+wave[2]+' if Taiwan follows the mainland release order.')+' '+article(wave[4]):
      h.id===1074?t('袁紹是陸服「風起潮湧」年度武將。台服登場時間和取得方式未定。','Yuan Shao appeared as an annual general in Rising Tides. His Taiwan release and acquisition method are unconfirmed.')+' '+article(waves[2][4]):
      t('尚無台服登場依據。','No confirmed release information for Taiwan.')
    return `<p class="hNotice">${body} ${t('預覽數值可能調整，未列出的升星效果仍待確認。','Preview values may change. Unlisted star bonuses are unconfirmed.')}</p>`
  }
  function nextSeasons() {
    return `<div class="wavePanel"><strong>${t('S5 以後 · 台服推估','Taiwan projections · S5 onward')}</strong>
      <p>${t('以 S3 漢魏爭鋒、S4 群英並起為基準，依陸服劇本順序與繁中自選箱新增名單推估。台服尚未公告，後續順序可能變動。','Based on the mainland scenario order and Traditional Chinese selection-chest rosters after S3 and S4. These are projections, not a confirmed Taiwan schedule.')}</p>
      ${waves.map(([n,zh,eng,ids,post])=>`<div class="wave"><b>${t('估 S','Est. S')}${n}</b><span>${t(zh,eng)}</span>
        <div>${ids.map(i=>`<a href="#heroes-${i}">${title(lookupById.get(String(i)))}</a>`).join(' · ')}</div>${article(post)}</div>`).join('')}
      <details><summary>${t('年度武將與其他預告','Annual general & other previews')}</summary>
      <p><a href="#heroes-1074">${t('袁紹','Yuan Shao')}</a> · ${t('陸服「風起潮湧」年度武將，台服時間與取得方式待確認。','Annual general in Rising Tides. Taiwan release and acquisition method unknown.')} ${article(waves[2][4])}</p>
      <p>${t('夏侯惇 · 陸服預告為魏國騎將，暫不推定台服季別與係數。','Xiahou Dun · Wei cavalry in the latest mainland preview. No Taiwan season or stats confirmed.')} ${article('883789442999914326')}</p>
      </details></div>`
  }
  function switchForecast(on) {
    filters.query=filters.arm=filters.camp=''
    filters.season=on?'pending':''
    lastCard=null
    drawList()
  }


  const availability = h => !h.season ? nextLabel(h) :
    scenarios[h.season] ? seasonNumber[h.season]+' · '+t(h.season,scenarios[h.season]) : h.season
  const allWords = h => [h.name,h.en,h.en.replaceAll(' ',''),...h.aliases,h.camp,camps[h.camp][1],h.unit+'兵',
    arms[h.unit][1],h.ft,traits[h.ft],h.season,!h.season ? nextLabel(h)+' '+(waveOf(h)||[]).slice(1,3).join(' '):'',h.season&&scenarios[h.season]?'EX '+seasonNumber[h.season]+' '+scenarios[h.season]:'',
    h.tier,tiers[h.tier],...h.tags,...h.tagsEn,...h.skills.flat()].join(' ')

  function searchIndex(add) {
    add(t('台服後續賽季推估','Upcoming season forecasts'),'#heroes-next','S5 S6 S7 S8 夏侯惇 新武將 預測 推估 陸服 新賽季 '+waves.flat().join(' '))
    for(const h of list) {
      add(t('武將','General')+' · '+title(h)+'　'+availability(h),'#heroes-'+h.id,allWords(h),
          [h.name,h.en,...h.aliases].join(' '))
    }
  }
  function linkLineup(team,roster) {
    const present = roster.split(' ').map(n=>lookupByName.get(n)).filter(Boolean)
    if(!present.length)return
    const links=document.createElement('div')
    links.className='lineupProfiles'
    links.innerHTML=present.map(h=>`<a href="#heroes-${h.id}"><img src="${photo(h.id)}" alt="" loading="lazy">${title(h)} ›</a>`).join('')
    team.append(links)
  }
  function card(h,large=false) {
    const series = seasonNumber[h.season] || h.season || (waveOf(h)?nextLabel(h):'?')
    return `<div class="hArt ${h.tier==='稀有'?'hRare':''}">
      <img class="hPicture" width="184" height="294" src="${photo(h.id)}" alt="" ${large?'fetchpriority="high"':'loading="lazy"'} decoding="async">
      <span class="hFlags">${badge(camps[h.camp][0],t(h.camp,camps[h.camp][1]))}
        <span class="hSeason ${series==='S1'?'hS1':''}">${series}</span>
      </span>
      <span class="hArm">${badge(arms[h.unit][0])}${unitName(h.unit)} <strong>${grade(h)}</strong></span>
      <span class="hLabel"><strong>${h.name}</strong><span>${h.en}</span></span>
    </div>`
  }
  function choices(key,name,options) {
    return `<div class="hOptions" role="group" aria-label="${name}"><span>${name}</span>${Object.entries(options).map(([v,body])=>
      `<button type="button" data-filter="${key}" data-value="${v}" aria-pressed="${filters[key]===v}">${body}</button>`).join('')}</div>`
  }
  function drawList() {
    const all=t('全部','All')
    const seasonOptions = [
      ['',t('台服已確認','Confirmed in TW')],['S1',t('S1 首發','S1 debut')],
      ['until2',t('S2 可用（含 S1）','Available by S2')],['S2',t('S2 新增','New in S2')],
      ['漢魏爭鋒','S3 · '+t('漢魏爭鋒',scenarios['漢魏爭鋒'])],['群英並起','S4 · '+t('群英並起',scenarios['群英並起'])],
      ['pending',t('後續推估與待確認','Forecasts & previews')]]
    root.innerHTML=`<div class="hTitle"><h1>${t('武將介紹','General Archive')}</h1>
      <div class="hTitleActions"><small id="heroCount" role="status"></small>
       <a class="forecastNav" href="${filters.season==='pending'?'#heroes':'#heroes-next'}">${filters.season==='pending'?t('‹ 台服圖鑑','‹ TW roster'):t('S5–S8 推估 ›','S5–S8 forecast ›')}</a></div></div>
      <div class="hFilters">
        <div class="hQuery"><input type="search" id="heroQuery" aria-label="${t('搜尋武將','Search generals')}" autocomplete="off" placeholder="${t('武將名、技能或專武…','Name, skill or weapon…')}">
        <select id="heroSeason" aria-label="${t('登場賽季','Season')}">${seasonOptions.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select>
        <button type="button" id="heroReset">${t('重設','Reset')}</button></div>
        <div class="hChips">
          ${choices('camp',t('陣營','Faction'),{'':all,...Object.fromEntries(Object.entries(camps).map(([k,[id,lat]])=>[k,badge(id)+t(k,lat)]))})}
          ${choices('arm',t('兵種','Unit'),{'':all,...Object.fromEntries(Object.entries(arms).map(([k,[id]])=>[k,badge(id)+unitName(k)]))})}
        </div>
      </div>
      <div id="heroResults"></div>
      <details class="hOrigin"><summary>${t('登場賽季與資料說明','Release dates & sources')}</summary>
       <p>${t('按最高兵種適性分類。台服 S1 收錄 64 位，S2 新增司馬懿、龐統。S3 漢魏爭鋒新增姜維、張春華，S4 群英並起新增大喬、孫策。EX 表示逐鹿劇本，並非每個卡池都能取得。','Grouped by highest troop aptitude. S1 has 64 generals. Sima Yi and Pang Tong debuted in S2. Later scenarios are listed separately as EX. Availability varies by banner.')}</p>
       ${sources()}
      </details>`
    const input=byId('heroQuery'), season=byId('heroSeason')
    input.value=filters.query
    season.value=filters.season
    input.oninput=()=>{filters.query=input.value;renderResults()}
    season.onchange=()=>{filters.season=season.value;history.replaceState(null,'',season.value==='pending'?'#heroes-next':'#heroes');drawList();byId('heroSeason').focus({preventScroll:true})}
    byId('heroReset').onclick=reset
    root.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
      filters[b.dataset.filter]=b.dataset.value
      b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))
      renderResults()
    })
    renderResults()
  }
  function reset() {
    if(location.hash==='#heroes-next')history.replaceState(null,'','#heroes')
    for(const key of Object.keys(filters))filters[key]=''
    drawList()
    byId('heroQuery').focus({preventScroll:true})
  }
  function renderResults() {
    const {season,camp,arm,query}=filters, pending=season==='pending'
    const words=wordsIn(query)
    const matches=list.filter(h=>
      (pending ? !h.season : season==='until2' ? ['S1','S2'].includes(h.season) : season ? h.season===season : !!h.season) &&
      (!camp||camp===h.camp) && (!arm||arm===h.unit) && words.every(w=>normalize(allWords(h)).includes(w)))
    const note = pending ? nextSeasons() : ''
    if(pending)matches.sort((a,b)=>(waveOf(a)?.[0]??9)-(waveOf(b)?.[0]??9))
    byId('heroCount').textContent=matches.length+t(' 位武將',' generals')
    const grid = matches.map(h=>`<a class="hTile" id="tile-${h.id}" href="#heroes-${h.id}" data-hero="${h.id}" aria-label="${esc([h.name,h.en,t(h.camp,camps[h.camp][1]),unitName(h.unit),grade(h),availability(h)].join(' · '))}">${card(h)}</a>`).join('')
    const outside=words.length&&list.some(h=>!h.season&&words.every(w=>normalize(allWords(h)).includes(w)))
    byId('heroResults').innerHTML=note+(matches.length?`<div class="hGrid">${grid}</div>`:
      `<div class="hEmpty"><p>${outside&&!pending?t('符合的武將尚未確認在台服登場。','A matching general is not confirmed in Taiwan.'):t('沒有符合條件的武將。','No matching generals.')}</p><button type="button" id="broaden">${outside&&!pending?t('查看待確認武將','Show unconfirmed'):t('清除篩選','Clear filters')}</button></div>`)+
      (pending&&!camp&&!arm&&!words.length?`<details class="hOrigin"><summary>${t('其他卡面 · 尚無對應武將資料','Other portraits without matching records')} (${heroCatalog.extras.length})</summary>
       <p>${t('這些立繪沒有對應的台服武將條目。數字為圖片編號，暫不推定姓名、兵種與技能。','The numbers identify art assets only. There is no matching Taiwan roster entry.')}</p>
       <div class="hGrid">${heroCatalog.extras.map(id=>`<figure><img src="${photo(id)}" alt="" loading="lazy"><figcaption>${id}</figcaption></figure>`).join('')}</div></details>`:'')
    if(byId('broaden'))byId('broaden').onclick=()=>{
      if(outside&&!pending){
        filters.season='pending'
        filters.camp=filters.arm=''
        location.hash='heroes-next'
      }else reset()
    }
  }
  function sources() {
    return `<div class="hSources">${[
      ['https://str.uj.com.tw/news-content.php?news=11616&class=02','台服招募公告','TW recruitment'],
      ['https://str.uj.com.tw/guide.php?class=192&id=971','武將養成','Skill unlocks'],
      ['https://str.uj.com.tw/guide.php?class=194&id=986','凌空對決','S2'],
      ['https://str.uj.com.tw/guide.php?class=195&id=1002','漢魏爭鋒','Han–Wei Clash'],
      ['https://str.uj.com.tw/guide.php?class=196&id=1009','群英並起','Rise of Heroes']
    ].map(([url,zh,english])=>`<a href="${url}" target="_blank" rel="noopener">${t(zh,english)} ↗</a>`).join('')}</div>`
  }
  root.addEventListener('click',e=>{
    const link=e.target.closest('[data-hero]')
    if(link&&!e.ctrlKey&&!e.metaKey){lastCard=link.dataset.hero;backY=window.scrollY}
  })
  function restore(){
    if(!lastCard)return
    const link=root.querySelector('[data-hero="'+lastCard+'"]')
    lastCard=null
    if(link){link.focus({preventScroll:true});window.scrollTo(0,backY)}
  }

  const experience=[0,400,1000,1900,3100,4600,6400,8500,10900,13600]
  const bookCost=[0,10,10,20,20,30],weaponCost=[0,1,1,2,2,3]
  const fixed=s=>s.slot==='5'||s.slot==='6'
  const last=s=>fixed(s)?0:(s.slot==='4'||s.slot==='w'?5:9)
  const term=(s,i)=>last(s)===9?t((i+1)+' 級','Lv. '+(i+1)):i+t(' 星','★')
  const area=s=>s.slot==='w'?'weapon':'skill'
  const typeName=s=>({
    1:t('主動','Active'),2:t('被動','Passive'),3:t('被動','Passive'),4:t('兵書覺醒','Awakening'),
    5:t('滿階效果','Max-tier effect'),6:t('附加效果','Extra effect'),w:t('專武','Weapon')
  })[s.slot]
  function unlock(s,h) {
    if(s.slot==='1')return t('初始習得','Available from the start')
    if(['2','3'].includes(s.slot))return t('武將 '+(s.slot==='2'?15:25)+' 級解鎖','Unlocks at general Lv. '+(s.slot==='2'?15:25))
    if(s.slot==='4')return t('第四技 · 消耗 1 本'+h.name+'兵書解鎖','Skill 4 · Requires 1 '+h.en+' skill book')
    if(s.slot==='w')return t('啟用專武後生效 · 圖紙升級','Activate the weapon and upgrade with blueprints')
    if(s.slot==='5')return t('兵書 5 星後生效','Activates at 5★ skill book')
    if(s.id===24701)return t('兵書 3 星後生效','Activates at 3★ skill book')
    return t('解鎖條件待確認','Unlock requirement unconfirmed')
  }
  const precision=n=>Math.round(n*10000)/10000
  function at(param,index) {
    const [,curve,,,rank,bonus]=param
    return precision((curve[index]??curve[0])+(rank&&profile.stars>=rank?bonus:0))
  }
  function valueText(param,index) {
    return at(param,index)+(param[0]?'%':'')
  }
  function skillText(s,index) {
    let i=0
    return esc(s.text[+en]).replaceAll('%s',()=>{
      const param=s.params[i++]
      return `<b class="${param[4]&&profile.stars>=param[4]?'hBoost':''}">${valueText(param,index)}</b>`
    })
  }
  function levelSelect(s,i) {
    if(!last(s))return ''
    return `<select aria-label="${esc(s.name[+en]+t(' 等級',' level'))}" data-level="${s.id}">${Array.from({length:last(s)+1},(_,j)=>
      `<option value="${j}" ${j===i?'selected':''}>${term(s,j)}</option>`).join('')}</select>`
  }
  function table(s,current) {
    const columns=s.params.filter(x=>x[1].length>1)
    const cost=s.slot==='w'?weaponCost:s.slot==='4'?bookCost:experience
    const costLabel=cost===bookCost?t('殘卷','Fragments'):cost===weaponCost?t('圖紙','Prints'):t('經驗','EXP')
    const rows=cost.map((amount,i)=>{
      const cells=columns.map(param=>{
        const delta=i?precision(at(param,i)-at(param,i-1)):null
        return `<td>${valueText(param,i)}${delta?
          `<span class="hDelta">${delta>0?'+':''}${delta}${param[0]?t(' 點',' pp'):''}</span>`:'<span class="hFaint">—</span>'}</td>`
      }).join('')
      return `<tr class="${i===current?'hPicked':''}"><th scope="row"><button type="button" aria-pressed="${i===current}" data-step="${i}">${term(s,i)}</button></th>${cells}<td>${i===0&&cost===bookCost?t('兵書 ×1','1 book'):amount?amount.toLocaleString('en-US'):'—'}</td></tr>`
    }).join('')
    return `<div class="hTable" tabindex="0" role="region" aria-label="${esc(s.name[+en])}">
      <table><thead><tr><th scope="col">${cost===experience?t('等級','Level'):t('星級','Stars')}</th>
      ${columns.map(c=>`<th scope="col">${esc(c[en?3:2])}</th>`).join('')}<th scope="col">${costLabel}</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
      <p class="hFine">${t('點選等級可預覽效果。下方小字是比前一級的變化，「點」表示百分點。消耗按單次升級計。','Select a row to preview a level. Small figures show the change from the previous level. pp = percentage points. Costs are per upgrade.')}</p>`
  }
  function starNote(s) {
    const params=s.params.filter(p=>p[4])
    if(!params.length)return ''
    return [...new Set(params.map(p=>p[4]))].map(rank=>{
      const applied=profile.stars>=rank
      const lines=params.filter(p=>p[4]===rank).map(p=>{
        const label=esc(p[en?3:2]), suffix=p[0]?'%':''
        if(p[1].length===1)return label+' '+p[1][0]+suffix+' → '+precision(p[1][0]+p[5])+suffix
        return label+' +'+p[5]+(p[0]?t(' 百分點',' pp'):'')
      })
      if(!lines.length)return ''
      return `<div class="hStarLine ${applied?'active':''}">${t('武將 '+rank+' 星','General '+rank+'★')} · ${lines.join(t('、',', '))} ${applied?t('（已計入）','(included)'):''}</div>`
    }).join('')
  }
  function skillCard(h,s) {
    const current=profile.levels[s.id]??last(s)
    const awake=s.slot==='4'
    const estimate=s.id===2026?t('戰鷹普攻係數為換算推估，仍待實機核對。','The eagle attack multiplier is an estimate pending in-game verification.'):s.id===20351?t('治療係數與上限為換算推估，仍待實機核對。','The healing multiplier and cap are estimates pending in-game verification.'):''
    return `<article id="ability-${s.id}" class="hSkill ${awake?'awakening':''}" data-ability="${s.id}">
      <div class="hSHeading">
        <img class="${area(s)}" src="${base}${area(s)}/${s.icon}.png" alt="">
        <div><h3><span>${fixed(s)||s.slot==='w'?'':s.slot+' · '}${typeName(s)}</span>${esc(s.name[+en])}</h3>
        <small>${unlock(s,h)}</small></div>${levelSelect(s,current)}
      </div>
      <p class="hDesc">${skillText(s,current)}</p>
      ${estimate?`<p class="hFine">${estimate}</p>`:''}
      ${starNote(s)}
      ${!fixed(s)?`<details class="hLevels" ${profile.open.has(s.id)?'open':''}>
        <summary>${last(s)===9?t('逐級係數與消耗','Level stats & costs'):t('逐星係數與消耗','Star stats & costs')}<span>${last(s)===9?t('1–10 級','Lv. 1–10'):t('0–5 星','0–5★')}</span></summary>
        ${table(s,current)}</details>`:''}
    </article>`
  }
  function grades(h) {
    return Object.keys(arms).map(u=>`<span class="${u===h.unit?'best':''}">${badge(arms[u][0])}${unitName(u)} <b>${h.grades[u]}</b></span>`).join('')
  }
  function renderProfile(h,skills) {
    const fourth=skills.find(s=>s.slot==='4')
    const side=`<div class="hBio">
       ${card(h,true)}
       <div class="hStats">
        <div class="hMeta">${t(h.camp+' · '+h.tier,camps[h.camp][1]+' · '+tiers[h.tier])} · ${t(h.ft,traits[h.ft])}</div>
        <div class="hGrades">${grades(h)}</div>
        <p class="hTags">${(en?h.tagsEn:h.tags).map(esc).join(' · ')}</p>
       </div>
      </div>`
    const starLabel=t('武將星級','General stars')
    const controls=`<div class="hControls">
        <label>${starLabel}<select id="heroStars">${[0,1,2,3,4,5].map(i=>`<option value="${i}" ${i===profile.stars?'selected':''}>${i}★</option>`).join('')}</select></label>
        <button type="button" id="entryLevels">${t('初始值','Base levels')}</button>
        <button type="button" id="maxLevels">${t('技能滿級','Max skills')}</button>
      </div>
      <div class="hManual">${t('武將星級與兵書星級分開計算。數值為技能面板係數，實戰另受屬性與觸發條件影響。','General stars are separate from book stars. Panel values exclude battle conditions and attribute scaling.')}</div>`
    const nav=`<div class="hProfileNav"><a href="${h.season?'#heroes':'#heroes-next'}">‹ ${h.season?t('武將介紹','General Archive'):t('後續推估','Forecasts')}</a>
        <button id="shareHero" type="button">${t('複製武將連結','Copy link')}</button></div>`
    root.innerHTML=`${nav}<div class="hDetails"><aside>${side}
      ${!h.incomplete?`<div class="hBookTip"><small>${t('第四技 · 兵書覺醒','Skill 4 · Awakening')}</small>
          <strong>${esc(fourth.name[+en])}</strong>
          <p>${t('取得 1 本'+h.name+'兵書啟用。重複的兵書會分解成殘卷，升至 5 星共需 90 殘卷。','Unlock with 1 '+h.en+' skill book. Duplicates give fragments. Reaching 5★ costs 90 fragments.')}</p>
          <button id="toBook" type="button">${t('查看覺醒效果 ↓','View awakening ↓')}</button></div>`:''}
      </aside>
      <div class="hRight">
        <div class="hTitle"><h1>${esc(title(h))}</h1><span class="hRelease">${availability(h)}</span></div>
        ${!h.season?forecast(h):''}
        ${h.incomplete?`<p class="hNotice">${t('部分技能說明與武將名稱不符，暫只列出技能名稱，不引用係數。','Some descriptions reference another general. Only skill names are shown until verified.')}</p>
          <div class="hPreviewNames">${skills.map(s=>`<p>${typeName(s)} · ${esc(s.name[+en])}</p>`).join('')}</div>`:
          controls+'<div id="hSkillList"></div>'}
        <details class="hOrigin"><summary>${t('數值與解鎖說明','About these figures')}</summary>
        <p>${t('依台服遊戲資料整理，預設顯示武將 0 星與技能滿級。前三技用技能經驗升級，兵書覺醒從 0 星起算。專武獨立列出。武將升星加成會計入對應欄位，固定條件只列在效果說明中。','Compiled from TW game data. Default view uses a 0★ general and max skills. Skills 1–3 use skill EXP. Book awakening starts at 0★. Weapon upgrades are separate. Fixed conditions appear in the effect text.')}</p>
        ${sources()}</details>
      </div></div>`
    byId('shareHero').onclick=async e=>{
      const b=e.currentTarget
      try{await navigator.clipboard.writeText(location.href);b.textContent=t('已複製','Copied')}
      catch{b.textContent=t('請複製網址列連結','Copy from the address bar')}
    }
    if(h.incomplete)return
    const host=byId('hSkillList')
    function renderAll(){host.innerHTML=skills.map(s=>skillCard(h,s)).join('')}
    function remember(){profile.open=new Set([...host.querySelectorAll('details[open]')].map(el=>Number(el.closest('article').dataset.ability)))}
    function selectLevel(s,value,source){
      remember()
      const item=byId('ability-'+s.id)
      const oldTop=source?.getBoundingClientRect().top
      const scroll=item.querySelector('.hTable')?.scrollLeft
      profile.levels[s.id]=value
      item.outerHTML=skillCard(h,s)
      const next=byId('ability-'+s.id)
      next.querySelector('.hTable').scrollLeft=scroll||0
      const focus=source?.matches('select')?next.querySelector('select'):next.querySelector('[data-step="'+value+'"]')
      if(focus){focus.focus({preventScroll:true});if(oldTop!=null)window.scrollBy(0,focus.getBoundingClientRect().top-oldTop)}
    }
    renderAll()
    host.addEventListener('toggle',remember,true)
    host.onchange=e=>{
      const id=Number(e.target.dataset.level)
      if(id)selectLevel(skills.find(s=>s.id===id),Number(e.target.value),e.target)
    }
    host.onclick=e=>{
      const row=e.target.closest('tbody tr')
      if(!row)return
      const id=Number(row.closest('article').dataset.ability), b=row.querySelector('button')
      selectLevel(skills.find(s=>s.id===id),Number(b.dataset.step),b)
    }
    byId('heroStars').onchange=e=>{remember();profile.stars=Number(e.target.value);renderAll()}
    byId('entryLevels').onclick=()=>{remember();for(const s of skills)profile.levels[s.id]=0;renderAll()}
    byId('maxLevels').onclick=()=>{remember();profile.levels={};renderAll()}
    byId('toBook').onclick=()=>{
      const target=byId('ability-'+fourth.id),d=target.querySelector('details')
      d.open=true
      target.scrollIntoView({block:'start'})
      d.querySelector('summary').focus({preventScroll:true})
    }
  }
  function getSkills(){
    if(!loaded)loaded=fetch(base+'details.json').then(res=>{
      if(!res.ok)throw Error('Unavailable')
      return res.json()
    }).catch(err=>{loaded=undefined;throw err})
    return loaded
  }
  function show(id) {
    const h=lookupById.get(id)
    if(!h){if((id==='next')!==(filters.season==='pending'))switchForecast(id==='next');else drawList();return}
    if(!profile||profile.id!==h.id)profile={id:h.id,stars:0,levels:{},open:new Set()}
    document.title=title(h)+' · '+t('武將介紹｜九州攻略誌','General Archive | Nine Provinces')
    if(cached){renderProfile(h,cached[id]);return}
    const path=location.hash
    root.innerHTML=`<p role="status">${t('讀取技能資料…','Loading skills…')}</p>`
    getSkills().then(data=>{
      cached=data
      if(location.hash===path)renderProfile(h,data[id])
    }).catch(err=>{
      if(location.hash!==path)return
      console.error(err)
      root.innerHTML=`<a href="${h.season?'#heroes':'#heroes-next'}">‹ ${h.season?t('武將介紹','General Archive'):t('後續推估','Forecasts')}</a><p role="alert">${t('技能資料載入失敗','Unable to load the skill data')}</p><button type="button">${t('再試一次','Retry')}</button>`
      root.querySelector('button').onclick=()=>show(id)
    })
  }
  return {show,restore,searchIndex,linkLineup}
})()
