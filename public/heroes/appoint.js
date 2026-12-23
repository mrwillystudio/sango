// TW S3 only. Each entry describes a recommendation, not a selectable trait order.
// Trait keys follow the game panel and TW guide 1006. Guide 999 reverses two labels.
const appointmentGuide = (() => {
  const root = document.getElementById('appoint')
  const generals = new Map(heroCatalog.items.map(h=>[h.id,h]))
  const options = [
    {
      id:1003, team:['龍鳳弓','Dragon & Phoenix'], stat:['智力','INT'],
      pick:['龍鳳弓、薪火弓主力先拜諸葛亮。集火殘兵、連續參與擊潰，就能疊加技能傷害。','Pick Zhuge Liang first for Dragon & Phoenix or Legacy Archers. Finish weakened enemies in succession to stack skill damage.'],
      points:['潛能全加智力。配龐統時讓諸葛亮當主將，換裝後確認智力仍為隊內最高，才能觸發龐統二技的暴擊判定。','Put every point into INT. With Pang Tong, keep Zhuge Liang in the lead and highest in INT after gear changes to qualify for the skill 2 crit bonus.'],
      play:['先升主動技。缺兵書時靠參與擊潰疊傷，解鎖八卦陣後才有專精的連發加成。','Level the active skill first. Stack damage through takedowns while waiting for the book. Mastery boosts repeat casts once Bagua Formation is active.'],
      fervor:['每參與擊潰一支部曲，自身技能傷害 +5%，最多 5 層（+25%）。脫戰重置。','Each assisted takedown adds 5% personal skill damage, up to 5 stacks (+25%). Resets out of combat.'],
      mastery:['八卦陣讓主動技再施放一次的機率額外提高 5 個百分點。','Bagua Formation gains 5 percentage points of repeat-cast chance.'],
      links:[['龍鳳弓','Dragon & Phoenix','#bows-1-1',[1003,1032,1047]],['薪火弓','Legacy Archers','#start-s3-bow-1',[1003,1071,1032]]]
    },
    {
      id:1006, team:['隱忍弓','Endurance'], stat:['智力','INT'], weapon:true,
      pick:['以司馬懿持續輸出、郭嘉控場為主，先拜郭嘉。已有專武、常打長時間團戰時最能發揮。','Choose Guo Jia for Sima Yi teams built around sustained hits and control. His weapon pays off most in prolonged fights.'],
      points:['優先加智力，強化戰鷹。若司馬懿當主將並搭配龐統，郭嘉的智力要低於司馬懿，必要時先留點。','Favor INT for War Eagle. When Sima Yi leads a team with Pang Tong, save points if spending them would put Guo Jia at or above Sima Yi’s INT.'],
      play:['先升主動技，鎖定戰鷹冰凍的目標連續打。還沒開專武時，先利用減速留人。','Level the active skill first and focus on frozen targets. Until the weapon unlocks, use the stronger slow to prevent escapes.'],
      fervor:['破敵刃心召喚的戰鷹使冰凍減速效果提升 10%。','The War Eagle summoned by Resolution improves the Freeze slow by 10%.'],
      mastery:['官網開荒篇列出專武的冰凍附傷加成額外提升 100%。此數字只適用於該加成。','The Taiwan opening guide lists a 100% increase to the weapon’s bonus Freeze damage. This applies only to that bonus.'],
      links:[['張春華版','Zhang Chunhua','#start-s3-bow-4',[1004,1006,1072]],['龐統版','Pang Tong','#start-s3-bow-3',[1004,1006,1032]]]
    },
    {
      id:1009, team:['桃園盾','Peach Garden'], stat:['武力','STR'],
      pick:['桃園盾要扛第一波、替後排創造集火機會，先拜關羽。常在敵軍密集處接戰更合適。','Pick Guan Yu first for Peach Garden. He absorbs the opening burst and helps allies focus clustered enemies.'],
      points:['潛能全加武力，強化單刀赴會。張飛先打出虛弱，再用關羽追打，讓隊友一起利用易傷。','Put all points into STR for Lone Meeting. Follow Zhang Fei’s Weakness with Guan Yu’s Vulnerability so allies can focus fire.'],
      play:['桃園盾先升關羽主動技。沒開兵書也能靠入戰加防接敵，開書後再追求範圍易傷。','Prioritize the active skill in Peach Garden. The opening defense works without a book. Unlock the book for area Vulnerability.'],
      fervor:['入戰時部曲防禦 +50%，持續 10 秒。每 60 秒最多觸發一次。','On entry, unit defense rises by 50% for 10 seconds. Triggers at most once every 60 seconds.'],
      mastery:['水淹七軍的易傷擴及所有命中部曲，未處於虛弱的目標另受 3 秒虛弱。','Drowning Armies extends Vulnerability to every unit hit. Targets without Weakness also suffer it for 3 seconds.'],
      links:[['桃園盾','Peach Garden','#start-s3-shield-3',[1007,1008,1009]],['張角關張盾','Zhang Jiao shields','#start-s3-shield-1',[1022,1008,1009]]]
    },
    {
      id:1028, team:['三仙盾','Immortals'], stat:['智力','INT'],
      pick:['主玩三仙盾、經常替弓隊擋第一輪爆發，先拜左慈。張角能提供嘲諷，最能發揮疊防效果。','Choose Zuo Ci first when Three Immortals protects your archers. Zhang Jiao’s taunts help build defense.'],
      points:['潛能全加智力，提高分身帶來的防禦收益。若隊內沒有穩定嘲諷，優先考慮另一支主力隊。','Invest in INT for defense from clones. Without a reliable taunt, consider specializing your other main team first.'],
      play:['先升主動技。讓盾隊先接敵，等分身和嘲諷生效後，弓隊再跟進集火。','Upgrade the active skill first. Send shields in first and bring up archers after clones and taunts take effect.'],
      fervor:['部曲每成功嘲諷一支部曲，防禦 +15%，最多 5 層（+75%）。脫戰重置。','Each enemy unit successfully taunted adds 15% unit defense, up to 5 stacks (+75%). Resets out of combat.'],
      mastery:['太虛引靈讓左慈開戰時就有 2 個分身。每 60 秒最多觸發一次。','Ethereal Invocation grants 2 clones at the start of battle, at most once every 60 seconds.'],
      links:[['三仙盾','Three Immortals','#start-s3-shield-2',[1022,1028,1030]],['鐵甲兵搭配','Ironclad option','#shields-2-1',[1022,1030,1028]]]
    },
    {
      id:1002, team:['白門騎','White Gate'], stat:['武力','STR'], weapon:true,
      pick:['白門騎、免控騎主力先拜呂布。常切進密集敵群最有利，單追落單部曲很難疊傷。','Pick Lü Bu first for White Gate or control-resistant cavalry. Clustered fights build damage faster than chasing isolated targets.'],
      points:['潛能全加武力，提高主動技傷害。搭陳宮或貂蟬時，讓呂布的武力維持全隊最高，接住增傷。','Maximize STR for active damage. Keep Lü Bu highest in STR to receive Chen Gong’s or Diao Chan’s damage boost.'],
      play:['先升主動技，等敵軍靠攏再進場。尚未啟用專武時，避免第一個衝進集火區。','Upgrade the active skill first. Wait for enemies to group up. Without the weapon, avoid leading the charge into focus fire.'],
      fervor:['主動技一次命中至少 3 支部曲，自身技能傷害 +10%，最多 3 層（+30%）。脫戰重置。','Hitting at least 3 units with one active cast adds 10% personal skill damage, up to 3 stacks (+30%). Resets out of combat.'],
      mastery:['專武新增入戰部曲減傷 +10%，持續 10 秒。每 60 秒最多觸發一次。','The weapon grants 10% unit damage reduction on entry for 10 seconds, at most once every 60 seconds.'],
      links:[['白門騎','White Gate','#start-s3-ride-1',[1002,1034,1070]],['免控騎','Control-resistant','#start-s3-ride-2',[1002,1013,1070]]]
    }
  ]
  const byId=new Map(options.map(o=>[o.id,o]))
  const name=id=>{const h=generals.get(id);return tr(h.name,h.en)}
  const label=pair=>tr(...pair)
  const requirement=o=>label(generals.get(o.id).skills[o.weapon?4:3])
  const type=o=>o.weapon?tr('專武','Weapon'):tr('兵書','Book')
  const stat=o=>tr('潛能加'+o.stat[0],'Potential · '+o.stat[1])
  const path=id=>'#appoint-'+id
  const memory=new Map()
  function traits(o){
    return [
      ['potential',['潛能','Potential'],[o.stat[0]+'優先。取得的自由屬性點可自行分配。','Spend the extra attribute points on '+o.stat[1]+' first.']],
      ['fervor',['激昂','Fervor'],o.fervor],
      ['mastery',['專精','Mastery'],o.mastery],
      ['strategy',['武略','Strategy'],['增加整支部曲造成的傷害。','Increases damage dealt by the entire unit.']],
      ['guard',['禦守','Amulet'],['降低整支部曲受到的傷害。','Reduces damage taken by the entire unit.']]
    ]
  }
  function profileLink(id){
    const o=byId.get(id)
    if(!o)return ''
    return `<a class="apProfile" href="${path(id)}"><b>${tr('S3 登壇拜將','S3 Traits')}</b><span>${stat(o)} · ${tr('專精需','Mastery needs the ')}${type(o)}</span><span aria-hidden="true">›</span></a>`
  }
  function lineupLink(ids){
    const candidates=ids.filter(id=>byId.has(id))
    if(!candidates.length)return ''
    const id=candidates[0]
    if(candidates.length>1)return `<a class="apLineup" href="#appoint">${tr('同隊僅能有一位拜將，查看建議','Only one specialization per team')} ›</a>`
    return `<a class="apLineup" href="${path(id)}">${tr('拜將推薦 · ','Specialize · ')}${name(id)}　${stat(byId.get(id))} ›</a>`
  }
  function searchIndex(add){
    const keys='S3 S3拜將 登壇拜將 武將舉薦 拜降 舉薦 漢魏爭鋒 功名 校尉 兵法點 研習 特性 御守 配點 點法 推薦 Specialization traits officer nomination Tactics Points'
    add(tr('S3 武將舉薦 · 先拜誰？','S3 Specialization · Who first?'),'#appoint',keys,'登壇拜將 武將舉薦 拜降 兵法點 Specialization')
    for(const o of options){
      const hero=generals.get(o.id)
      const teams=o.links.map(([zh,eng,,ids])=>[zh,eng,...ids.map(i=>generals.get(i).name)]).flat()
      add(tr('S3 拜將 · ','S3 Traits · ')+name(o.id)+'　'+stat(o),path(o.id),
        [keys,...o.points,...o.pick,...o.play,...o.stat,...o.team,...teams,...traits(o).flat(2),...hero.skills[o.weapon?4:3]].join(' '),
        [hero.name,hero.en,...hero.aliases,'武將舉薦',...o.team].join(' '))
    }
  }
  function renderRules(){
    return `<details id="apRules"><summary>${tr('怎麼取得兵法點？哪些玩法生效？','Earning Tactics Points and where traits work')}</summary>
        <p>${tr('功名晉升校尉後開放，繼續晉升可解鎖更多名額。沒有對應兵書或專武也可拜將，但要解鎖對應裝備才能發揮專精效果。','Reach the rank of Colonel to unlock specialization. Higher ranks unlock more slots. You can specialize without a book or weapon. Mastery takes effect once the corresponding book or weapon is unlocked.')}</p>
        <p>${tr('每位武將的兵法點獨立累積。拜將後會隨時間增加進度，帶該將攻佔或掃蕩資源地、賺武勳也能累積。官網示例每小時累積 15 進度，滿 1,000 得 1 點。脫離戰鬥後再研習。','Each general earns separate Tactics Points. Progress accumulates over time, by capturing or sweeping land, or by earning merits with that general. The official example shows 15 progress per hour and 1 point per 1,000 progress. Study outside combat.')}</p>
        <p>${tr('拜將特性只在大地圖生效。比武大會、破賊平寇、烏巢之戰等獨立玩法不適用。','Traits only work on the world map. Separate modes such as the tournament, bandit challenges and Battle of Wuchao are excluded.')}</p>
      </details>
      <details id="apSources"><summary>${tr('特性名稱與資料來源','Trait names and sources')}</summary>
        <p>${tr('台服兩篇攻略對「武略」和「激昂」的用法相反。這裡依遊戲面板與開荒篇，將共通增傷列為武略，個別戰鬥效果列為激昂。請以遊戲內效果說明為準。','The Taiwan guides swap the labels Strategy and Fervor. We follow the in-game panel and opening guide for shared damage (Strategy) and unique effects (Fervor). Check the effect text in your game.')}</p>
        <p>${tr('規則與數值依台服 S3 遊戲資料及官網整理。選將與潛能分配為本站建議。','Rules and numbers come from the Taiwan S3 client and official guides. Picks and Potential priorities are our recommendations.')}</p>
        <a href="https://str.uj.com.tw/guide.php?class=195&amp;id=999" target="_blank" rel="noopener">${tr('官網・登壇拜將','Official specialization guide')} ↗</a>
        <a href="https://str.uj.com.tw/guide.php?class=195&amp;id=1006" target="_blank" rel="noopener">${tr('官網・漢魏爭鋒開荒','Official opening guide')} ↗</a>
      </details>`
  }
  function show(routeId){
    const o=byId.get(Number(routeId))||options[0]
    const hero=name(o.id), key='sango.s3.traits.'+o.id
    const title=tr('登壇拜將','Officer Specialization')
    document.title=hero+' · S3 '+title+' · '+tr('九州攻略誌','Nine Provinces')
    const link=id=>`<a href="${path(id)}" ${id===o.id?'aria-current="page"':''}>
      <img alt="" src="/heroes/portrait/${id}.png">
      <strong>${name(id)}</strong><small>${label(byId.get(id).team)}</small></a>`
    const roster=([zh,eng,href,ids])=>`<a href="${href}"><b>${tr(zh,eng)}</b>
      <span>${ids.map(name).join(tr('、',', '))}</span><span aria-hidden="true">›</span></a>`
    const traitRow=([code,heading,description])=>`<label><input type="checkbox" value="${code}">
      <span class="apIcon ${code}" aria-hidden="true"></span>
      <span><strong>${label(heading)}</strong><span>${label(description)}</span></span></label>`
    root.innerHTML=`<header class="apHeading"><h2>${title}</h2><small>${tr('S3 漢魏爭鋒 · 校尉解鎖','S3 Han–Wei Clash · Colonel')}</small></header>
      <p class="apLead">${tr('先選最常上場的主力。兩隊出勤相近，優先選已開對應兵書或專武的武將。拜將後無法更改，同隊放兩位以上會讓拜將特性全部失效。','Start with your most-used team. If tied, favor a general with the required book or weapon unlocked. Your choice is final. Two specialized generals in one unit disable all its traits.')}</p>
      <nav class="apChoices" aria-label="${tr('依主力陣容選擇拜將','Pick a general by team')}">${options.map(item=>link(item.id)).join('')}</nav>
      <div class="apColumns">
        <div class="apAdvice">
          <header><h3>${hero}</h3><a href="#heroes-${o.id}" data-hero="${o.id}">${tr('武將介紹','General profile')} ›</a></header>
          <p>${label(o.pick)}</p>
          <div class="apPoints"><b>${stat(o)}</b><p>${label(o.points)}</p></div>
          <h4>${tr('專精條件','Mastery requirement')} · ${type(o)}${tr('「',' · ')}${requirement(o)}${tr('」','')}</h4>
          <p>${label(o.play)}</p>
          <h4>${tr('推薦配隊','Suggested lineups')}</h4>
          <div class="apTeams">${o.links.map(roster).join('')}</div>
        </div>
        <div class="apLog">
          <header><h3>${tr('研習紀錄','Trait log')}</h3><b id="apCount" aria-live="polite"></b></header>
          <p>${tr('花 1 兵法點隨機取得 1 項，無法指定順序。勾選已取得的特性，紀錄只存在此瀏覽器。','Spend 1 Tactics Point for a random trait. You cannot choose the order. Tick earned traits to track them in this browser.')}</p>
          <div class="apTraits">${traits(o).map(traitRow).join('')}</div>
        </div>
      </div>
      <div class="apNotes">${renderRules()}</div>`
    let saved=memory.get(key)||''
    try{saved=localStorage.getItem(key)??saved}catch{}
    const learned=new Set(saved.split(','))
    const boxes=[...root.querySelectorAll('.apTraits input')]
    function count(save){
      const active=boxes.filter(b=>b.checked).map(b=>b.value)
      root.querySelector('#apCount').textContent=active.length+' / '+boxes.length
      if(!save)return
      const value=active.join(',')
      memory.set(key,value)
      try{localStorage.setItem(key,value)}catch{}
    }
    for(const box of boxes){
      box.checked=learned.has(box.value)
      box.onchange=()=>count(true)
    }
    count(false)
  }
  return {show,profileLink,lineupLink,searchIndex}
})()
