// Mainland scenario labels are independent of the Taiwan release order.
const seasonFuture = [
  {
    id:'redcliffs', title:['赤壁之戰','Red Cliffs'], tag:['陸服 Z4','CN Z4'],
    intro:['曹操與孫劉兩軍爭奪水道。陸服這一季靠累積威望晉升功名，逐步開放船塢、武將加點和陣容羈絆。','Cao Cao faces the Sun–Liu alliance on the rivers. In this CN scenario, earning prestige unlocks the shipyard, general stat points and formation bonds.'],
    tip:['先和盟友拿下可佔領的碼頭，另派一隊盯中立碼頭。兩軍都能在中立碼頭登岸，前線打贏也要防側襲。','Claim a dock with your alliance and leave a scout at nearby neutral docks. Both sides can land there and flank you.'],
    rows:[
      ['船塢與水戰','Fleet roles','依陸服玩家實戰，盾隊用巨舶承傷，弓隊用鬥艦在後排輸出。飛舟適合搶灘，蒙衝適合靠蘆葦伏擊。','CN players recommend heavy ships for shields and attack ships for archers. Use fast boats for landings and Mengchong ships for reed ambushes.'],
      ['碼頭與士氣','Docks and morale','登離船倒數時別移動或接戰。水上潰敗會降低士氣，拖累移速和射程。連敗先輪換部曲，別在碼頭硬打。','Moving or fighting interrupts boarding and landing. Defeats at sea cost morale, speed and range. Rotate weakened units away from the dock.'],
      ['七星祭風','Seven Star Altars','先留兩支空閒部曲在主城。南屏山按部曲數優勢爭壇，佔住後持續得分。援軍到位再換防，別全隊離壇追人。','Keep two idle units in your city. Outnumber enemies at the altar to take it and score over time. Wait for relief before leaving to chase.'],
      ['陣營積分','Faction points','雄師臨關要護送銳卒抵達敵關，肅清四境則集火精銳戍營首領。分派機動隊護送，主力留給首領和城池。','Escort elite troops to enemy passes and focus the leaders of elite camps. Assign fast units to escort duty and keep your main force on bosses and cities.']
    ],
    refs:['tap:773246690596489005','tap:776158478870774974','tap:768200935410240232'],
    client:'143501、143504、143558、143560、143589、143626、143653'
  },
  {
    id:'tiger', title:['虎步中原','Tiger March'], tag:['陸服 Z7','CN Z7'],
    intro:['陸服在「平亂安民」達初立民信後開放新版拜將。兵悟能改變武將兵種適性，四種典籍也各多兩招主動技能。','Reach the first public trust milestone in Pacification to unlock revised specialization. Troop Insight changes troop aptitude. Each manual gains two active skills.'],
    tip:['先決定想改的兵種，再選一位拜將。研習仍是隨機，拿到兵悟再轉兵。每隊只上陣一位拜將，才有特性效果。','Choose your target troop type before specializing. Study is random, so wait for Troop Insight before switching. Field only one specialized general per unit.'],
    rows:[
      ['兵悟轉兵','Troop Insight','張角轉騎 S 靠嘲諷疊防，呂布轉弓 S 可多打一隊，貂蟬轉盾 S 可群體魅惑。其餘拜將特性只在對應新兵種生效。','Zhang Jiao gains S cavalry and can stack defense. Lü Bu gains S archers and can hit an extra unit. Diao Chan gains S shields and can charm groups. Other traits require the new troop type.'],
      ['個人營寨','Field camps','從主城帶輜重到指定區域搭營，開自動補兵。營內有部曲駐防可防投石車攻擊，但仍怕火攻，守軍要留人止焰。','Bring supplies from home to build a camp in an eligible area. Enable automatic refills. A garrison deters catapults, but keep someone ready to put out fires.'],
      ['詭謀與玄工','Fire and siege','詭謀用火攻奇襲封路，甘霖滌火保營。玄工靠架石攻營拆建築，投石車彈藥有限。遇敵方投石車，請官員在要道設墨守樓。','Use fire to block routes and douse flames near camps. Save limited catapult shots for buildings. Ask officers to place defensive towers against enemy siege fire.'],
      ['濟世與破軍','Control and damage','濟世用巨矢定疆攔截突進，危險時以守為攻保命。破軍遇密集隊形用白虹貫日，友軍可能潰敗前開戰意同魂。','Root charging enemies with the support arrow and use damage protection in danger. Aim Piercing Sun through clusters and activate Soul Link before allied units fall.'],
      ['城池民心','City loyalty','高民心城池易主後，民心會降到最低。奪城後先安排盟友遷入主城，加快民心恢復，再讓機動隊往下一城推進。','A loyal city drops to minimum loyalty on capture. Relocate allied capitals there to speed recovery before sending mobile forces onward.'],
      ['畫地成林','Plant a forest','在己方烽火臺或城池所在州，可用計策暫時造林。先查地塊歸屬，避開別盟領地，再讓點了埋伏的隊伍進林接敵。','Create temporary woods in a province with your beacon or city. Avoid other alliances’ land and bring units with the Ambush talent into the trees.']
    ],
    refs:['tap:821490312672185188','tap:821802648763105641','tap:822168214631876535'],
    client:'143806、143852、143856、143887、143888、143890'
  },
  {
    id:'armor', title:['披甲執銳','Armed and Armored'], tag:['陸服 Z8','CN Z8'],
    intro:['黃巾與大漢在環狀地圖交鋒。特殊兵種能打造兵裝，峽谷則派普通兵組軍團。這個劇本取消了虎步中原的個人營寨。','The Yellow Turbans and Han fight on a ring map. Special troops get gear, while canyon legions use basic troops. Personal field camps are unavailable here.'],
    tip:['鍛鑄工料每天有取得上限，先集中打造主力兵種缺的部位。四件橙裝湊齊後，再替第二隊投入工料。','Crafting materials have a daily cap. Fill missing slots on your main troop type and complete its four orange pieces before investing in a second type.'],
    rows:[
      ['兵裝打造','Crafting','依台服客戶端說明，平亂安民達初立民信可在兵營打造，開放前也能存工料。頭盔加攻、胸甲加防、護腕增傷、靴子減傷。','TW client text lists the first public trust milestone for barracks crafting. Stockpile early. Helmets add attack, chest armor defense, bracers damage and boots damage reduction.'],
      ['兵種專技','Troop skills','同一特殊兵種四個部位都穿橙裝才啟動專技。控弦士靠普攻蓄能，脫戰會清空，讓盾隊先接戰，弓隊站穩再射。','Four orange pieces on one special troop type unlock its skill. Bowmen charge it with basic attacks and lose charge out of combat. Let shields engage first.'],
      ['狹路相逢','Canyon clash','天下大勢解鎖親衛隊後，選三支普通兵部曲組軍團，另用專屬預備兵。先試前盾後弓，出擊前排好站位，進場自動作戰。','Once campaign progress unlocks guards, form a legion of three basic units with separate reserves. Place shields ahead of archers before the automated battle.'],
      ['峽谷接力','Canyon scoring','聯盟佔城並等營地倒數結束，才能在開放時段出擊。軍團推進敵營圈內才得分，無人留圈會掉進度，分批增援比齊撤穩。','Capture the linked city and wait for the camp timer. During battle hours, keep legions inside the enemy circle to score. Stagger reinforcements to avoid losing progress.'],
      ['縱橫之地','Central crossroads','地圖中央可跨區增援。戍烽隘只攔烽火臺領地推進，不擋部曲行軍。派一隊看通道，聯盟主力先取關聯城池再鋪路。','Use the center for cross-region support. Beacon passes block territory expansion but allow troops through. Scout the route while your alliance takes the linked city.']
    ],
    refs:['tap:836304426913235935','tap:837399128194417052','tap:838821574751551680'],
    client:'143921、143926、143935、143937、143941、143971'
  },
  {
    id:'tides', title:['風起潮湧','Rising Tides'], tag:['陸服 Z9','CN Z9'],
    intro:['袁紹、曹操兩軍爭奪水路。赤壁之戰已有水戰，這次新增水寨推進、戰船改造與特性洗練，開船塢後可領五艘輕舸。','Yuan Shao and Cao Cao vie for the rivers. This expands Red Cliffs with linked naval forts, ship conversions and trait rerolls. Unlock the shipyard for five light boats.'],
    tip:['出征前替主力配好戰船，先標出登船與撤退碼頭。陸服預告和台服客戶端對預設民船的說明不同，別把臨時下水當退路。','Equip ships before marching and mark both embarkation and retreat docks. CN previews and TW client text differ on default boats, so plan a safe route.'],
    rows:[
      ['水寨與補給','Naval supply','水面不能鋪烽火臺。先攻下水寨所屬的全部水驛，再沿連線奪臨津戍設補給點。己方據點連通後可用飛渡快速增援。','Beacons cannot extend across water. Take every outpost linked to a naval fort, then capture the riverside garrison for supplies. Fast travel connects allied positions.'],
      ['船型改造','Ship conversion','平亂安民逐步開出八類圖紙，每種高階戰船只能有一艘。改造前先卸船，或把部曲調回主城待命，避免集結時才換船。','Pacification unlocks eight blueprints, with one advanced ship per type. Unequip the ship or return its unit home and idle before converting it.'],
      ['戰船特性','Ship traits','船塢升級逐步開兩個槽位。礪刃石每次洗出兩條選一，可保留舊詞條。兩槽不能同類，追擊隊優先移速，前排先補生存。','Upgrade the shipyard for two slots. Each reroll offers two options or lets you keep the old trait. Types cannot repeat. Favor speed for pursuit and durability up front.'],
      ['戰意技配合','Fleet skills','團戰可和盟友配合，先用戰魂引準備疊層，貫日刃穿過敵陣，焚天雨封住密集區。敵方散開時留招，等下一次集結。','Coordinate with allies. Prepare Soul Link, fire Piercing Sun through enemy lines and rain fire on clusters. Save area attacks when enemies scatter.'],
      ['激流與蘆葦','River terrain','急援走激流加速，伏擊先進蘆葦隱蔽。上下船都要走碼頭，靠岸時先看敵方弓隊位置，避開對方遠程火力。','Ride rapids for speed and hide in reeds for ambushes. Both boarding and landing require docks. Scout shore archers before committing.'],
      ['烽火連城','Beacon chain','謀定後戰開啟後有 48 小時首佔指定關隘，啟動戰備烽燧連線宣戰。此劇本的戰略要地沒有城池大營。','Take a designated pass within the 48-hour window after the Planning milestone to activate a beacon for war declarations. Strongholds lack city camps here.'],
      ['水戰科技','Naval research','守水寨先加水驛耐久與保護，搶渡升飛渡速度與船速。投石車下水後只能運輸，記得派戰船護送。','Prioritize outpost durability and protection on defense, ship and transfer speed on offense. Escort catapults on water as they cannot fire.']
    ],
    refs:['tap:852282710310258417','tap:854402618498222559','tap:857759586956872537'],
    client:'143997–144001、144020–144022'
  },
  {
    id:'sparks', title:['群英並起・煥新版','Heroes Arise Revisited'], tag:['陸服煥新','CN revision'],
    intro:['陸服在煥新版推出星火爭鋒。台服已把遊寇舉義和星火爭鋒整合進 S4 群英並起，玩台服可直接看當季規則。','The CN revision added the Spark contest. TW already includes both the outlaw rebellion and Spark contest in S4 Heroes Arise. Use the TW rules for your server.'],
    tip:['先約好遊寇盟和出勤時間再決定。常打野戰、能靠劫掠補給才考慮舉義。重視穩定產量或官軍問鼎名額就留官軍。','Arrange an outlaw alliance and play schedule first. Rebel if you fight and raid often. Stay with the regular army for steady income or a conquest slot.'],
    rows:[
      ['舉義門檻','Rebellion gates','天下大勢開放後到政廳看條件。需要退出聯盟、主城達指定等級、當季至少五萬武勳，並解除免戰、出征及交戰等限制。','Once campaign progress permits, check the hall. You must leave your alliance, meet the city level requirement, earn 50,000 merit this season and clear protection, march and combat restrictions.'],
      ['不可反悔','Final choice','本季無法轉回官軍。外城資源地、軍屯與個人器械等會清空，糧草上限減半。改按舉義後的遊寇武勳排名結算。','You cannot switch back this season. Outer lands, farms and personal siege gear are lost. Food capacity halves and your new ranking counts only merit earned after switching.'],
      ['行營與掠奪','Camps and raids','最多兩座行營，建議一座補兵、一座隨戰線移動。野戰、劫地、攻城掠奪共用每日上限，投石車攻擊無法取得資源。','Use one of two camps for reserves and place the other near the front. Battles, raids and city plunder share a daily cap. Catapult hits yield no resources.'],
      ['星火值','Spark scoring','遊寇首次拿下關鍵城的分數永久保留，據守分會隨失城扣回。遊寇分隊搶首佔，官軍優先封住還沒被奪過的要城。','Outlaws keep first-capture points but lose holding points when a city falls. Split up to take fresh targets, or defend untouched cities as regulars.'],
      ['天衍符','Starstone rerolls','符合問鼎資格可到賽季商店兌換。橙、紅星石可重構一條屬性，只能指定類別，結果隨機。先挑有明顯弱項的星石。','Eligible conquerors can redeem a token to reroll one orange or red starstone stat. Only the category is selectable. Target an obvious weak stat first.']
    ],
    refs:['tap:871107606649767759','guide:1010','https://str.uj.com.tw/news-content.php?news=12050&class=01'],
    client:'144039、144042、144045、144046、144067'
  },
  {
    id:'arsenal', title:['百器通玄','Arcane Arsenal'], tag:['陸服預告','CN preview'],
    intro:['陸服已公告首批劇本，蜀漢對曹魏。以下依廠商交流會預告整理，武備匣與神獸覺醒的台服開放時間和數值仍待確認。','The CN team has announced the first rollout. Shu faces Wei. These equipment and beast details come from the developer preview. TW timing and values remain unconfirmed.'],
    tip:['先分清部曲職責，再決定武備匣裡放什麼。騎兵繞後需要脫身，盾兵堵路要顧隊友，先看觸發條件再挑戰器。','Choose a role before filling each equipment case. Flanking cavalry need an escape, while shields holding a pass should support allies. Check skill triggers first.'],
    rows:[
      ['部曲軍備','Equipment cases','戰器與奇珍共用有限空間，每匣只生效一個戰意技。先選主動技，再用奇珍補傷害、防禦或治療，注意同類裝配上限。','Weapons and relics share limited space. Only one active skill works per case. Choose it first, then fill gaps with passive damage, defense or healing within the relic limits.'],
      ['迷蹤步','Vanishing Step','騎隊切後排前先進入戒備。遭多隊集火時有機會解除鎖定、淨化控制並短暫潛行。觸發有機率，進場前仍要留退路。','Prepare before diving into the back line. Focus fire from several units can trigger a target break, cleanse and brief stealth. Keep an escape route in case it fails.'],
      ['固元陣','Guardian Formation','庇護期間自身潰敗，才會替附近友軍回血並加盾。前排快撐不住、盟友仍在交戰時再開，落單撤退時收益低。','Nearby allies receive healing and shields only if your unit falls during protection. Use it when a frontline unit is about to break near allies still fighting.'],
      ['神獸覺醒','Beast awakening','預告提到突破等級上限、覺醒專技及解鎖第三隻神獸。北冥玄武能替近戰分攤傷害，建議等盾騎接敵再開。','The preview introduces higher level caps, awakened skills and a third beast. The Black Tortoise can absorb damage for melee units. Wait for shields and cavalry to engage.']
    ],
    refs:['tap:884141829186914822','https://www.dvg.cn/syzixun/202761.html']
  }
]
