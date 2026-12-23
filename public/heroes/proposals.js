// TapTap 809154659926148142. Match by general ID, never by a skill title alone.
// Each entry is [author, title ZH, title EN, summary ZH, summary EN].
// These summaries are separate from the playable roster, aptitude and level data.
const heroProposals = {
  1044: {
    match: '虎步關右',
    note: ['「虎步關右」與遊戲資料中的技能同名，其他技能名不同。群傷與反擊效果仍待確認。',
      'The Chinese skill name matches Commanding Presence on file. The other names differ. Area damage and counters are unconfirmed.'],
    entries: [
      ['妖刀', '虎步關右', 'Commanding Presence',
        '「虎步關右」攻擊多隊，受擊時反擊。另以「白地將軍」在遭集火時減傷，「兵貴神速」讓近戰部曲加速、增傷。',
        'Hit several units and counter when attacked. Two proposed passives reduce damage under focus fire and boost melee speed and damage.']
    ]
  },
  1031: {
    note: ['五位玩家各有一套設計。立繪和專武「攝魂逐獵弓」可對上黃忠，兵種適性和技能效果仍待確認。',
      'Five players proposed different designs. The portrait and Soulseeker Hunter Bow point to Huang Zhong. His unit grades and skill effects remain unconfirmed.'],
    entries: [
      ['滅世丨很猛', '定點狙擊', 'Stationary sniper',
        '「百步穿楊」遠射最多五隊，減速並削弱主目標防禦。持續攻擊同一目標可疊加增益，移動就重置。',
        'Shoot and slow up to five units, lowering the main target’s defense. Repeated hits build bonuses that reset on movement.'],
      ['糖丨黑蘭州', '流血連擊弓', 'Bleed and follow-up shots',
        '「萬箭齊發」使敵軍流血，提高受到的普攻傷害。兵書「乘勝追擊」讓黃忠攻擊帶負面狀態的敵軍時必定連擊。',
        'An arrow volley causes bleeding and increases basic attack damage taken. The proposed skill book guarantees extra hits against debuffed units.'],
      ['長安、紅桃3', '弓騎雙 S', 'S-grade bows and cavalry',
        '「老當益壯」連射三箭，普攻可疊加移速。騎兵搭趙雲、馬超與白馬義從，弓兵搭諸葛亮、龐統與無當飛軍。',
        'Fire three arrows and build speed with basic attacks. Try Zhao Yun and Ma Chao with White Horse Riders, or Zhuge Liang and Pang Tong with Wudang Corps.'],
      ['長衫趙子龍', '弓騎雙形態', 'Two unit forms',
        '兵書依帶兵類型改變效果。帶弓延長射程、擴大技能範圍，帶騎提高移速，並把第一技轉為近戰普攻傷害。',
        'The book extends range and widens the first skill for archers. Cavalry gain speed and convert the first skill to melee basic attack damage.'],
      ['諾丨花卷', '單點爆發騎', 'Single-target cavalry',
        '以騎兵突擊單一目標，主動技造成高額傷害，並讓主將的普攻傷害翻倍。',
        'Strike one enemy for heavy damage and double the commander’s basic attack damage.']
    ]
  },
  1043: {
    note: ['陸服預告為魏國騎兵。兩份投稿都走反擊盾路線，兵種與預告不同。',
      'The mainland reveal specifies Wei cavalry. Both players proposed counterattacking shield units.'],
    entries: [
      ['諾丨花卷', '剛烈反擊盾', 'Retaliating shield',
        '主動技攻擊單一目標後獲得「剛烈」。每承受十次普攻，就對所有攻擊者反擊一次。',
        'After a single-target strike, every ten incoming basic attacks trigger a counter against all attackers.'],
      ['妖刀', '反擊與自療', 'Counters and healing',
        '「拔矢啖睛」強化反擊。受多隊集火時治療自身，兵力降至一半時大幅提升防禦。',
        'Counter harder when hit, heal under focus fire and gain a large defense boost at half strength.']
    ]
  },
  1042: {
    note: ['將符指向曹仁，目前沒有可核對的技能名稱。三份投稿各自提出不同的防守方式。',
      'The officer token points to Cao Ren. No skill names could be verified. Three players suggested different defensive roles.'],
    entries: [
      ['諾丨花卷', '蓄積護罩', 'Stored barriers',
        '每受到十次普攻就獲得一層護罩，每層可抵擋一次技能傷害，最多保留三層。',
        'Every ten basic hits grant a barrier that blocks one skill hit. Store up to three barriers.'],
      ['妖刀', '碎甲輔助', 'Armor break',
        '主動技強化主將輸出，「江陵破圍」在施放後使敵軍碎甲三秒，並提升己方防禦。',
        'Boost the commander’s damage. After the active skill, break enemy armor for three seconds and raise allied defense.'],
      ['長衫趙子龍', '八門金鎖', 'Eight Gates',
        '以泥潭減速敵軍並降低其傷害。滿階主動開啟「八門金鎖」，連結最多五隊友方近戰部曲分攤傷害。',
        'Slow enemies with Mire and reduce their damage. At max tier, link up to five allied melee units to share incoming damage.']
    ]
  },
  1015: {
    note: ['「火燒連營」是遊戲資料中的技能名。投稿提到燃燒，但沒有指定技能名。',
      'Burning Camps appears in the game files. The proposal mentions burning without naming the skill.'],
    entries: [
      ['諾丨花卷', '燃燒追擊弓', 'Follow-up against burning targets',
        '弓兵主動技命中燃燒中的敵軍時追加一次傷害。若第二擊完成擊殺，整支部曲的技能傷害提高。',
        'The active skill hits a burning enemy twice. A kill on the second hit raises skill damage for the whole unit.']
    ]
  },
  1026: {
    note: ['立繪與「七星寶刀」指向董卓，格擋機制仍待確認。',
      'The portrait and Seven-Star Blade point to Dong Zhuo. The proposed block mechanic is unconfirmed.'],
    entries: [
      ['永恆丨粥粥', '格擋護隊', 'Blocking for allies',
        '盾、騎雙 S，可與呂布搭配。替友軍格擋傷害後，讓隊內武力最高的武將獲得增傷。',
        'Pair with Lü Bu using S-grade shields or cavalry. Blocking for allies boosts the general with the highest Strength.']
    ]
  },
  1018: {
    note: ['原文只提到太史慈的配隊方向，沒有提供個人技能設計。',
      'The entry mentions Taishi Ci as a teammate only. It does not describe any personal skills.'],
    entries: [
      ['妖刀', '東吳騎兵配隊', 'Wu cavalry lineup',
        '構想以太史慈、徐盛、周泰、程普作為東吳騎隊人選，並提到白馬義從的騎射玩法。',
        'Consider Taishi Ci, Xu Sheng, Zhou Tai or Cheng Pu for Wu cavalry, with White Horse Riders for mounted archery.']
    ]
  },
  1035: {
    note: ['陸服賈詡透過「侵蝕」疊加毒計，專武引爆後形成毒瘴，使敵軍減速並承受更多技能傷害。', 'On the CN server, Jia Xu stacks poison through Corrosion. His signature weapon detonates it, leaving a cloud that slows enemies and makes them take more skill damage.'],
    entries: [
      ['永恆丨粥粥', '毒傷傳染', 'Spreading poison', '毒計會縮短敵軍射程並持續造成五秒傷害，賈詡受擊時，毒計更容易傳給附近敵軍。', 'Poison would shorten enemy range and deal damage over five seconds. Taking a hit would raise the chance of spreading it to nearby enemies.']
    ]
  },
  1073: {
    note: ['陸服周泰替附近友方盾兵分攤傷害，兵書讓他在兵力低於60%時持續護衛至戰鬥結束。', 'On the CN server, Zhou Tai takes part of the damage dealt to nearby allied Shields. His skill book keeps Guard active until the battle ends once his troop falls below 60% strength.'],
    entries: [
      ['長衫趙子龍', '潰敗後攔截', 'Hold the line after defeat', '兵力首次低於20%時大幅提高傷害與防禦，任何兵種潰敗後都能原地攔截敵軍九秒，滿階可手動開啟反傷。', 'The first time troop strength drops below 20%, damage and defense would surge. Any troop type could hold its ground and intercept enemies for nine seconds after defeat. At max rank, the player could activate damage reflection.']
    ]
  },
  1074: {
    note: ['陸服袁紹的兵書依目標已損兵力追加傷害，技能參與擊殺可累積名望，提升技能暴擊率。', 'On the CN server, Yuan Shao’s skill book adds damage based on troops the target has lost. Helping secure kills with skills builds Renown and raises his skill critical chance.'],
    entries: [
      ['妖刀', '智力混亂弓', 'Confusion Archers', '袁紹與沮授、田豐組成智力弓隊，讓敵軍陷入混亂、不分敵我地攻擊，或改以眩暈控場。', 'Yuan Shao, Ju Shou and Tian Feng would lead INT-based Archers. Confused enemies would attack friend and foe alike, with a stun suggested as an alternative.'],
      ['長衫趙子龍', '友軍共享連射', 'Shared volleys', '「連射」讓普攻和技能在六秒內有機率再發動一次，滿階可讓最多三支友方遠程部曲共享。', 'For six seconds, basic attacks and skills would have a chance to fire twice. At max rank, up to three allied ranged units could share this effect.']
    ]
  },
  1077: {
    note: ['陸服馬岱的兵書提高自身追擊率，專武讓白馬義從能邊移動邊攻擊，從背後普攻必定暴擊。', 'On the CN server, Ma Dai’s skill book raises his own Pursuit chance. His signature weapon lets White Horse Riders fire on the move and guarantees critical hits on basic attacks from behind.'],
    entries: [
      ['長衫趙子龍', '移速帶動追擊', 'Speed boosts Pursuit', '移速越快，全隊武將的追擊率越高，滿階可手動發動「追斬」，鎖定的敵軍越遠就加速越多。', 'Higher movement speed would raise Pursuit chance for every officer in the unit. At max rank, a manual chase would grant more speed the farther away the target is.']
    ]
  },
  1047: {
    note: ['台服滿階「江東雄略」讓附近最多五支友方遠程部曲（含自身）增加800碼射程及5%傷害。', 'On the TW server, Sun Quan’s max-rank aura grants 800 extra yards of range and 5% more damage to up to five nearby allied ranged units, including his own.'],
    entries: [
      ['長衫趙子龍', '手動開啟遠射', 'Activate extra range', '改為手動發動，射程增加900碼、傷害提高15%，代價是自身防禦與移速下降，持續60秒。', 'Manual activation would grant 900 extra yards of range and 15% more damage at the cost of Sun Quan’s own defense and movement speed for 60 seconds.']
    ]
  },
  1001: {
    note: ['台服滿階「七進七出」讓趙雲最多連續追擊七次，機率逐次遞減，每次追擊成功可提高部曲防禦三秒。', 'On the TW server, Zhao Yun’s max-rank skill book allows up to seven consecutive Pursuits. Each is less likely than the last, and each success boosts unit defense for three seconds.'],
    entries: [
      ['長衫趙子龍', '受圍提高追擊率', 'Pursuit under pressure', '讓「單騎救主」的追擊率受武力影響，滿階覺醒後，近戰圍攻的敵隊越多，追擊率越高，最高100%。', 'Strength would raise the Pursuit chance of Lone Rider’s Rescue. At full awakening, each additional enemy unit attacking in melee would raise the chance further, up to 100%.']
    ]
  },
  1017: {
    note: ['台服孫堅率領近戰部曲時，「江東猛虎」有機率讓主目標陷入泥潭，移速降低10%，持續五秒。', 'On the TW server, when Sun Jian leads a melee unit, Ferocious Tiger can inflict Mired on the primary target, slowing it by 10% for five seconds.'],
    entries: [
      ['長衫趙子龍', '混亂取代泥潭', 'Confusion replaces Mired', '主動技能改為施加混亂，使敵軍在三至六秒內不分敵我，隨機普攻射程內的部曲。', 'The active skill would inflict Confusion for three to six seconds, making enemies use basic attacks against random units in range, friend or foe.']
    ]
  },
  1016: {
    note: ['台服甘寧率領近戰部曲時，「砥鋒挺鍔」讓普攻有機率對主目標施加泥潭，使其減速3.5%，持續三秒。', 'On the TW server, when Gan Ning leads a melee unit, Sharpened Resolve gives his basic attacks a chance to inflict Mired, slowing the primary target by 3.5% for three seconds.'],
    entries: [
      ['長衫趙子龍', '普攻疊加虛弱', 'Stacking Weakness', '第三技改為每次普攻命中都疊加虛弱，最多降低目標50%傷害，持續命中可刷新效果。', 'Each basic hit would apply a stack of Weakness through the third skill, reducing the target’s damage by up to 50%. Further hits would refresh the effect.']
    ]
  },
  1019: {
    note: ['台服孫策的「銳氣奪鋒」對單一目標造成傷害，隨後舉盾固守六秒，減免並反彈部分傷害。', 'On the TW server, Sun Ce’s Piercing Edge strikes one target. He then raises his shield for six seconds, reducing incoming damage and reflecting part of it.'],
    entries: [
      ['長衫趙子龍', '近戰穿透突進', 'Piercing charge', '近戰普攻可對主目標身後矩形區域造成等額傷害，滿階以「飛將」無視攔截、禁錮和嘲諷向前突進。', 'Melee basic attacks would deal equal damage to enemies in a rectangle behind the target. At max rank, a forward dash would ignore interception, immobilization and taunts.']
    ]
  },
}
