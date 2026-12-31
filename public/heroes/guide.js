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
  const scenarios = {
    S2:{number:'S2',zh:'凌空對決',en:guideEN['凌空對決']},
    '漢魏爭鋒':{number:'S3',zh:'漢魏爭鋒',en:'Han–Wei Clash',ex:true},
    '群英並起':{number:'S4',zh:'群英並起',en:'Rise of Heroes',ex:true}
  }
  const filters = {camp:'',arm:'',season:'',query:''}

  let loaded, cached, lastCard, lastPage, backY, profile
  const t = (zh,eng) => en ? eng : zh
  const byId = id => document.getElementById(id)
  const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const grade = h => h.grades[h.unit]
  const unitName = u => t(u+'兵',arms[u][1])
  const title = h => t(h.name,h.en)
  const photo = id => base+'portrait/'+id+'.png'
  const badge = (name,alt='') => `<img alt="${alt}" src="${base}mark/${name}.png">`
  // Match debut groups across servers. Revisited scenarios may be combined in Taiwan.
  const waves = [
    [5,'虎步中原','March on the Central Plains',[1014,1063],'821077619385565845','Z7','824729716555515252'],
    [6,'披甲執銳','Armed for Battle',[1035,1073],'835953602815068711','Z8','839961472602735963'],
    [7,'風起潮湧','Rising Tides',[1075,1074],'852282710310258417','Z9','858029901712723198'],
    [8,'群英並起・煥新版','Rise of Heroes · Revisited',[1076,1077],'870375423639290395','','872918688406176883']
  ]
  const waveOf=h=>waves.find(w=>w[3].includes(h.id))
  const nextLabel=h=>waveOf(h)?t('推估 S','Est. S')+waveOf(h)[0]:t('台服待確認','Unconfirmed')
  const ext=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`
  const article=(id,label=t('陸服公告','CN post'))=>ext('https://www.taptap.cn/moment/'+id,label)
  const creatorPost=()=>article('809154659926148142',t('玩家共創得獎名單','Fan design winners'))
  function forecast(h) {
    const wave=waveOf(h)
    const note=wave?wave[0]===8?
      t('陸服在「群英並起」煥新版推出。若依新將順序推算，台服可能在 S8 登場，劇本未定。','Debuted in the mainland remake of Rise of Heroes. A possible S8 pick by release order. The Taiwan scenario is unknown.'):
      t('陸服於 '+wave[5]+'「'+wave[1]+'」登場。若依新將順序，台服推估為 S'+wave[0]+'。','Released in mainland '+wave[5]+' · '+wave[2]+'. Projected for Taiwan S'+wave[0]+' by debut order.'):
      t('未查到台服登場季別。','No confirmed release information for Taiwan.')
    const annual=h.id===1074?t('袁紹與張遼同期推出，另列為年度武將，台服取得方式待確認。','Yuan Shao debuted alongside Zhang Liao as an annual general. His Taiwan acquisition method is unconfirmed.'):''
    return `<p class="hNotice">${note}${annual} ${wave?article(wave[6]):''} ${t('預覽數值可能調整，未列出的升星效果仍待確認。','Preview values may change. Unlisted star bonuses are unconfirmed.')}</p>`
  }
  function nextSeasons() {
    return `<div class="wavePanel"><strong>${t('台服新武將推估','Taiwan release forecast')}</strong>
      <p>${t('按陸服新武將首發順序推估。劇本名稱取自陸服，台服可能調整順序或合併玩法。','Estimated from mainland debut order. Scenario names are from the mainland release. Taiwan may change the order or combine features.')}</p>
      ${waves.map(([n,zh,eng,ids,post,code,release])=>`<div class="wave"><b>${t('估 S','Est. S')}${n}</b>
        <span>${code?code+' · ':''}${t(zh,eng)}${n===8?`<small class="waveCaveat">${t('台服劇本待定','TW scenario unknown')}</small>`:''}</span>
        <div>${ids.map(i=>`<a href="#heroes-${i}" data-hero="${i}">${title(lookupById.get(String(i)))}</a>`).join(' · ')}</div>
        <div class="waveLinks">${article(post,t('新將','Preview'))}${article(release,t('登場','Debut'))}</div></div>`).join('')}
      <div class="wave"><b>${t('未定','TBD')}</b><span>${t('陸服新賽季預告','Mainland preview')}</span>
        <div><a href="#heroes-1043" data-hero="1043">${t('夏侯惇 · 魏騎','Xiahou Dun · Wei cavalry')}</a></div><div class="waveLinks">${article('883789442999914326',t('官方預告','Reveal'))}</div></div>
      <p>${t('袁紹為陸服年度武將，與張遼同期登場。台服取得方式待確認。','Yuan Shao debuted with Zhang Liao as an annual general. Taiwan acquisition details are unknown.')}</p>
      <details><summary>${t('推估依據與劇本差異','Sources and scenario differences')}</summary>
        <p>${article('785963194542722078',t('Z5 漢魏爭鋒','Z5 Han–Wei Clash'))}、${article('802913633708281059',t('Z6 群英並起','Z6 Rise of Heroes'))}
        ${t('分別對應台服 S3、S4 的新將。再依陸服公告與繁中自選箱名單排列後續武將。','match the generals introduced in TW S3 and S4. Later groups follow the mainland announcements and Traditional Chinese selection chests.')}</p>
        <p>${ext('https://str.uj.com.tw/guide.php?class=196&id=1009',t('台服 S4 白皮書','TW S4 guide'))}
        ${t('已列出陸服煥新版的遊寇玩法，且陸服部分批次可自選劇本，所以 S8 只推估武將順序。','already includes the bandit feature from the mainland remake. Some mainland groups can choose scenarios, so S8 only estimates the next generals.')}
        ${article('815646838731312033',t('選劇本公告','Scenario choice'))}</p>
        <p>${article('884141829186914822',t('百器通玄首批公告','New scenario announcement'))}
        ${t('未列新將名單。夏侯惇來自另一則官方預告，暫不指定台服季別。','does not list new generals. Xiahou Dun was revealed separately, with no Taiwan date.')}</p>
        <p>${ext('https://www.taptap.cn/app/741784/topic?type=official',t('TapTap 官方專區','TapTap official posts'))} · ${t('查核至 2026/12/23','Checked Dec 23, 2026')}</p>
      </details></div>`
  }

  function switchForecast(on) {
    filters.query=filters.arm=filters.camp=''
    filters.season=on?'pending':''
    lastCard=null
    drawList()
  }


  const seasonLabel = key => {
    const info=scenarios[key]
    return info ? info.number+' · '+t(info.zh,info.en) : key
  }
  const availability = h => h.season ? seasonLabel(h.season) : nextLabel(h)
  const seasonKeywords = key => {
    const info=scenarios[key]
    return info ? [info.number,info.zh,info.en,info.ex?'EX':''].join(' ') : key
  }
  const allWords = h => [h.id,...(h.portraitIds||[]),h.name,h.en,h.en.replaceAll(' ',''),...h.aliases,h.camp,camps[h.camp][1],h.unit+'兵',
    arms[h.unit][1],h.ft,traits[h.ft],h.season ? seasonKeywords(h.season) : nextLabel(h)+' '+(waveOf(h)||[]).slice(1,3).join(' '),
    h.tier,tiers[h.tier],...h.tags,...h.tagsEn,...h.skills.flat(),proposalWords(h.id)].join(' ')

  // Old portrait links still open the corresponding general.
  const legacyIds=new Map(list.flatMap(h=>(h.portraitIds||[]).map(id=>[String(id),String(h.id)])))
  const art=heroCatalog.art || []
  const artById=new Map(art.map(a=>[String(a.id),a]))
  const archiveSize=list.length+art.length
  const artTitle=a=>a.name?title(a):t('未辨認立繪','Unidentified portrait')+' '+a.id
  const artWords=a=>normalize([a.id,a.name,a.en,a.en?.replaceAll(' ',''),...(a.aliases||[]),...(a.weapon||[]),
    ...(a.names||[]).flat(),proposalWords(a.id)].join(' '))
  const gallery={q:'',kind:''}
  const artRoute='#heroes-art'
  // A debut confirms the general on that server only. A fan submission is
  // separate evidence about an idea, even for a general already in the game.
  const levels = {
    live: ['官方已實裝','Officially released'],
    reveal: ['官方已預告','Officially announced'],
    assets: ['遊戲內已有美術或技能資料','In-game art or skill data'],
    ideas: ['官方共創得獎提案','Winning fan proposals']
  }
  const releaseLevel = h => (h.season || waveOf(h)) ? 'live' : h.id===1043 ? 'reveal' : 'assets'
  const proof = (level,label) => `<span class="evidenceMark proof-${level}">${label}</span>`
  const status = h => {
    const level=releaseLevel(h)
    const region=level==='assets'?'':h.season?t('台服','TW'):t('陸服','CN')
    return proof(level,region ? region+' · '+t(...levels[level]) : t('遊戲內資料','Game data'))
  }
  const proposalLabel = () => t('玩家投稿・尚未定稿','Player proposal · Not final')
  const proposalWords = id => {
    const item=heroProposals[id]
    return item ? ['玩家投稿 共創 得獎 提案 尚未定稿 fan proposal',...item.entries.flatMap(row=>row.slice(0,3))].join(' ') : ''
  }
  function proposalBox(h, expanded) {
    const item=heroProposals[h.id]
    if(!item)return ''
    const {note,entries}=item
    const open=byId('ideas-'+h.id)?.open ?? expanded
    return `<details class="proposalBox" id="ideas-${h.id}" ${open?'open':''}>
      <summary>${proof('ideas',proposalLabel())}<small>${t(entries.length+' 則',entries.length+(entries.length===1?' idea':' ideas'))}</small></summary>
      <div class="proposalBody">
        <p class="proposalNote">${esc(note[+en])}</p>
        <ul>${entries.map(([author,zh,english,body,translation])=>`<li>
          <div><strong>${esc(t(zh,english))}</strong><small>${t('投稿人','By')} ${esc(author)}</small></div>
          <p>${esc(t(body,translation))}</p></li>`).join('')}</ul>
        <div class="proposalFoot">${creatorPost()}<span>${t('得獎不代表官方採用，技能與數值以遊戲為準。','Winning an award does not confirm adoption. Check the game for final effects.')}</span></div>
      </div></details>`
  }
  const evidenceRoute = level => '#heroes-'+level
  const evidenceTitle = level => t(...levels[level])
  const namedFuture = [...art.filter(a=>a.name),...list.filter(h=>!h.season)]
  const withEntries = h => !!heroProposals[h.id]
  const groups = {
    live: waves.flatMap(w=>w[3].map(id=>lookupById.get(String(id)))),
    reveal: namedFuture.filter(h=>releaseLevel(h)==='reveal'),
    assets: namedFuture.filter(h=>releaseLevel(h)==='assets'),
    ideas: namedFuture.filter(withEntries)
  }
  const otherIdeas=list.filter(h=>h.season&&withEntries(h))
  function evidenceBar(current) {
    return `<nav class="evidenceBar" aria-label="${t('資料可信度','Evidence levels')}">
      <div><strong>${t('資料可信度','Evidence levels')}</strong>
        ${current?`<a href="#heroes-next">‹ ${t('回賽季推估','Season forecast')}</a>`:''}</div>
      <div class="proofLinks">${Object.keys(levels).map(key=>
        `<a href="${evidenceRoute(key)}" ${current===key?'aria-current="page"':''}>
          ${proof(key,evidenceTitle(key))}<b>${groups[key].length+(key==='ideas'?otherIdeas.length:0)}</b></a>`).join('')}</div>
      <p>${t('實裝與預告指陸服。白色標示玩家構想，同一位武將也可能有投稿。','Release and announcement status refer to mainland China. White marks fan ideas, which can overlap with other groups.')}</p>
    </nav>`
  }
  function evidenceRow(h,level) {
    const idea=heroProposals[h.id]
    const wave=waveOf(h)
    const sub=level==='ideas'?idea.entries.map(x=>x[en?2:1]).join(' · '):
      wave?nextLabel(h)+' · '+t(wave[1],wave[2]):
      level==='reveal'?t('魏騎 · 損兵增傷','Wei cavalry · More damage as troops fall'):
      h.weapon?.[+en]||h.names?.[0][+en]||h.skills?.[0][+en]||t('立繪與將符','Portrait and token')
    return `<a class="evidenceRow" href="#heroes-${h.id}" data-hero="${h.id}">
      <img width="62" height="82" src="${photo(h.id)}" alt="" loading="lazy">
      <span><strong>${esc(title(h))}</strong>${status(h)}
        <small>${level==='ideas'?t('投稿 · ','Fan idea · '):''}${esc(sub)}</small></span><span aria-hidden="true">›</span></a>`
  }
  let evidenceQuery='', evidencePage=''
  function drawEvidence(level) {
    if(evidencePage!==level || (lastCard===null && !byId('heroQuery')?.closest('.proofIntro')))evidenceQuery=''
    evidencePage=level
    const ideas=level==='ideas'
    const heading=evidenceTitle(level)
    document.title=heading+t('｜九州攻略誌',' | Nine Provinces')
    const descriptions={
      live:t('依陸服登場順序排列，台服季別為推估。','In mainland debut order. Taiwan seasons are estimates.'),
      reveal:t('陸服已公布武將。台服登場時間待確認。','Revealed in mainland China. Taiwan dates are unconfirmed.'),
      assets:t('僅依遊戲內的立繪、將符或技能資料整理，尚未查到正式登場公告。','Based on portraits, tokens or skill data. No official release announcement was found.'),
      ideas:t('按武將查看投稿人、提案內容與已知資料的差異。','Choose a general to see the authors, proposals and how they compare with known data.')
    }
    root.innerHTML=`<div class="hTitle"><h1>${t('武將介紹','General Archive')}</h1><small id="heroCount" role="status"></small></div>
      ${navLinks('#heroes-next')}${evidenceBar(level)}
      <div class="proofIntro"><h2>${ideas?proof(level,proposalLabel()):heading}</h2>
        <p>${descriptions[level]} ${ideas?creatorPost():''}</p>
        <input type="search" id="heroQuery" aria-label="${t('搜尋本分類','Search category')}" placeholder="${ideas?t('搜尋武將、技能或投稿人…','General, skill or player…'):t('搜尋武將、技能或專武…','General, skill or weapon…')}">
      </div><div id="heroResults"></div>`
    const input=byId('heroQuery')
    input.value=evidenceQuery
    function paint(){
      const words=wordsIn(evidenceQuery)
      const matches=items=>items.filter(h=>{
        const body=(h.skills?normalize(allWords(h)):artWords(h))+
          (ideas?' '+normalize(heroProposals[h.id].entries.flat().join(' ')):'')
        return words.every(w=>body.includes(w))
      })
      const pending=matches(groups[level]), existing=ideas?matches(otherIdeas):[]
      const count=pending.length+existing.length
      const block=(items,title)=>items.length?`${title?`<h3 class="proofHeading">${title} <span>${items.length}</span></h3>`:''}
        <div class="evidenceGrid">${items.map(h=>evidenceRow(h,level)).join('')}</div>`:''
      byId('heroCount').textContent=count+t(' 位武將',count===1?' general':' generals')
      byId('heroResults').innerHTML=count?block(pending,ideas?t('台服登場待確認','Unconfirmed in Taiwan'):'')+
        block(existing,t('台服已登場武將的其他構想','Alternative ideas for the TW roster')):
        `<p class="hEmpty">${t('沒有符合條件的武將。','No matching generals.')}</p>`
    }
    input.oninput=()=>{evidenceQuery=input.value;paint()}
    paint()
  }

  function indexArt(add){
    add(t('武將立繪總覽','Portrait gallery'),artRoute,'美術圖 插畫 卡面 原圖 立繪 名冊 portraits gallery')
    for(const a of art){
      add(t('立繪','Art')+' '+a.id+' · '+artTitle(a),'#heroes-'+a.id,artWords(a),[a.name,a.en].join(' '))
    }
  }
  function navLinks(current){
    const choices=[
      ['#heroes',t('台服圖鑑','TW roster'),''],
      ['#heroes-next',t('後續賽季','Forecasts'),'forecastNav'],
      [artRoute,t('立繪總覽','Portraits'),'artNav']]
    return `<nav class="portraitNav" aria-label="${t('圖鑑分類','Archive sections')}">${choices.map(([url,text,css])=>
      `<a class="${css}" href="${url}" ${url===current?'aria-current="page"':''}>${text}</a>`).join('')}</nav>`
  }
  function artTile(a){
    const tag=a.name?t('推定','Likely'):t('待辨認','Unknown')
    return `<a class="hTile" id="tile-${a.id}" data-hero="${a.id}" href="#heroes-${a.id}" aria-label="${esc(a.id+' · '+tag+' · '+artTitle(a))}">
      <div class="hArt artStudy">
        <img class="hPicture" src="${photo(a.id)}" alt="" width="184" height="294" loading="lazy">
        <span class="artTag">${tag}</span>
        <span class="hLabel"><strong>${a.name||'#'+a.id}</strong>
          <span>${a.en||t('姓名待確認','Unidentified')}</span></span>
      </div>
    </a>`
  }
  function artGroup(label,body,arr,tiles=artTile){
    if(!arr.length)return ''
    return `<section class="artGroup"><h2>${label} <span>${arr.length}</span></h2>${body?`<p>${body}</p>`:''}
      <div class="hGrid">${arr.map(tiles).join('')}</div></section>`
  }
  const artLine=()=>t('依遊戲內的將符與專武資料推定姓名。台服登場時間與最終造型待確認。','Names are inferred from token and weapon records. Taiwan release dates and final art remain unconfirmed.')
  const artHeading=()=>t('武將立繪線索','Portrait clues')
  function drawGallery(){
    document.title=t('武將立繪總覽｜九州攻略誌','Portrait gallery | Nine Provinces')
    root.innerHTML=`<div class="hTitle"><h1>${t('立繪總覽','Portrait gallery')}</h1><small id="heroCount" role="status"></small></div>
      ${navLinks(artRoute)}
      <div class="hFilters artFilters"><div class="hQuery">
        <input id="heroQuery" type="search" aria-label="${t('搜尋立繪','Search portraits')}" placeholder="${t('武將名、編號、技能或專武…','Name, ID, skill or weapon…')}">
        <select id="artScope" aria-label="${t('立繪分類','Portrait category')}">${[
          ['',t('全部立繪','All portraits')],['named',artHeading()],['unknown',t('姓名待確認','Unidentified')],
          ['roster',t('台服已確認','TW roster')],['future',t('賽季預覽與待確認','Previews')]]
          .map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
        <button type="button" id="heroReset">${t('重設','Reset')}</button></div>
      </div><div id="heroResults"></div>`
    const input=byId('heroQuery'), scope=byId('artScope')
    function paint(){
      const words=wordsIn(gallery.q)
      const shown=(kind,items,haystack)=>gallery.kind&&gallery.kind!==kind?[]:items.filter(x=>words.every(w=>haystack(x).includes(w)))
      const picks=kind=>shown(kind,art.filter(a=>kind==='named'?a.name:!a.name),artWords)
      const mapped=known=>shown(known?'roster':'future',list.filter(h=>!!h.season===known),h=>normalize(allWords(h)))
      const blocks=[
        artGroup(artHeading(), artLine(),picks('named')),
        artGroup(t('姓名待確認','Unidentified'),'',picks('unknown')),
        artGroup(t('台服已確認','Confirmed in Taiwan'),'',mapped(true),h=>rosterTile(h)),
        artGroup(t('賽季預覽與待確認','Previews'),'',mapped(false),h=>rosterTile(h))
      ].join('')
      const results=byId('heroResults')
      results.innerHTML=blocks||`<p class="hEmpty">${t('沒有符合條件的立繪。','No matching portraits.')}</p>`
      const count=results.querySelectorAll('.hTile').length
      byId('heroCount').textContent=count+' / '+archiveSize+t(' 張卡面',' portraits')
    }
    input.value=gallery.q
    scope.value=gallery.kind
    input.oninput=()=>{gallery.q=input.value;paint()}
    scope.onchange=()=>{gallery.kind=scope.value;paint()}
    byId('heroReset').onclick=()=>{gallery.q=gallery.kind=scope.value=input.value='';paint();input.focus()}
    paint()
  }
  function showArt(a){
    const name=artTitle(a)
    document.title=name+' · '+t('武將立繪｜九州攻略誌','Portrait gallery | Nine Provinces')
    const headline=a.name?a.name+' · '+a.en:name
    const caption=a.name?t('推定','Inferred'):t('待辨認','Unknown')
    const info=a.id===1043?
      t('立繪中的眼罩與技能名「獨目鐵陣」吻合。同編號的將符與專武「碧血狂濤刀」都指向夏侯惇。陸服預告的盔甲與這張立繪不同，台服造型與登場季別待確認。','The eye patch fits the Chinese name of Iron Formation, which refers to a single eye. The officer token and Bloodtide Blade for this ID both name Xiahou Dun. The mainland preview shows different armor. Taiwan artwork and debut season remain unconfirmed.'):
      a.name?artLine():t('遊戲內尚無可核對的姓名，保留原始卡面與編號。','No name could be verified for this portrait. The original artwork is shown with its asset ID.')
    const from=originFor(a.id,artRoute)
    const showIdeasFirst=from==='#heroes-ideas'
    const proposals=proposalBox(a,true)
    root.innerHTML=`<div class="hProfileNav"><a href="${from}">‹ ${backTitle(from)}</a><button id="shareHero" type="button">${t('複製立繪連結','Copy link')}</button></div>
      <div class="artDetail">
       <div class="artVisual"><figure><img width="184" height="294" src="${photo(a.id)}" alt="${esc(name)}"><figcaption>${caption} · ${a.id}</figcaption></figure></div>
       <div class="artInfo"><div class="artHeadline"><h1>${headline}</h1>${status(a)}</div><p>${info}</p>
       ${a.id===1043?`<p>${t('陸服預告為魏國騎將，特色是以傷換傷，損兵後增傷。','The mainland preview describes a Wei cavalry general who trades blows and gains damage as his troops fall.')} ${article('883789442999914326',t('陸服預告','Official preview'))}</p>`:''}
       ${showIdeasFirst?proposals:''}
       ${a.weapon?`<div class="artWeapon"><img alt="" src="${base}weapon/${a.id}.png">
         <div><small>${t('同編號專武','Weapon on file')}</small><strong>${a.weapon[+en]}</strong></div></div>`:''}
       ${a.names?`<section class="artNames"><h2>${t('同編號技能名稱','Skill names on file')}</h2>
         <ul>${a.names.map(n=>`<li>${esc(n[+en])}${n[0]===heroProposals[a.id]?.match?`<small class="skillMatch">${proof('ideas',t('與投稿同名','Same name in proposal'))}</small>`:''}</li>`).join('')}</ul>
         <p>${t('技能效果、兵書解鎖條件和逐級係數尚未確認。','Effects, skill book requirements and level values are not yet verified.')}</p></section>`:''}
       ${showIdeasFirst?'':proposals}
       </div></div>`
    bindShare()
  }
  const originFor=(id,fallback)=>lastCard===String(id)?lastPage:fallback
  const backTitle=href=>{
    if(href.startsWith('#appoint'))return t('登壇拜將','S3 Traits')
    if(href.startsWith('#start'))return t('開荒配隊','Starter teams')
    const key=Object.keys(levels).find(k=>evidenceRoute(k)===href)
    if(key)return evidenceTitle(key)
    return href===artRoute?t('立繪總覽','Portrait gallery'):href==='#heroes-next'?t('後續賽季','Forecasts'):t('武將介紹','General Archive')
  }


  function searchIndex(add) {
    for(const key of Object.keys(levels)){
      add(evidenceTitle(key),evidenceRoute(key),levels[key].join(' '),key==='ideas'?'玩家投稿 尚未定稿 fan proposals':'')
    }
    add(t('台服後續賽季推估','Upcoming season forecasts'),'#heroes-next','S5 S6 S7 S8 百器通玄 夏侯惇 新武將 預測 推估 陸服 新賽季 '+waves.map(w=>w[1]+' '+w[2]+' '+w[5]).join(' '))
    for(const h of list) {
      add(t('武將','General')+' · '+title(h)+'　'+availability(h),'#heroes-'+h.id,allWords(h),
          [h.name,h.en,...h.aliases].join(' '))
    }
    indexArt(add)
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
    const series = scenarios[h.season]?.number || h.season || (waveOf(h)?nextLabel(h):'?')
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
      ...Object.keys(scenarios).map(key=>[key,seasonLabel(key)]),
      ['pending',t('後續推估與待確認','Forecasts & previews')]]
    root.innerHTML=`<div class="hTitle"><h1>${t('武將介紹','General Archive')}</h1>
      <small id="heroCount" role="status"></small></div>
      ${navLinks(filters.season==='pending'?'#heroes-next':'#heroes')}
      ${filters.season==='pending'?evidenceBar():''}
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
       <p>${t('按最高兵種適性分類。台服 S1 收錄 64 位，S2 凌空對決新增司馬懿、龐統。S3 漢魏爭鋒新增姜維、張春華，S4 群英並起新增大喬、孫策。EX 表示逐鹿劇本，並非每個卡池都能取得。','Grouped by highest troop aptitude. S1 has 64 generals. Sima Yi and Pang Tong debuted in S2 · Aerial Clash. Later scenarios are listed separately as EX. Availability varies by banner.')}</p>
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
    filters.query=filters.arm=filters.camp=''
    filters.season=location.hash==='#heroes-next'?'pending':''
    drawList()
    byId('heroQuery').focus({preventScroll:true})
  }
  const rosterTile=h=>`<a class="hTile" id="tile-${h.id}" href="#heroes-${h.id}" data-hero="${h.id}" aria-label="${esc([h.name,h.en,t(h.camp,camps[h.camp][1]),unitName(h.unit),grade(h),availability(h)].join(' · '))}">${card(h)}</a>`
  function renderResults() {
    const {season,camp,arm,query}=filters, pending=season==='pending'
    const words=wordsIn(query)
    const matches=list.filter(h=>
      (pending ? !h.season : season ? h.season===season : !!h.season) &&
      (!camp||camp===h.camp) && (!arm||arm===h.unit) && words.every(w=>normalize(allWords(h)).includes(w)))
    const note = pending&&!words.length&&!camp&&!arm ? nextSeasons() : ''
    if(pending)matches.sort((a,b)=>(waveOf(a)?.[0]??9)-(waveOf(b)?.[0]??9))
    const grid = matches.map(rosterTile).join('')
    const artMatches=words.length&&!camp&&!arm&&(!season||pending)?art.filter(a=>words.every(w=>artWords(a).includes(w))):[]
    byId('heroCount').textContent=note?matches.length+t(' 位技能預覽',' skill previews'):
      [matches.length?matches.length+t(' 位武將',' generals'):'',artMatches.length?artMatches.length+t(' 張立繪',' portraits'):''].filter(Boolean).join(' · ')||'0'
    const artResults=artMatches.length?artGroup(t('相關立繪','Related artwork'),'',artMatches):
      pending&&!camp&&!arm&&!words.length?`<div class="artAside">
        <a href="#heroes-1031" data-hero="1031"><img src="${photo(1031)}" alt="${t('黃忠','Huang Zhong')}" loading="lazy"></a>
        <div><a class="artJump" href="#heroes-art">${t('立繪總覽 · '+archiveSize+' 張卡面','Portrait gallery · '+archiveSize+' cards')} ›</a>
        <p><a href="#heroes-ideas">${proof('ideas',proposalLabel())} ›</a> ${t('看黃忠的五種提案與夏侯淵的「虎步關右」。','Explore five ideas for Huang Zhong and Xiahou Yuan’s Commanding Presence.')}</p></div></div>`:''
    const outside=words.length&&list.some(h=>!h.season&&words.every(w=>normalize(allWords(h)).includes(w)))
    byId('heroResults').innerHTML=note+(matches.length?`<div class="hGrid">${grid}</div>`:artMatches.length?'':
      `<div class="hEmpty"><p>${outside&&!pending?t('符合的武將尚未確認在台服登場。','A matching general is not confirmed in Taiwan.'):t('沒有符合條件的武將。','No matching generals.')}</p><button type="button" id="broaden">${outside&&!pending?t('查看待確認武將','Show unconfirmed'):t('清除篩選','Clear filters')}</button></div>`)+
      artResults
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
      ['https://str.uj.com.tw/guide.php?class=194&id=986',scenarios.S2.zh,scenarios.S2.en],
      ['https://str.uj.com.tw/guide.php?class=195&id=1002','漢魏爭鋒','Han–Wei Clash'],
      ['https://str.uj.com.tw/guide.php?class=196&id=1009','群英並起','Rise of Heroes']
    ].map(([url,zh,english])=>`<a href="${url}" target="_blank" rel="noopener">${t(zh,english)} ↗</a>`).join('')}</div>`
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('#heroes [data-hero],#start [data-hero],#appoint [data-hero]')
    if(link&&!e.ctrlKey&&!e.metaKey){lastCard=link.dataset.hero;lastPage=location.hash;backY=window.scrollY}
  })
  function restore(){
    if(!lastCard)return
    const origin=lastPage.startsWith('#start')?byId('start'):lastPage.startsWith('#appoint')?byId('appoint'):root
    const link=lastPage===location.hash&&origin.querySelector('[data-hero="'+lastCard+'"]')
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
  function bindShare(){
    byId('shareHero').onclick=async e=>{
      const b=e.currentTarget
      try{await navigator.clipboard.writeText(location.href);b.textContent=t('已複製','Copied')}
      catch{b.textContent=t('請複製網址列連結','Copy from the address bar')}
    }
  }
  function renderProfile(h,skills) {
    const fourth=skills.find(s=>s.slot==='4')
    const lv=squadSim.sharedLevel()
    const levelOptions=Array.from({length:50},(_,i)=>`<option value="${i+1}" ${lv===i+1?'selected':''}>Lv. ${i+1}</option>`).join('')
    const troopsText=level=>level?'+'+simStats.troopsForLevel(level).toLocaleString('en-US'):'—'
    const resonance=`<div class="hResonance">
      <label>${t('共鳴等級','Resonance')}<select id="heroResonance">
        ${lv?'':`<option selected disabled value="0">${t('各自等級','Mixed')}</option>`}${levelOptions}
      </select></label>
      <span>${t('帶兵量','Troops')} <b id="heroTroops" aria-live="polite">${troopsText(lv)}</b></span>
      <small>${t('每級 +100 · ','+100/lv · ')}<a href="#sim">${t('與編隊同步','Syncs with squad')} ↗</a></small>
    </div>`
    const side=`<div class="hBio">
       ${card(h,true)}
       <div class="hStats">
        <div class="hMeta">${t(h.camp+' · '+h.tier,camps[h.camp][1]+' · '+tiers[h.tier])} · ${t(h.ft,traits[h.ft])}</div>
        <div class="hGrades">${grades(h)}</div>
        ${resonance}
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
    const from=originFor(h.id,h.season?'#heroes':'#heroes-next')
    const nav=`<div class="hProfileNav"><a href="${from}">‹ ${backTitle(from)}</a>
        <button id="shareHero" type="button">${t('複製武將連結','Copy link')}</button></div>`
    root.innerHTML=`${nav}<div class="hDetails"><aside>${side}
      ${!h.incomplete?`<div class="hBookTip"><small>${t('第四技 · 兵書覺醒','Skill 4 · Awakening')}</small>
          <strong>${esc(fourth.name[+en])}</strong>
          <p>${t('取得 1 本'+h.name+'兵書啟用。重複的兵書會分解成殘卷，升至 5 星共需 90 殘卷。','Unlock with 1 '+h.en+' skill book. Duplicates give fragments. Reaching 5★ costs 90 fragments.')}</p>
          <button id="toBook" type="button">${t('查看覺醒效果 ↓','View awakening ↓')}</button></div>`:''}
      </aside>
      <div class="hRight">
        <div class="hTitle"><div class="artHeadline"><h1>${esc(title(h))}</h1>${status(h)}</div><span class="hRelease">${availability(h)}</span></div>
        ${appointmentGuide.profileLink(h.id)}
        ${!h.season?forecast(h):''}
        ${proposalBox(h,from==='#heroes-ideas')}
        ${h.incomplete?`<p class="hNotice">${t('部分技能說明與武將名稱不符，暫只列出技能名稱，不引用係數。','Some descriptions reference another general. Only skill names are shown until verified.')}</p>
          <div class="hPreviewNames">${skills.map(s=>`<p>${typeName(s)} · ${esc(s.name[+en])}</p>`).join('')}</div>`:
          controls+'<div id="hSkillList"></div>'}
        <details class="hOrigin"><summary>${t('數值與解鎖說明','About these figures')}</summary>
        <p>${t('依台服遊戲資料整理，預設顯示武將 0 星與技能滿級。前三技用技能經驗升級，兵書覺醒從 0 星起算。專武獨立列出。武將升星加成會計入對應欄位，固定條件只列在效果說明中。','Compiled from TW game data. Default view uses a 0★ general and max skills. Skills 1–3 use skill EXP. Book awakening starts at 0★. Weapon upgrades are separate. Fixed conditions appear in the effect text.')}</p>
        ${sources()}</details>
      </div></div>`
    bindShare()
    byId('heroResonance').onchange=e=>{
      squadSim.setLevel(Number(e.target.value))
      byId('heroTroops').textContent=troopsText(squadSim.sharedLevel())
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
    if(legacyIds.has(id)){
      id=legacyIds.get(id)
      history.replaceState(null,'','#heroes-'+id)
    }
    if(id==='art'){drawGallery();return}
    if(Object.hasOwn(levels,id)){drawEvidence(id);return}
    if(artById.has(id)){showArt(artById.get(id));return}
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
