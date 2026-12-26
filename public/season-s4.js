// Taiwan, 群英並起. "client" numbers identify help entries, not season numbers.
const seasonFour = [
  {
    id:'people',title:['平亂安民','Public Support'],tag:['開荒優先','First steps'],
    intro:['佔地、參與攻城、討伐青州賊或黑山軍、攻擊敵軍或建築都能累積民望。達標後在平亂安民依序晉升民心。','Earn reputation by taking land, joining sieges, hunting Qingzhou or Black Mountain bandits, or attacking enemy units and buildings. Promote in Public Support when eligible.'],
    tip:['今天達標就升階。晉升不扣民望，每日上限要到隔天刷新才提高。到頂後把體力留給打地或盟戰。','Promote today. You keep your reputation and the daily cap rises at the next reset. Once capped, save stamina for land or alliance battles.'],
    rows:[
      ['落州先選','At settlement','先看勢力的基礎特性。開荒缺資源時，普通特性優先澤屯、精研。','Check your starting trait. For a resource shortage, prioritize extra farming orders and research savings.'],
      ['解鎖戰意','Battle skills','民心分階段開放技能與部曲槽位。先裝主力隊，出城前留時間回復戰意。','Support unlocks skills and unit slots in stages. Equip your main team first and let its meter charge before marching.'],
      ['解鎖羈絆','Bonds','按主隊同陣營人數選羈絆，再到編隊上陣。混搭隊先試算，解鎖後重選有冷卻。','Count matching generals, unlock their bond and equip it in formation. Check mixed teams before committing to the reset cooldown.'],
      ['六階民心','Six stages','初立民信 → 安土息民 → 眾望所歸 → 一城歸心 → 海內升平 → 天下歸心。各階獎勵與開放項目可在遊戲內預覽。','Trust → Settlement → Acclaim → City Unity → Peace → Allegiance. Preview each stage in the game for its rewards and unlocks.']
    ],
    refs:['event4','guide:1009'],client:'143734–143735、143741、143772、ZH3 38219–38224',
    links:[['#seasons-s4-will','選戰意技','Choose a skill'],['#seasons-s4-bonds','試算陣營羈絆','Check bonds']]
  },
  {
    id:'will',title:['戰意技','Battle Skills'],tag:['八種主動技','8 active skills'],
    intro:['隨民心升階逐步解鎖。在主城替閒置部曲裝配，每隊一技，最多三隊，不可重複。換技或卸下會清空戰意。對敵攻擊與控場限玩家部曲。','Unlock skills as Public Support rises. Equip up to three idle units in your city with different skills. Swapping or removing resets the meter. Offensive damage and control target player units.'],
    tip:['三隊起手可用弓隊定軍矢留人、盾隊愈軍訣保前排、騎隊鎮嶽踏追擊。打狹口時把弓隊改成陷陣策。','Start with Pinning Arrow on archers, Healing Circle on shields and Quake on cavalry. Swap the archer skill for Ambush Trap at a choke.'],
    rows:[
      ['定軍矢','Pinning Arrow','禁錮首個命中的敵隊，命中返還戰意。箭飛得越遠、目標跑得越快越有利，龍鳳弓可留給突進騎兵。','Pins the first enemy hit and refunds some meter. A longer shot and faster target strengthen the effect. Save it for cavalry diving your archers.'],
      ['陷陣策','Ambush Trap','敵人踩中後減速，並附加虛弱與易傷。在橋頭或撤退路線先埋，再拉弓集火。','Slows, weakens and exposes enemies. Trap a bridge or retreat route, then focus fire.'],
      ['愈軍訣','Healing Circle','治療陣內友軍。開荒放在前排停留的位置，推進前先估算隊友會停在哪裡。','Restores troops inside the circle. Drop it where your frontline will stop, especially when taking land.'],
      ['無鋒甲','Iron Guard','大幅減傷但輸出下降，嘲諷和盾兵攔截也會停用。適合撤退自保，正在護弓時別開。','Cuts incoming and outgoing damage and disables taunt and shield interception. Use to withdraw, never while screening archers.'],
      ['貫日刃','Sun Blade','刀光沿直線傷敵。打密集團戰時從側面出手，讓刀光穿過多隊。','Hits in a line. Cast across a packed formation from the flank to catch several units.'],
      ['戰魂引','Soul Rally','附近友軍潰敗可累積戰魂，疊加增傷、減傷。留給長時間混戰，單挑難以疊起來。','Nearby allied defeats build stacks of damage and mitigation. Best in prolonged mass battles.'],
      ['潛蹤步','Shadow Step','潛行出手有機會暈敵。騎隊繞側翼切弓，等正面接戰後再現身。','Attacking from stealth can stun. Flank with cavalry and strike enemy archers after the frontlines engage.'],
      ['鎮嶽踏','Quake','加速期間攻擊能造成周圍傷害並有機會暈敵。留到最後一段追擊再開。','Grants speed and adds area damage with a chance to stun on attack. Use it to close the final gap.']
    ],
    refs:['news:11929','guide:1009'],client:'143733、143754、143758、ZH3 38231、ZH21 610001–610016、RageSkill 41001–41008',
    links:[['#seasons-s4-reroll','鐵砂洗練建議','Refining passives']]
  },
  {
    id:'reroll',title:['戰意洗練','Skill Refining'],tag:['被動養成','Passives'],
    intro:['每個戰意技有六項被動，數值分藍、紫、橙三階。消耗鐵砂會重抽未鎖定項目，最多鎖三項，鎖得越多越貴。','Each skill has six passives with blue, purple or orange rolls. Iron Sand rerolls all unlocked values. Locking up to three costs more per lock.'],
    tip:['先確定主隊常用的戰意技，再投入鐵砂。初期先不鎖，遇到符合打法的高數值才鎖一條，別為湊全橙耗光。','Test the skill on your main team before investing. Roll without locks first, then keep one strong, relevant result. Save sand instead of chasing all orange.'],
    rows:[
      ['資源來源','Supply','武勳商店可兌換，打青州賊也有機會掉落。缺民望時先打賊，一次兼顧兩項進度。','Exchange merits or hunt Qingzhou bandits for a chance at drops. Hunting also builds reputation.'],
      ['弓隊輸出','Archers','貫日刃先看傷害和覆蓋範圍。常被騎兵貼上就先換定軍矢，試過控場再決定洗哪招。','Look for damage and coverage on Sun Blade. If cavalry keeps reaching you, test Pinning Arrow before refining.'],
      ['盾隊續航','Shields','愈軍訣先看恢復量和能照顧的友軍。陣形分散時先改善落點，避免浪費高數值。','Favor healing and ally coverage on Healing Circle. Improve placement if your formation spreads out.'],
      ['停手時機','When to stop','主隊核心效果已夠用就先補第二隊。下次洗練前先核對鎖定欄及本次消耗。','Once the key effect works well, fund your second team. Recheck locks and the displayed cost before each roll.']
    ],
    refs:['news:11929'],client:'143754、ZH21 610017–610112、RageSkill 41001–41008',links:[['#seasons-s4-will','八種戰意技','All eight skills']]
  },
  {
    id:'traits',title:['勢力特性','Faction Traits'],tag:['五階配點','5 tiers'],
    intro:['落州開基礎特性，升民心拿特性點。基礎、終極各限一項，普通、羈絆、高級各可開兩項。再起或跨州加盟會重置。','Settling grants a base trait. Support adds points. Pick one base and one ultimate, plus up to two each in the normal, affinity and advanced tiers. Resettling or joining across provinces resets traits.'],
    tip:['開荒先澤屯＋精研，進入長時間會戰再換急募。弓隊主將諸葛亮可優先協力·蜀，把符節的自由點數加智力。','Start with farming and research, then switch to recruitment for long wars. For Zhuge Liang, choose Shu Affinity and put the extra points into INT.'],
    rows:[
      ['基礎','Base','出生州決定基礎加成，只對玩家生效。先看主力的陣營與兵種，再和盟友決定落州。','Your province determines the PvP bonus. Check your main faction and troop type, then coordinate settlement with allies.'],
      ['普通','Normal','澤屯每天多一次免費購買屯田令，精研降低科技消耗 10%。急募加快徵募 10%，常被打主城可換嚴城。','Gain an extra free farming order daily and reduce research cost by 10%. Recruit 10% faster for war or choose city defense if frequently raided.'],
      ['羈絆','Affinity','協力按魏、蜀、吳、群給對應符節，可替該陣營一名武將加 10 點屬性。這和編隊的陣營羈絆分開計算。','An affinity seal gives one matching general 10 attribute points. Formation bonds are calculated separately.'],
      ['高級','Advanced','守路口選橫柵＋繕燧，預放拒馬並加固烽火臺。推城選淬礪強化器械，後勤用營田供盟友採集。','Use barricades and beacon reinforcement to hold a pass. Enhance engines for sieges or set up farms for alliance gatherers.'],
      ['終極','Ultimate','先看自己勢力的額外效果，野戰常斷兵就選振旅，整團缺補給則考慮還旌。重置會清除生效中的效果。','Check the home-faction bonus. Choose field reinforcement if your unit runs dry, or supply restoration if the group does. Resetting clears active effects.']
    ],
    refs:['event4','guide:1009'],client:'143735、143777、143779、ZH6 600184–600235',
    links:[['#seasons-s4-states','六州終極特性','Compare ultimates'],['#seasons-s4-bonds','編隊羈絆','Formation bonds']]
  },
  {
    id:'states',title:['六州與終極','Province Picks'],tag:['選州參考','Settlement'],
    intro:['六種終極特性只能選一種。選擇與出生勢力相符的特性才享額外強化。以下列出各勢力的強化效果。','Choose one ultimate. Matching it to your starting faction unlocks an extra benefit. The effects below include that benefit.'],
    tip:['優先和盟友同路。可自由選時，常打大團戰看揚州，愛連續野戰看徐州，後勤補給看幽州。','Settle with allies first. If flexible, consider Yang for mass battles, Xu for sustained field fighting or You for logistics.'],
    rows:[
      ['幽州 · 袁紹','You · Yuan Shao','還旌補滿當日可用補給，另得 36,000 預備兵。等補給見底再用。','Restore daily supplies and gain 36,000 reserves. Wait until supplies run low.'],
      ['涼州 · 馬騰','Liang · Ma Teng','愈戰清除重傷，免重傷從 30 分鐘延至 40 分鐘，適合反覆衝鋒。','Clear severe wounds and extend immunity from 30 to 40 minutes for repeated charges.'],
      ['益州 · 劉璋','Yi · Liu Zhang','攜丹取得補兵與防禦丹藥，每次另得一份隨機丹藥。出征前先備好。','Gain troop and defense pills plus one random extra pill. Stock up before marching.'],
      ['徐州 · 曹操','Xu · Cao Cao','振旅消耗城內預備兵支援野外部曲。每 3 小時充能一次，最多 8 次。','Use city reserves to reinforce the field. Regain a charge every 3 hours, up to 8.'],
      ['揚州 · 孫策','Yang · Sun Ce','戰酬在 60 分鐘內按武勳返還預備兵，上限由 84,000 提高至 96,000。等主力接戰再開。','Convert merits to reserves for 60 minutes. The cap rises from 84,000 to 96,000. Activate as combat starts.'],
      ['交州 · 士燮','Jiao · Shi Xie','易幟偽裝部曲，敵人點選可識破。偽裝結束後 30 秒內增傷、減傷各提高 10%。','Disguise your unit until detected or expired. Gain 10% damage and mitigation for 30 seconds after it ends.']
    ],
    refs:['news:12000','event4'],client:'143777、ZH6 600204–600235',
    links:[['#seasons-s4-traits','五階配點','Five trait tiers']]
  },
  {
    id:'bonds',title:['陣營羈絆','Formation Bonds'],tag:['配隊試算','Team checker'],
    intro:['升民心後解鎖羈絆，在編隊上陣。對玩家交戰才生效，比武大會、烏巢之戰除外。重選羈絆有 6 小時冷卻。','Unlock bonds through Public Support and equip one in formation. Applies in PvP except tournaments and Wuchao. Reset cooldown is 6 hours.'],
    tip:['兩名同陣營可啟動一半效果，三名全開。以下按遊戲說明試算，假設已裝對應羈絆。效果比例不等於全隊傷害增幅。','Two matching generals activate half the effect, three activate all of it. This estimate assumes the correct bond is equipped. The percentage measures activation, not team damage.'],
    rows:[
      ['蜀貫殘雲','Shu','主目標兵力低於一半時，主將技能傷害提高 40%。諸葛亮搭姜維、龐統，優先收殘兵。','When the target falls below half strength, lead skill damage rises by 40%. Focus weakened enemies with Zhuge Liang, Jiang Wei and Pang Tong.'],
      ['魏計疊威','Wei','累積施加 30 次負面狀態，主將下次主動技追加一次傷害。司馬懿、郭嘉、張春華適合持續作戰。','After 30 debuffs, the next lead active adds a hit. Sima Yi, Guo Jia and Zhang Chunhua favor long fights.'],
      ['吳守愈堅','Wu','兵力過半減傷 10%，成功牽引再提高 2%，最多五層。用孫堅、大喬、孫策接敵。','Above half strength, gain 10% mitigation. Each successful pull adds 2% up to five stacks. Lead with Sun Jian, Da Qiao and Sun Ce.'],
      ['群雄獨斷','Warlords','主將技能傷害提高 40%，副將降低 10%。呂布主將搭貂蟬、陳宮，把傷害集中在主將。','Lead skill damage rises by 40%, deputy skill damage falls by 10%. Pair Lü Bu with Diao Chan and Chen Gong to concentrate damage on the lead.']
    ],
    refs:['event4','guide:1008'],client:'143569、143736、143854、ZH3 38139–38142'
  },
  {
    id:'raiders',title:['遊寇舉義','Going Rogue'],tag:['當季不可逆','Final this season'],
    intro:['天下大勢「封狼居胥」後可在政廳舉義。先退盟、當季武勳至少 5 萬且主城達標，免戰、部曲出征或相關交戰中無法轉換。','After the Fenglang Juxu milestone, use the Government Hall. Leave your alliance, meet the city requirement and earn 50,000 merits. End protection, active marches and engagements first.'],
    tip:['本季不能轉回官軍。想保問鼎、霸業名額或上線時間零碎就留官軍。已有固定隊、能每天掠奪補資源，再考慮舉義。','You cannot return this season. Stay regular for standard title rewards or short play sessions. Go rogue only with a reliable group and time for daily raids.'],
    rows:[
      ['轉換代價','Cost','清除外城地、軍屯、個人建築與器械，糧草上限減半。保留主城建築、科技和個人養成。','Lose outer land, farms, personal structures and engines. Food capacity halves. City buildings, research and personal progression remain.'],
      ['如何補給','Supply','野戰戰利、劫掠官軍資源地、打官軍主城共用每日掠奪上限。用投石車打城不會取得掠奪資源。','Field spoils, resource raids and city attacks share one daily cap. Catapult attacks yield no loot.'],
      ['兩座行營','Two camps','留一座靠近補給線，另一座隨前線移動。跨州先等關隘開放，遠距離建營要預留時間。','Keep one camp near supplies and move the other with the front. Wait for passes to open and allow extra construction time at range.'],
      ['結算方式','Rewards','只能加入遊寇軍勢，看轉換後的個人武勳排名。進入賽季結算後不能再舉義。','Join only a rogue force. Your rank counts merits earned after conversion. Conversion closes at settlement.']
    ],
    refs:['news:12050','guide:1010'],client:'144039、144042、144046、144067',
    links:[['#seasons-s4-sparks','星火怎麼算','Spark scoring']]
  },
  {
    id:'sparks',title:['星火爭鋒','Spark Contest'],tag:['官軍與遊寇','Faction scoring'],
    intro:['「封狼居胥」後開放。星火分首次佔領和據守兩部分。結算時星火階段越高，遊寇獎勵越好，越低越利官軍。','Opens at the Fenglang Juxu milestone. First captures and current control both score. Higher final stages benefit rogues, lower stages benefit regulars.'],
    tip:['官軍優先防還沒被遊寇拿過的城。遊寇先分隊搶不同城的首佔，再集中守住容易補兵的據點。','Regulars should defend cities never taken by rogues. Rogues should spread out for first captures, then hold sites they can reinforce.'],
    rows:[
      ['首次佔領','First capture','遊寇全勢力首次拿到該城時記一次。失城不扣這部分，換另一支軍勢重打也不會再加。','Only the first capture by any rogue force counts. Losing the city does not remove these points and another group cannot score them again.'],
      ['據守星火','Control','隨城池歸屬改變。官軍在結算前收回高價值城池，可以壓低遊寇據守分。','Follows ownership. Regulars can reduce control points by reclaiming valuable cities before settlement.'],
      ['宣戰令','War orders','遊寇軍勢未滿 10 人不恢復宣戰令。10、30、50 人的恢復間隔分別為 72、48、24 小時。','Rogue forces below 10 members cannot regenerate war orders. At 10, 30 and 50 members the intervals are 72, 48 and 24 hours.']
    ],
    refs:['guide:1010','news:12050'],client:'144045、144076',links:[['#seasons-s4-raiders','轉遊寇前先看','Before going rogue']]
  },
  {
    id:'map',title:['司隸爭奪','Sili Campaign'],tag:['地圖改動','Map changes'],
    intro:['六勢力自由混戰，同勢力不等於結盟。經關中、中州、江漢三個二級資源州向司隸推進，中心十三級城有三個出入口。','Six powers compete. Sharing a power does not create an alliance. Advance via Guanzhong, Zhongzhou or Jianghan toward the three entrances to Sili’s central level 13 city.'],
    tip:['先訂主攻入口和備援地道，再分組搶天樞台。留一隊守關聯城，避免主力過隘後烽火臺跟不上。','Assign an entrance and a backup tunnel before splitting off for platforms. Hold the linked city so beacons can follow the main army.'],
    rows:[
      ['戍烽隘','Beacon passes','部曲能穿過，烽火臺領地會被攔。先取關聯城再延伸領地。','Units may pass, beacon territory cannot. Take the linked city before extending your line.'],
      ['戰略要地','Strongholds','區內不能建烽火臺。先拿連線城池，從指定哨塔宣戰，再用大營的獨立補給接力。','No beacons inside. Take the linked city, declare from the assigned tower and use the camp’s separate supplies.'],
      ['地道遠征','Tunnels','司隸地道連往二級州。先派機動隊探出口，確認援軍能接上再出主力。','Tunnels connect Sili and tier-two regions. Scout the exit with a fast team before committing the main force.'],
      ['九座天樞台','Nine platforms','在圈內維持部曲數優勢，累積到 100% 才佔領。守在邊緣補位，別全隊追擊出圈。','Maintain a unit advantage inside the area to reach 100% control. Keep replacements nearby and avoid chasing everyone out of the zone.'],
      ['犒賞城池','Reward cities','聯盟首佔標記「犒賞」的城池可獲全盟獎勵。路線接近時，優先拿還沒領過的城。','Taking a marked reward city for the first time gives an alliance-wide reward. Favor unclaimed ones along your route.']
    ],
    refs:['guide:1009','news:12000'],client:'143738–143740、143742'
  }
]

