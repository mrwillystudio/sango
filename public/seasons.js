// Compact season index. Only one guide is rendered, with a shareable route per topic.
const seasonGuide = (() => {
  const root=document.getElementById('seasons')
  const label=pair=>tr(...pair)
  const pages={
    s2:{tab:['S2','S2'],title:['S2 凌空對決','S2 Aerial Clash'],art:[1004,1032],topics:seasonEarly.s2,
      lead:['先定主力兵種與典籍。聯盟再分配神獸、氣象令與控點任務。','Choose a unit and profession. Coordinate beasts, weather and objectives with your alliance.']},
    s3:{tab:['S3','S3'],title:['S3 漢魏爭鋒','S3 Han–Wei Clash'],art:[1071,1072],topics:seasonEarly.s3,
      lead:['先升功名、選拜將。聯盟搶出生州州府，準備策論爭鋒與山河弈陣。','Raise your rank and pick a general. Secure the provincial capital for alliance contests.']},
    s4:{tab:['S4','S4'],title:['S4 群英並起','S4 Heroes Arise'],art:[1019,1045],topics:seasonFour,
      lead:['本劇本暫停典籍。開荒先升民心，出城前配戰意技，再按主隊選勢力特性和羈絆。','Tomes are off this season. Build public support, equip skills before marching and match traits and bonds to your team.']},
    common:{tab:['逐鹿共通','Shared'],title:['逐鹿跨劇本系統','Across scenarios'],art:[1013,1012],topics:seasonCommon,
      lead:['台服 S3 起進入逐鹿。武魄、重構有台服公告，標示「客戶端線索」的項目仍待確認開放批次。','Contention begins with S3 in Taiwan. War Spirits and Star Stone resets are confirmed. Client-only entries await a rollout date.']},
    future:{tab:['後續前瞻','Preview'],title:['後續劇本前瞻','Scenario previews'],art:[1075,1074],topics:seasonFuture,
      lead:['台服 S5 以後的順序待公告。Z 編號沿用陸服，僅供備戰參考。部分玩法已整合到台服 S4。','Taiwan’s order after S4 is unconfirmed. Z numbers refer to mainland China. Some mechanics already appear in Taiwan’s S4.']}
  }
  const link=(k,id)=>'#seasons-'+k+(id?'-'+id:'')
  const aliases={
    s2:'S2 賽季二 第二季',s3:'S3 Z3 賽季三 第三季 逐鹿',s4:'S4 Z4 賽季四 第四季 逐鹿',
    common:'台服 逐鹿 S3 S4 跨劇本',future:'陸服 台服未定 後續賽季 新賽季 預測 S5+'
  }
  function searchIndex(add){
    for(const [k,page] of Object.entries(pages)){
      const words=[...page.title,...page.tab,aliases[k],'賽季新系統 玩法 解鎖'].join(' ')
      add(label(page.title)+' · '+tr('新系統','Systems'),link(k),page.lead.join(' '),words)
      for(const o of page.topics){
        const extra=o.id==='bonds'?'羈絆試算 龍鳳弓 孫權 張春華 Jiang Wei Pang Tong Sun Quan':o.id==='will'?'戰意技能 鎮岳踏':o.id==='appoint'?'武將舉薦 拜降':''
        add(label(page.tab)+' · '+label(o.title),link(k,o.id),
          [words,extra,...o.intro,...o.tip,...o.rows.flat()].join(' '),[...page.tab,...o.title,...o.tag,...o.rows.map(r=>r.slice(0,2)).flat()].join(' '))
      }
    }
    seasonRolls.forEach(([zh,eng,,,stats],i)=>{
      add(tr('S4 洗練 · '+zh,'S4 Refining · '+eng),'#seasons-s4-reroll-'+i,'戰意技 戰意技能 鐵砂 被動 洗鍊 戰意回復 '+stats.flat().join(' '),[zh,eng,...stats.map(stat=>stat[0])].join(' '))
    })
  }
  const sourceUrl=ref=>{
    const [type,num]=ref.split(':')
    const tw='https://str.uj.com.tw/'
    if(type==='guide')return tw+'guide.php?class='+(+num>=1008?196:+num>=998?195:194)+'&id='+num
    if(type==='notice'||type==='news')return tw+'news-content.php?class='+(type==='notice'?'02':'01')+'&news='+num
    if(type==='event4')return 'https://event.uj.com.tw/str_S004heroes/'
    if(type==='tap')return 'https://www.taptap.cn/moment/'+num
    return ref
  }
  function source(ref,i){
    const url=sourceUrl(ref)
    const where=url.includes('taptap.cn')?tr('陸服公告','CN announcement'):
      url.includes('event.uj.com.tw')?tr('台服賽季專頁','TW overview'):
      url.includes('guide.php')?tr('台服攻略','TW guide'):
      url.includes('str.uj.com.tw')?tr('台服公告','TW announcement'):tr('陸服報導','CN report')
    return '<a href="'+url.replaceAll('&','&amp;')+'" target="_blank" rel="noopener noreferrer">'+(i+1)+' · '+where+' ↗</a>'
  }
  const factions={蜀:'Shu',魏:'Wei',吳:'Wu',群:'Warlords'}
  const presets=[
    ['龍鳳弓','Dragon & Phoenix',1003,1032,1047],
    ['三蜀弓','Shu Archers',1003,1032,1071],
    ['隱忍弓','Endurance',1004,1006,1072],
    ['江東盾','Jiangdong',1017,1045,1019],
    ['白門騎','White Gate',1002,1034,1070]
  ]
  const roster=heroCatalog.items.filter(h=>h.season)
  const generals=new Map(roster.map(h=>[h.id,h]))
  let selected=presets[0].slice(2)
  function bonds(){
    const panel=root.querySelector('.sgBond')
    const team=selected.map(id=>generals.get(id))
    const count=camp=>team.filter(g=>g.camp===camp).length
    const match=Object.keys(factions).find(camp=>count(camp)>=2)
    const strength=match?(count(match)-1)*50:0
    const heroName=h=>tr(h.name,h.en)
    const options=id=>Object.entries(factions).map(([camp,english])=>{
      const members=roster.filter(h=>h.camp===camp).sort((a,b)=>heroName(a).localeCompare(heroName(b),tr('zh-TW','en')))
      return `<optgroup label="${tr(camp,english)}">${members.map(h=>`<option value="${h.id}" ${id===h.id?'selected':selected.includes(h.id)?'disabled':''}>${heroName(h)}</option>`).join('')}</optgroup>`
    }).join('')
    const slot=(h,i)=>`<label><img alt="" src="/heroes/portrait/${h.id}.png"><span>${tr(h.camp,factions[h.camp])}</span>
      <select data-slot="${i}" aria-label="${[tr('主將','Lead'),tr('副將一','Deputy 1'),tr('副將二','Deputy 2')][i]}">${options(h.id)}</select></label>`
    const preset=([zh,eng,...ids],i)=>`<button type="button" data-team="${i}" aria-pressed="${ids.every((v,j)=>v===selected[j])}">${tr(zh,eng)}</button>`
    const msg=match?tr('建議裝備'+(match==='群'?'群雄':match+'國')+'羈絆 · '+count(match)+' 名同陣營','Equip '+factions[match]+' · '+count(match)+' matching'):
      tr('三人不同陣營，無法啟動','Three different factions · inactive')
    panel.innerHTML=`<div class="sgSamples">${presets.map(preset).join('')}</div>
      <div class="sgRoster">${team.map(slot).join('')}</div>
      <output><b>${msg}</b><strong>${strength}%</strong></output>
      <small>${tr('試算為羈絆啟動比例。下方列出滿額效果，四種滿額皆另有 2% 部曲增傷及減傷。','Estimated activation only. At full effect, each bond also grants 2% damage and mitigation in addition to the effects below.')}</small>`
    root.querySelectorAll('.sgRows [data-row]').forEach((row,i)=>{
      row.classList.toggle('isMatch',match===['蜀','魏','吳','群'][i])
    })
    panel.onclick=e=>{
      const b=e.target.closest('button[data-team]')
      if(!b)return
      const n=b.dataset.team
      selected=presets[n].slice(2)
      bonds()
      panel.querySelector('[data-team="'+n+'"]').focus({preventScroll:true})
    }
    panel.onchange=e=>{
      const i=e.target.dataset.slot
      const id=Number(e.target.value)
      if(!generals.has(id)||selected.includes(id))return
      selected[i]=id
      bonds()
      panel.querySelector('[data-slot="'+i+'"]').focus({preventScroll:true})
    }
  }
  function rollPanel(index){
    const pick=seasonRolls[Number(index)]||seasonRolls[0]
    const [zh,eng,cost,rate,stats]=pick
    return `<div class="sgRoll">
      <nav aria-label="${tr('戰意技洗練選擇','Select a skill to refine')}">
        ${seasonRolls.map((skill,i)=>`<a href="#seasons-s4-reroll-${i}" ${pick===skill?'aria-current="page"':''}>${tr(skill[0],skill[1])}</a>`).join('')}
      </nav>
      <h4>${tr(zh,eng)} · ${tr('先留前兩項','Prioritize the first two')}</h4>
      <p>${tr('消耗 '+cost+' 戰意，每分鐘回復 '+rate+'。從零約 '+cost/rate+' 分鐘可用，未計減耗與返還。','Costs '+cost+' and restores '+rate+' per minute. About '+cost/rate+' min from zero before discounts or refunds.')}</p>
      <ol>${stats.map(([name,desc,en],j)=>`<li><b>${j+1} ${name}</b><span>${tr(desc,en)}</span></li>`).join('')}</ol>
    </div>`
  }
  function show(hash){
    const [,query,id,roll]=hash.split('-')
    const k=Object.hasOwn(pages,query)?query:'s4'
    const page=pages[k]
    const current=page.topics.find(o=>o.id===id)||page.topics[0]
    const isBond=k==='s4'&&current.id==='bonds'
    const [key,detail]=[label(page.title),label(current.title)]
    document.title=detail+' · '+key+' · '+tr('九州攻略誌','Nine Provinces')
    const topicLink=(o,i)=>`<a href="${link(k,o.id)}" ${o===current?'aria-current="page"':''}><small>${String(i+1).padStart(2,'0')}</small><span>${label(o.title)}</span></a>`
    const row=([zh,eng,body,text],i)=>{
      const n=current.id==='will'?seasonRolls.findIndex(s=>s[0]===zh):-1
      const action=n<0?'':`<a href="#seasons-s4-reroll-${n}" aria-label="${tr(zh+'洗練建議','Refine '+eng)}">${tr('洗練建議','Refining')} ›</a>`
      return `<div data-row="${i}"><dt>${tr(zh,eng)}${action}</dt><dd>${tr(body,text)}</dd></div>`
    }
    const more=[...(current.links||[])]
    if(k==='s2'||k==='s3')more.push(['#start-'+k,'本季開荒','Season start'])
    if(k==='future'&&current.id==='sparks')more.push(['#seasons-s4-sparks','台服 S4 星火','Taiwan S4 scoring'])
    if(k==='s4'&&current.id==='bonds')more.push(['#bows-1-1','龍鳳弓配隊','Dragon & Phoenix'])
    if(k==='common'&&current.id==='soul')more.push(['#heroes-1013','曹操','Cao Cao'],['#heroes-1019','孫策','Sun Ce'],['#heroes-1012','周瑜','Zhou Yu'])
    const preview=k==='future'||!current.refs.length
    const sources=[...current.refs]
    if(!preview&&k!=='common'&&!sources.includes('notice:11937'))sources.push('notice:11937')
    root.innerHTML=`<div class="sgHead">
        <h2>${tr('賽季新系統','Season Guide')}</h2>
        <nav class="sgTabs" aria-label="${tr('選擇賽季','Select season')}">${Object.entries(pages).map(([s,info])=>`<a href="${link(s)}" ${s===k?'aria-current="true"':''}>${label(info.tab)}</a>`).join('')}</nav>
      </div>
      <div class="sgHero">
        <div class="sgArt" aria-hidden="true">${page.art.map(id=>`<img src="/heroes/portrait/${id}.png" alt="">`).join('')}</div>
        <div><h3>${key}</h3><p>${label(page.lead)}</p></div>
      </div>
      <div class="sgBody">
        <nav class="sgTopics" aria-label="${tr('系統與玩法','Systems and modes')}">${page.topics.map(topicLink).join('')}</nav>
        <div class="sgArticle">
          <div class="sgHeading"><h3>${detail}</h3><small class="${preview?'sgPending':''}">${!current.refs.length&&k!=='common'?tr('遊戲資料 · ','Client · '):''}${label(current.tag)}</small></div>
          <p>${label(current.intro)}</p>
          <div class="sgTip"><b>${tr('玩法建議','Recommended play')}</b><p>${label(current.tip)}</p></div>
          ${isBond?'<div class="sgBond"></div>':''}
          ${current.id==='reroll'?rollPanel(roll):''}
          <dl class="sgRows">${current.rows.map(row).join('')}</dl>
          ${more.length?`<div class="sgMore">${more.map(([url,zh,eng])=>`<a href="${url}">${tr(zh,eng)} ›</a>`).join('')}</div>`:''}
          <details id="sgSources"><summary>${tr('版本與資料來源','Version and sources')}</summary>
            <p>${tr('S2～S4 依台服劇本進度標示，實際開放看所在伺服器及天下大勢。配點與戰術為本站建議。','S2–S4 follow the Taiwan progression. Unlocks may depend on your server and world milestones. Builds and tactics are our recommendations.')}</p>
            ${k==='future'?`<p>${tr('陸服劇本順序與台服不同。客戶端出現相關資料，仍須等台服公告確認內容與日期。','Mainland release order differs from Taiwan. Client entries alone do not confirm a Taiwan release or date.')}</p>`:''}
            ${current.client?`<p>${tr('繁中遊戲資料','Traditional Chinese client')} · ${/^\d/.test(current.client)?'ZH14 ':''}${current.client}</p>`:''}
            <div>${sources.map(source).join('')}</div>
          </details>
        </div>
      </div>`
    if(isBond)bonds()
  }
  return {show,searchIndex}
})()
