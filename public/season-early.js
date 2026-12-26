const seasonEarly = {
  s2: [
    {
      id: 'books',
      title: ['典籍研習', 'Tome Study'],
      tag: ['個人養成', 'Growth'],
      intro: ['四本典籍選一本。歷練隨時間累積，打資源地流寇、拆城防、賺武勳也能取得。每日有上限，累積後換學識點。', 'Choose one profession. Earn experience over time, from land battles, sieges and merits. A daily cap applies. Spend the resulting study points on skills.'],
      tip: ['先問聯盟缺哪個職位。想換點法可重置技能，冷卻 48 小時。想換整本典籍，要另看遊戲內的重選機會。', 'Check which role your alliance needs. A skill reset has a 48-hour cooldown. Switching professions requires a separate chance to choose a new tome.'],
      rows: [
        ['破軍', 'Vanguard', '常打前線就選破軍。開荒先設軍屯供隊友採集，會戰前開以戰養戰，兵力不足再用馳援整軍。', 'Set up farms for allies, use Spoils of War before a clash and Reinforce when troops run low.'],
        ['濟世', 'Medic', '喜歡支援就先研藥，集合前把藥匣送給長時間作戰的盟友。負責補給點時，留重整兵甲應付消耗戰。', 'Brew remedies and send medicine boxes to frontline allies before a rally. Save Restock for long fights at supply points.'],
        ['玄工', 'Engineer', '負責攻城就先強化器械。守城時把陷坑放在敵軍必經的窄路，和盾兵約好攔截位置。', 'Upgrade siege engines for attacks. On defense, place traps in narrow approaches and tell your shields where to intercept.'],
        ['詭謀', 'Strategist', '適合能盯戰況的玩家。主力進場前先派疑兵牽制側翼，等敵軍轉向，再配合盟友突襲。', 'Send decoys to a flank before the main push. Coordinate a raid as soon as enemy units turn away.']
      ],
      refs: ['guide:990', 'guide:995'],
      client: '143840',
      links: [['#jobs', '典籍配點', 'Profession builds'], ['#alliance', '聯盟分配', 'Role planner']]
    },
    {
      id: 'troops',
      title: ['特殊兵種', 'Special Units'],
      tag: ['部曲搭配', 'Lineups'],
      intro: ['對應兵營升到 12 級，就能解鎖該兵種的三種分支。弓、盾、騎共九種，先升主力隊用得到的兵營。', 'Each level 12 barracks unlocks three special units for its troop type. Start with the barracks your main team uses.'],
      tip: ['龍鳳弓有盾隊保護就用控弦士，在遠處站穩疊傷。經常沿橋梁或高地轉移，換無當飛軍更容易吃到地形增傷。', 'Use Marksmen behind shields for Dragon & Phoenix. If you move often between bridges and high ground, switch to Wudang Corps for terrain bonuses.'],
      rows: [
        ['弓兵', 'Archers', '控弦士適合定點輸出，無當飛軍適合爭地形。飛鳶射手能飛越障礙，先找好安全落點再接戰。', 'Marksmen hold a firing line. Wudang Corps exploit terrain. Pick a safe landing spot before sending Kite Archers over obstacles.'],
        ['盾兵', 'Shields', '防騎兵繞後選大戟士，扛遠程集火選鐵甲兵。自己能帶兩隊盾並保持距離夠近，再用巨盾兵分攤傷害。', 'Halberdiers pin cavalry and Ironclads absorb ranged fire. Greatshields share damage with another shield unit you control nearby.'],
        ['騎兵', 'Cavalry', '追擊散兵選虎豹騎，友軍能集結多隊象騎兵再跟著選象騎。白馬義從要繞到敵軍背後發動普攻。', 'Chase stragglers with Tiger & Leopard Cavalry. Group War Elephants together. Attack from behind with White Horse Riders.']
      ],
      refs: ['guide:983', 'guide:995'],
      client: '143820',
      links: [['#bows', '弓兵配隊', 'Archers'], ['#shields', '盾兵配隊', 'Shields'], ['#riders', '騎兵配隊', 'Cavalry']]
    },
    {
      id: 'beasts',
      title: ['神獸臨世', 'Divine Beasts'],
      tag: ['聯盟協作', 'Alliance'],
      intro: ['聯盟攻下有神獸的城池後，從城池面板發起挑戰。限時一小時，可持續派兵參戰，成功後解鎖對應神獸。', 'Capture a city with a beast and start its challenge from the city panel. Keep sending troops during the one-hour fight to tame it.'],
      tip: ['成員每天用糧草捐仙丹，官員集中升級常用神獸。通靈需要時間，先在己方領地召喚，再讓主力接戰。', 'Donate grain for elixirs daily. Officers should level the beast they use most and summon it on alliance land before the main force engages.'],
      rows: [
        ['玄武', 'Black Tortoise', '守橋、守隘口時讓玄武先承傷。用嘲諷牽住敵軍，再沿敵人聚集的路線衝撞眩暈。', 'Hold a bridge or pass. Taunt incoming troops and charge through the cluster to stun them.'],
        ['白虎', 'White Tiger', '主力集結後再放振奮，讓更多友軍同時取得攻防與移速加成，趁敵軍退後時追擊。', 'Wait for allies to gather, then boost their damage, protection and speed for the chase.'],
        ['麒麟', 'Qilin', '麒麟射程長但防禦低，讓盾兵擋在前方，火雨瞄準敵軍密集處。守城時優先打敵軍部曲。', 'Keep the fragile Qilin behind shields. Aim its fire rain at packed enemy units.'],
        ['召回', 'Recall', '神獸無法攻城或打野怪。血量偏低時先拉離戰鬥，再召回神獸閣休整，交戰中無法主動召回。', 'Beasts cannot attack structures or neutral enemies. Pull a wounded beast out of combat before recalling it to recover.']
      ],
      refs: ['guide:988'],
      client: '143464'
    },
    {
      id: 'weather',
      title: ['氣象令', 'Weather Decrees'],
      tag: ['聯盟戰術', 'Tactics'],
      intro: ['聯盟討伐黑山軍成功後可得氣象令。每次消耗一枚，四種計策共用冷卻時間和賽季使用次數。', 'Defeat the Black Mountain Army to earn Weather Decrees. Each cast costs one. All four effects share a cooldown and a seasonal limit.'],
      tip: ['多數效果對雙方都生效。官員先確認友軍的兵種、行軍方向與撤退路線，再公告施放範圍，讓盟友提前站位。', 'Most effects hit both sides. Check allied troop types and retreat routes, then mark the area before casting so allies can reposition.'],
      rows: [
        ['狂風大作', 'Gale', '部曲移速下降，遠程射程增加。己方弓兵多、盾隊已站穩時再開，讓敵騎多走一段路。', 'Wind slows movement and extends ranged attacks. Cast once shields are in place and your archers outnumber theirs.'],
        ['晦雨連天', 'Downpour', '雨勢會拖慢飛行兵。看到敵方飛鳶射手準備越河繞後，先讓弓隊守住落點，再用雨拖延。', 'Rain slows flying units. Cover the landing zone with archers before slowing enemy Kite Archers crossing a river.'],
        ['雲遮霧障', 'Fog', '霧中雙方遠程射程縮短。近戰隊要搶窄橋時用霧掩護，己方弓隊也要跟著往前調整射位。', 'Fog shortens ranged attacks for both sides. Cover a melee push across a bridge and move your archers closer.'],
        ['千里冰封', 'Deep Freeze', '選有聯盟領地的州，在河面碎冰處施放，另闢渡河路線。開始融冰就無法再上冰，先安排回程。', 'Target broken ice in a province with alliance land to open a crossing. Plan the return trip before thawing blocks entry.']
      ],
      refs: ['guide:991'],
      client: '143470'
    },
    {
      id: 'tianshu',
      title: ['天樞奪玄', 'Tianshu Raid'],
      tag: ['聯盟爭奪', 'Objectives'],
      intro: ['爭奪時段開啟後，聯盟在天樞台範圍內持續維持部曲數量優勢，佔領進度就會增加。各台提供的增益不同。', 'During the contest, keep more alliance units inside the zone than your rivals to build capture progress. Each site grants a different bonus.'],
      tip: ['人少時集中搶一座能幫助主戰線的天樞台。先派盾隊進圈，弓隊在圈內集火，留一批機動隊補位。', 'With limited turnout, focus on one site that helps the main front. Send shields in first, keep archers inside and reserve mobile units for relief.'],
      rows: [
        ['搶進度', 'Capture', '佔領達 100% 即可拿下。騎兵在圈外牽制援軍即可，主力追出圈可能讓敵方反超部曲數。', 'Reach 100% to claim the site. Let cavalry delay reinforcements outside while the main force stays in the zone.'],
        ['守到結束', 'Hold', '結束時若沒有聯盟佔滿，就比誰進度高。換防讓新隊先到，殘兵再撤，領先時更要守住圈內人數。', 'If no alliance reaches 100%, the highest progress wins. Bring relief units in before wounded units leave.']
      ],
      refs: ['guide:995'],
      client: '143294'
    },
    {
      id: 'qimen',
      title: ['奇門遁甲', 'Esoteric Divination'],
      tag: ['個人挑戰', 'Solo'],
      intro: ['每輪隨機指定陣營，從該陣營選一名起始武將。進場消耗一次挑戰機會，每日零點重置次數。', 'Each round assigns a random faction. Pick a starting general from it. Each run costs one attempt, and attempts reset at midnight.'],
      tip: ['起始武將只保留星級，優先選星級高、能穩定打完多場的武將。驅散迷霧要花預備兵，先找下一層出口。', 'Only the starting general’s stars carry over. Pick a high-star general who can survive repeated fights. Clearing fog costs reserves, so find the exit first.'],
      rows: [
        ['探索', 'Explore', '每層先沿同一方向開路，減少重複探索。兵力偏低就直接往下一層，避免為了多看一個事件耗盡兵力。', 'Scout one route at a time. If troops run low, take the exit instead of spending the last reserves on another event.'],
        ['衝榜', 'Rank', '每輪用最佳成績排名。先確保拿到想要的通關獎勵，再用剩下次數試不同路線，結算前記得挑戰。', 'Only your best run counts each round. Secure the reward tier you want, then try riskier routes before the round closes.']
      ],
      refs: ['guide:995', 'notice:12047'],
      client: '143636'
    },
    {
      id: 'wuchao',
      title: ['烏巢之戰', 'Assault on Wuchao'],
      tag: ['小隊競技', '3v3'],
      intro: ['活動期間每日 21 至 23 時可單排或組隊。每人最多派三隊，三對三打八分鐘，靠佔塔、擊殺和運糧得分。', 'Queue solo or with friends from 9 to 11 pm on event days. Each player fields up to three units. Score through towers, kills and grain deliveries in an eight-minute 3v3.'],
      tip: ['三人先分守塔、運糧、掩護。開局一起拿最近的塔，確保有地方交糧和補兵，再派兩人爭中央軍糧。', 'Assign a defender, a carrier and an escort. Secure the nearest tower for deliveries and healing, then send two players to contest grain in the center.'],
      rows: [
        ['佔塔', 'Towers', '塔內部曲較多的一方累積佔領進度，拿下後持續得分。殘兵輪流到己方塔旁治療點補滿再回防。', 'Outnumber enemies inside a tower to capture it and earn steady points. Rotate wounded units through the nearby healing point.'],
        ['搶糧', 'Grain', '取糧時受到傷害就會中斷，護送者先纏住敵軍。運糧途中移速固定，選回己方哨塔最安全的路。', 'Damage interrupts pickup. Keep enemies off the carrier, then take the safest route to a friendly tower. Carrying speed is fixed.'],
        ['配隊', 'Lineup', '場內不開放特殊兵種，天賦也不生效。武將星級、覺醒與專武技能等級會沿用，優先帶養成完整的隊伍。', 'Special units and talents are disabled. Stars, awakening levels and weapon skill levels carry over, so bring your best-developed teams.']
      ],
      refs: ['guide:993'],
      client: '143468'
    },
    {
      id:'barriers',title:['聯盟拒馬','Barricades'],tag:['軍械改動','Engineering'],
      intro:['凌空對決的聯盟軍械新增拒馬。敵軍行經會被攔住並強制拆除，拆完才可通行。聯盟軍械移除陷坑，玄工個人技能另計。','Aerial Clash adds alliance barricades. Enemies must stop and destroy one to pass. This replaces alliance traps. Engineer abilities are separate.'],
      tip:['優先封橋頭和烽火臺側翼，把弓兵放在能射到拒馬的位置。讓敵軍停下拆除時，後排就有時間集火。','Block bridges and beacon approaches within range of friendly archers. Focus enemies as they stop to dismantle the barrier.'],
      rows:[
        ['佈設','Placement','由有軍械權限的官員在聯盟領地安排製造與佈設，盟友協助加速。先確認敵人是否能繞路。','Officers with engineering rights build and deploy inside alliance territory. Allies can accelerate production. Check for bypasses first.'],
        ['進攻','Breaking through','盾隊先接敵，騎隊找側道。拆除前先確認敵弓位置，別讓後排同時擠在路口。','Lead with shields and look for a cavalry flank. Locate enemy archers before stacking units at the crossing.']
      ],
      refs:[],client:'143844、ZH12 129078',links:[['#xuangong','玄工配點','Engineer builds']]
    },
    {
      id:'scepter',title:['權杖羈絆','Scepter Bonds'],tag:['比武大會','Tournament'],
      intro:['比武大會完成指定預備賽後可選權杖。凌空對決加入權杖羈絆，需要派上指定武將並符合條件才有效。','Complete the required preliminaries to choose a scepter. Aerial Clash adds bonds that depend on fielding specified generals.'],
      tip:['先排好本屆主隊，再從三個權杖中挑能穩定生效的。三個都不合再用一次重抽機會。','Plan the lineup first. Pick a consistently active option from the three offers. Use the single reroll if none fit.'],
      rows:[
        ['看條件','Activation','多把權杖可以同時生效。優先找同一支主隊能一起啟動的組合。','Multiple scepters can activate together. Favor overlaps that work on the same core team.'],
        ['換人前','Substitutes','選到的效果保留到本屆結束，換武將後仍要符合啟動條件。與大地圖的陣營羈絆分開判斷。','Choices last for this tournament. Check eligibility again when swapping generals. Map faction bonds use separate rules.']
      ],
      refs:[],client:'143845、ZH10 1050161–1050162'
    }
  ],
  s3: [
    {
      id: 'factions',
      title: ['漢魏對抗', 'Han–Wei Clash'],
      tag: ['落州組隊', 'Matchmaking'],
      intro: ['匹配後系統分派曹魏或蜀漢，每方有三個出生州。可在本陣營內換州，再起或跨州加盟都不能換陣營。', 'Matchmaking assigns you to Wei or Shu Han. Choose one of its three starting provinces. You may change provinces, but cannot switch sides.'],
      tip: ['想和朋友同服，先在戰隊組建期間加入同一隊。匹配後名單會鎖定，公示時再核對隊長預選的出生州。', 'Join the same squad as your friends before matchmaking locks the roster. Check the captain’s chosen province when results appear.'],
      rows: [
        ['戰隊名額', 'Squad size', '台服這批戰隊上限 120 人，跨區最多 24 人，須同賽季且同時結算。跨區成員用隊長角色 ID 搜尋。', 'The announced batch allowed 120 members, up to 24 from other zones with the same season and settlement time. Search by captain ID.'],
        ['三線分工', 'Three fronts', '主戰場分隴右、秦川、荊北。先約定各盟主守哪一線，留一隊機動人員跨線增援，避免三線同時缺人。', 'Divide Longyou, Qinchuan and Jingbei among allied groups. Keep a mobile reserve ready to reinforce whichever front comes under pressure.'],
        ['問鼎名額', 'Season rewards', '城池、精銳首領和山河弈陣都能貢獻陣營積分。即使積分落後，守住指定 7 級或 12 級城仍能爭取問鼎名額。', 'Cities, elite bosses and Realm’s Gambit wins earn faction points. Even the losing side can secure top reward slots by holding designated level 7 or 12 cities.']
      ],
      refs: ['notice:11937', 'guide:1004'],
      client: '143681',
      links: [['#start-s3-prep', '開季準備', 'Season checklist'], ['#start-s3', '打地進度', 'Land levels']]
    },
    {
      id: 'honor',
      title: ['功名晉升', 'Honor Ranks'],
      tag: ['個人養成', 'Growth'],
      intro: ['佔地、參與攻城、討伐賊軍或攻擊敵軍都能累積威望。達到門檻後依序晉升功名，領取獎勵並開放拜將。', 'Earn Prestige by taking land, joining sieges, defeating bandits or attacking enemies. Advance through Honor ranks to earn rewards and unlock Specialization.'],
      tip: ['威望達標就晉升，升階不會扣威望。新上限要到隔天刷新才生效，睡前檢查一次，避免明天少拿。', 'Promote as soon as you qualify. It costs no Prestige, and the higher daily cap starts at the next reset. Check your rank before logging off.'],
      rows: [
        ['開荒期', 'Opening days', '先拿主力能穩定打下的資源地，再跟盟友討伐青州賊、黑山軍。快到每日上限時，把剩餘體力留給開荒。', 'Take land your main team can clear reliably and join alliance bandit hunts. Near the daily cap, save stamina for expansion.'],
        ['交戰期', 'Front lines', '有攻城任務就跟隊打敵方建築。肅清四境開放後，秦川東、西的蠻夷也能補威望，適合錯過攻城的人。', 'Attack enemy structures during sieges. If you miss a rally, fight in eastern or western Qinchuan once Realm Clearance opens.']
      ],
      refs: ['guide:1007', 'guide:999'],
      client: '143686',
      links: [['#appoint', '拜將推薦', 'Specialization picks']]
    },
    {
      id: 'appoint',
      title: ['登壇拜將', 'Specialization'],
      tag: ['武將養成', 'Generals'],
      intro: ['功名到校尉後開放，漢魏爭鋒有五位武將可選。各自累積兵法點，每次隨機研習一項特性，最多五項。', 'Reach Colonel to choose from five generals. Each earns separate Tactics Points. Each study grants one random trait, up to five per general.'],
      tip: ['先拜最常上場的主力，確認前先排好隊伍。選定後無法更改，同隊放兩位已拜將武將會讓拜將特性全數失效。', 'Choose a regular starter first. The choice is final. Putting two specialized generals in the same unit disables all its specialization traits.'],
      rows: [
        ['先選誰', 'First pick', '龍鳳弓、薪火弓選諸葛亮，隱忍弓選郭嘉，桃園盾選關羽，三仙盾選左慈，白門騎選呂布。', 'Choose Zhuge Liang for Dragon & Phoenix or Legacy, Guo Jia for Endurance, Guan Yu for Peach Garden, Zuo Ci for Immortals and Lü Bu for White Gate.'],
        ['研習', 'Study', '帶該將佔地、掃蕩或賺武勳，加快兵法點累積。取得潛能後，諸葛亮、郭嘉、左慈優先智力，關羽、呂布優先武力。', 'Capture or sweep land and earn merits with that general. Spend Potential on INT for Zhuge Liang, Guo Jia or Zuo Ci, and STR for Guan Yu or Lü Bu.'],
        ['專精', 'Mastery', '諸葛亮、關羽、左慈的專精強化兵書，郭嘉、呂布則強化專武。特性只在大地圖生效，烏巢之戰不適用。', 'Mastery improves books for Zhuge Liang, Guan Yu and Zuo Ci, and weapons for Guo Jia and Lü Bu. Traits only apply on the world map.']
      ],
      refs: ['guide:999', 'guide:1006'],
      client: '143786',
      links: [['#appoint', '五將配點與研習紀錄', 'Builds and trait log']]
    },
    {
      id: 'debate',
      title: ['策論爭鋒', 'Strategic Clash'],
      tag: ['聯盟戰術', 'Tactics'],
      intro: ['開服第 9 天開始，共七輪。先拿出生州首府，再確認本輪參選資格。每輪能自選兩張計策，另隨機獲得一張。', 'Seven rounds start on day 9. Secure your starting capital and check eligibility each round. Pick two stratagems and receive a third at random.'],
      tip: ['官員先排本輪攻守目標和備選計策。開輪當天 18 時開始選，20 時公示結束後才能使用。未用的牌在本輪結束後失效。', 'Set objectives and backup picks before selection opens at 6 pm. Use cards from 8 pm after the reveal. Unused cards expire at the end of the round.'],
      rows: [
        ['攻城', 'Siege', '需要搶時間鋪路就選高台急築。主力與投石車已到城下時，用摧城霹靂提高攻城值，集中拆城防。', 'Use Rapid Construction to extend your beacon line. Once units and catapults arrive, boost siege damage to bring down defenses.'],
        ['守線', 'Defense', '烽燧不破能保護指定烽火台和直接相連的台，趁敵軍切斷補給前使用。建造或摧毀中的台不受保護。', 'Protect a key beacon and its direct neighbors before the supply line is cut. Beacons under construction or demolition are excluded.'],
        ['拉長戰線', 'Sustain', '全盟缺預備兵就用兵員廣進，直接補進校場。準備打持久戰則選募勇速征，提早提高募兵速度。', 'Use an immediate reserve grant if the alliance runs short. Before a long campaign, boost recruitment speed instead.']
      ],
      refs: ['guide:1000']
    },
    {
      id: 'gambit',
      title: ['山河弈陣', 'Realm’s Gambit'],
      tag: ['聯盟競技', 'Alliance battle'],
      intro: ['賽季第 13 天起每週一次，共三次。活動開啟時，持有出生州四級首府的聯盟取得當期資格，依出生州配對交戰。', 'Starts on day 13 and runs weekly for three events. Alliances holding their level 4 starting capital at the opening qualify and face a rival province.'],
      tip: ['三場同時打，每場最多 50 人。若有 80 人能到，可先分 27、27、26 人，每場都配指揮和守點隊，公示前再調整。', 'Three matches run at once with up to 50 players each. For 80 active players, try 27, 27 and 26. Assign a leader and defenders to each before rosters lock.'],
      rows: [
        ['進場', 'Deployment', '每人最多派兩隊，場內戰鬥不消耗預備兵、虎符和糧草。建議一隊負責站點，另一隊機動支援。', 'Bring up to two units each. Battles cost no reserves, Tiger Tallies or grain. Use one unit to hold and one to reinforce.'],
        ['爭奪據點', 'Capture', '雙方都在圈內時進度會暫停，先清掉敵隊。望樓提供增益，龍驤將臺持續給高分，拿下後記得留兵。', 'Rival units in the zone stall capture. Clear them first. Towers grant buffs and the central platform generates high points, so leave defenders.'],
        ['擊殺戍衛', 'Guards', '附近沒有需要支援的據點時，再派機動隊打戍衛賺分。玄甲銳士有範圍傷害，集結分攤後能拿限時增益。', 'Hunt guards between objectives. Group up to share the heavy guard’s area damage and earn a temporary buff.']
      ],
      refs: ['guide:1005', 'guide:1007'],
      client: '143704'
    },
    {
      id: 'purge',
      title: ['肅清四境', 'Realm Clearance'],
      tag: ['陣營協作', 'Faction'],
      intro: ['天下大勢第六至第九階段，從主城調兵到出生州所屬的補給大營，前往秦川東、西清剿蠻夷。', 'During campaign stages 6 to 9, transfer troops from your city to your starting province’s supply camp and hunt raiders in eastern and western Qinchuan.'],
      tip: ['平日先單打遊牧戍營拿個人獎勵。精銳出現時約 5 至 10 位盟友一起打首領，為陣營得分，也能取得拍賣道具。', 'Clear roaming camps solo for personal rewards. Rally 5 to 10 allies against elite bosses for faction points and auction loot.'],
      rows: [
        ['普通戍營', 'Regular camps', '每日 9 時起出現，清完一批還會再刷新。同陣營一起參戰也能拿個人獎勵，達每日上限後就留兵備戰。', 'Regular enemies appear from 9 am and respawn after a clear. Allies who take part can earn rewards too. Save troops once you reach the daily cap.'],
        ['精銳戍營', 'Elite camps', '精銳出現當天 19 時至午夜可打，三天後再刷新。指揮先標記營地、約好集合時間，等隊友到齊再開。', 'Elites are available from 7 pm to midnight on spawn days and return three days later. Mark the camp and rally before engaging.']
      ],
      refs: ['guide:1005', 'guide:1007'],
      client: '143487'
    },
    {
      id: 'terrain',
      title: ['地道與要地', 'Tunnels & Strongholds'],
      tag: ['地圖攻防', 'Map tactics'],
      intro: ['隴右、秦川、荊北各有一處戰略要地。城池大營控制出入口，要地內無法鋪烽火台，得先搶下外圍連線城池。', 'Each of the three fronts has a strategic point with camp entrances. Beacons cannot cover the interior. Secure a connected outer city first.'],
      tip: ['指揮分別標記行軍路線與烽火台推進路線。騎兵可以先穿過戍烽隘騷擾後方，主力留下攻佔關聯城。', 'Mark troop routes and beacon routes separately. Send cavalry through the pass to harass the rear while the main force captures the linked city.'],
      rows: [
        ['地道遠征', 'Tunnels', '每個戰場雙方各有八條地道。跨線救援優先看中段三號、四號地道，先派人確認出口安全再送主力。', 'Each faction has eight tunnels per front. Check central tunnels 3 and 4 for reinforcements and scout the exit first.'],
        ['戍烽隘', 'Beacon pass', '部曲能過，烽火台領地會被攔住。守方保住關聯城，就能從隘口反擊，優先拆敵人中段的烽火台。', 'Units can pass freely, but beacon territory stops here. Hold the linked city and counterattack the middle of the enemy beacon line.'],
        ['戰略要地', 'Strategic point', '佔領連線城後從指定哨塔宣戰。得手後用附屬大營調兵補給，大營補給額度獨立，留兵防敵軍接壤。', 'Declare war from the designated tower. Once captured, use the attached camps for transfers and separate supply reserves. Guard their borders.']
      ],
      refs: ['guide:1005', 'guide:998'],
      client: '143691'
    },
    {
      id:'legacy',title:['典籍與硬沙地','Tomes & Hard Sand'],tag:['延續與改動','Returning features'],
      intro:['漢魏爭鋒保留典籍，主城等級與累計取得的學識點決定何時可進階。地圖另有硬沙地，騎兵在上面行軍能加速。','Tomes return in Han–Wei Clash. City level and accumulated knowledge determine advancement. Hard sand speeds up cavalry movement.'],
      tip:['聯盟分路時把機動騎安排在硬沙地附近。提前標示集結位置，等盾弓進入支援距離再衝。','Assign mobile cavalry to hard-sand routes. Mark the rally point first and wait until shields and archers are close enough to support the charge.'],
      rows:[
        ['典籍進階','Advancement','典籍共五階。卡住時核對主城等級與已取得的點數，先補缺少的條件。','Check both the city and total points earned to progress through five tiers.'],
        ['改季提醒','Next scenario','群英並起會關閉典籍。到 S4 再按主隊選戰意技與勢力特性。','Heroes Arise disables tomes. Choose battle skills and faction traits in S4.']
      ],
      refs:[],client:'143789–143790、143741',links:[['#jobs','典籍配點','Profession builds'],['#seasons-s4-traits','S4 勢力特性','S4 faction traits']]
    }
  ]
}