// Client SkillType & TalentBuff. Recommendations are ordered by role, not draw odds.
// Each row stores the base cost, natural recovery per minute and all six passive effects.
const seasonRolls = [
  ['定軍矢','Pinning Arrow',120,4,[
    ['久束','禁錮係數','Pin strength'],['長矢','箭矢飛行距離','Range'],['重矢','傷害係數','Damage'],
    ['虛困','附加易傷','Vulnerability'],['懈力','附加虛弱','Weakness'],['盈戰','命中返還戰意','Meter refund']]],
  ['陷陣策','Ambush Trap',60,5,[
    ['滯縛','延長減速','Slow duration'],['卸甲','附加易傷','Vulnerability'],['懈力','附加虛弱','Weakness'],
    ['延存','陷坑存在時間','Trap lifetime'],['重創','按最大兵力造成損失','Max troop damage'],['巧設','降低佈設消耗','Lower cost']]],
  ['愈軍訣','Healing Circle',120,6,[
    ['強愈','恢復兵力','Healing power'],['普濟','治療隊數上限','Target cap'],['廣愈','擴大範圍','Radius'],
    ['勵銳','受治療部曲減傷','Ally mitigation'],['盾澤','盾兵額外恢復','Shield healing'],['護己','施放後自身減傷','Self mitigation']]],
  ['無鋒甲','Iron Guard',120,6,[
    ['久護','減傷時間','Duration'],['奔禦','移速提升','Move speed'],['定心','解除嘲諷與機率免疫','Clear and resist taunts'],
    ['歸元','結束時回兵','Heal on exit'],['乘勝','結束後增傷','Damage after guard'],['餘澤','結束後減傷','Mitigation after guard']]],
  ['貫日刃','Sun Blade',120,4,[
    ['廣擊','可命中隊數','Target cap'],['強刃','傷害係數','Damage'],['遠鋒','飛行距離','Range'],
    ['破體','附加易傷','Vulnerability'],['力竭','附加虛弱','Weakness'],['盈戰','每命中一隊返還戰意','Refund per target']]],
  ['戰魂引','Soul Rally',120,4,[
    ['輕汲','降低每層所需戰魂','Lower stack cost'],['延域','擴大吸取範圍','Collection radius'],['鐵壁','每層減傷','Mitigation per stack'],
    ['礪鋒','每層增傷','Damage per stack'],['魂久','增益持續時間','Buff duration'],['雙重','機率額外獲得戰魂','Chance of extra souls']]],
  ['潛蹤步','Shadow Step',120,5,[
    ['疾影','潛行中加速','Speed while hidden'],['伏眩','突襲眩暈機率','Stun chance'],['匿久','潛行時間','Stealth duration'],
    ['啟鋒','現身後增傷','Damage after reveal'],['泰然','現身後減傷','Mitigation after reveal'],['後覺','延後暴露','Slower detection']]],
  ['鎮嶽踏','Quake',120,6,[
    ['輕馳','延長加速','Speed duration'],['震懾','提高眩暈機率','Stun chance'],['疾行','移動速度','Move speed'],
    ['撼域','擴大攻擊範圍','Damage radius'],['震守','成功眩暈後減傷','Mitigation on stun'],['震攻','成功眩暈後增傷','Damage on stun']]]
]
