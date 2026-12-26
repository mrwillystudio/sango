const seasonCommon = [
  {
    id:'soul', title:['武魄特技','War Spirits'], tag:['逐鹿共通','All Contention scenarios'],
    intro:['台服逐鹿各劇本都能在武將裝備頁啟動武魄，最高 3 級。首次啟動涵蓋當季與下季，之後每季都要重新修復。','Open a general’s gear to activate a War Spirit up to Lv. 3. It lasts this season and the next, then needs repair each season.'],
    tip:['先換連續兩季都會上場的主力。玩孫權、周瑜、小橋弓，若周瑜已開專武，優先換連營，讓燃燒有機會再蔓延。','Prioritize a regular starter for both seasons. On a Sun Quan, Zhou Yu and Xiao Qiao team, favor Zhou Yu if he has his signature weapon.'],
    rows:[
      ['曹操・雄略','Cao Cao','用至尊令延長魏武狀態，主將主動技造成傷害時還能附加破甲。常用呂布主將打爆發，可先強化這一項。','Use the Supreme Token to extend Wei Might and add armor break to the lead’s damaging active skill. A good fit for Lü Bu burst teams.'],
      ['孫策・不屈','Sun Ce','用英傑令延長不滅，並提高期間受到主動技傷害時的反彈比例。孫策常在前排接敵方技能時優先。','A Hero Token extends Undying and increases reflected active skill damage while it lasts. Prioritize this when Sun Ce tanks enemy skills.'],
      ['周瑜・連營','Zhou Yu','用英傑令提升燃燒傷害。專武觸發蔓延時，還有機率再蔓延一次。尚未解鎖專武時，先按燃燒增傷評估。','A Hero Token boosts Burn damage. Each spread from his signature weapon can spread again. Without that weapon, count only the Burn bonus.'],
      ['兌換與修復','Tokens and repairs','每週武勳商店或活動取得武魄幣，限時在武魄爭鋒兌換。先留足星石進階材料，再分解多餘的隕鐵或星垣錄換復武石。','Collect coins from the weekly Merit Shop or events. Redeem them during the War Spirit event. Salvage only surplus meteorite iron or star records for repairs.']
    ],
    refs:['notice:11924'], client:'144051、ZH3 39049–39054'
  },
  {
    id:'reconstruct', title:['星石重構','Star Stone Reset'], tag:['逐鹿共通','All Contention scenarios'],
    intro:['逐鹿各劇本可用天衍符重構橙、紅星石。符合問鼎兌換條件者可在新開的賽季商店換符，符能跨季保留。','Use a talisman to reset one line on an orange or red stone in Contention. Eligible title winners can redeem it in the new Season Shop and keep it across seasons.'],
    tip:['先處理主力完全用不到的詞條。只能指定重抽哪一欄，類型和數值都隨機，結果直接覆蓋原值。已有合用高值就停手。','Start with an unusable line. You pick the category, but the type and value are random and replace the original immediately. Keep a strong match.'],
    rows:[
      ['兵種不合','Troop mismatch','弓隊主力拿到高智力、騎兵防禦的星石，保留智力，只重抽兵種。結果可能是盾、弓或騎兵防禦，無法保證抽到弓。','For an archer stone with high INT and cavalry defense, reroll only the troop line. Shield, archer and cavalry defense are all possible.'],
      ['三維不合','Stat mismatch','諸葛亮已有弓兵防禦，另一欄卻是武力，可重抽三維。新結果可能是武力、智力或統率，記得先確認選對欄位。','If Zhuge Liang already has archer defense but rolled STR, target the stat line. Check the selection first. Possible outcomes are STR, INT or LEAD.']
    ],
    refs:['notice:11924','guide:1009'], client:'ZH1 15836–15837、15846'
  },
  {
    id:'refine', title:['星石淬煉','Star Stone Refinement'], tag:['客戶端線索','Client data'],
    intro:['客戶端列出逐鹿賽季達到「謀定後戰」後可淬煉星石，台服首開季待確認。先看要調整特技、三維還是兵種，再選材料。','Client data places this at the Planning milestone in Contention. The first Taiwan season is unconfirmed. Pick the material by the line you need.'],
    tip:['紅星石的兵種或屬性不合時，若已有淬煉選項，優先用能指定類型的材料。只差數值時保留類型，重擲仍有風險。','If available, choose a targeted material for an unwanted troop or stat type. Keep a matching type when rerolling its value. An upgrade is not guaranteed.'],
    rows:[
      ['星髓','Star Marrow','配對同特技的紅、橙星石各一顆。橙石特技越接近上限，越有利於紅石。兩顆會一升一降，先看預覽再決定。','Pair a red and an orange stone with the same trait. A near-cap orange roll favors the red stone. One gains and one loses, so preview both.'],
      ['玄晶砂','Crystal Sand','僅用於紅星石。可指定或保留三維類型，再重擲數值。給諸葛亮使用時選智力，換上後再核對全隊智力排序。','For red stones, choose or retain a stat and reroll its value. Pick INT for Zhuge Liang and recheck the team’s INT ranking after equipping.'],
      ['轉列石','Troop Stone','僅用於紅星石。可指定或保留兵種類型，重擲該兵種防禦。主力從盾轉弓時，先改不再生效的盾兵防禦。','On red stones, select or keep the troop type and reroll its defense value. When switching to archers, replace inactive shield defense first.']
    ],
    refs:[], client:'144078、143719'
  },
  {
    id:'chess', title:['逐鹿弈戰','Contention Auto Chess'], tag:['客戶端線索','Client data'],
    intro:['客戶端列出逐鹿跨服六人對局，台服首開季待確認。常規賽可邀好友練陣，每屆賽事第 8 天才開排位賽。','The client describes a six-player cross-server mode in Contention. Practice with friends in casual play. Ranked opens on event day 8. Taiwan timing is unconfirmed.'],
    tip:['前期先湊能打贏的前後排。血量穩定再存 50 玄金拿滿利息，連敗快出局時先花錢補戰力，別為了利息硬撐。','Field a reliable frontline and damage dealers. Save 50 gold for maximum interest when safe. Spend to stabilize if another loss could knock you out.'],
    rows:[
      ['玄金利息','Interest','每次進入備戰回合，利息按持有玄金的 10% 計算，最高 5。存到 50 後，多出的錢可用於補將或升點將臺。','Each preparation round pays 10% interest, capped at 5. Above 50 gold, use the excess to recruit or level the draft platform.'],
      ['升星時機','Star upgrades','零星武將下野可取回原價，升星後再換人會虧玄金。過渡武將先留零星，確定會打到後期的主力再優先升星。','Zero-star generals sell for full price. Upgraded ones sell at a loss. Upgrade long-term starters first and keep temporary picks flexible.'],
      ['點將臺','Draft platform','每個備戰回合自動加 2 經驗，另花 4 玄金可買 4 經驗。差一回合就能自然升級時，場面穩定可先省下這筆錢。','Gain 2 XP per preparation round or buy 4 XP for 4 gold. If the next round will level you up naturally, save the gold when safe.']
    ],
    refs:[], client:'143953、143955、ZH10 1060127、ZH16 160044'
  },
  {
    id:'recruit', title:['逐鹿英豪累計招募','Contention Recruitment'], tag:['客戶端線索','Client data'],
    intro:['客戶端列出逐鹿英豪卡池的累計招募活動，進入逐鹿後隨新賽季開啟。台服首開季、適用卡池與獎勵請核對當期公告。','Client data describes a recurring recruitment event for the Contention Heroes pool. Check the current Taiwan event for eligible pulls, dates and rewards.'],
    tip:['先核對活動名稱和累計次數，再決定要抽哪一池。若當期規則允許跨季累計，就按主力缺將安排，不必為了趕進度多抽。','Check the event name and counter before recruiting. If progress carries over, prioritize missing starters and skip extra pulls just to reach a milestone.'],
    rows:[
      ['尚未領滿','Rewards remaining','說明列出累計次數可跨季保留。先確認這次招募有增加活動數字，其他卡池或心願值是否保留須另看規則。','The event counter can carry over. Verify eligible pulls on the counter. Other pools and wish points follow their own rules.'],
      ['已領滿','All rewards claimed','若當季已領完所有獎勵，下季會重置次數與領取狀態。領滿後多抽的次數，不要預先算進下季目標。','Claiming every reward resets the counter and reward status next season. Do not count additional pulls toward the next season’s milestones.']
    ],
    refs:[], client:'ZH3 37710–37711'
  }
]
