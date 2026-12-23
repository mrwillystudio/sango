const openingTeams = {
  s2: {
    shield: [
      {
        name: ['混搭抗壓盾', 'Mixed Bulwark'],
        ids: [1022, 1008, 1007],
        note: ['讓盾隊先接戰，靠張飛的虛弱和劉備的治療撐住第一波，再讓弓隊跟上。', 'Let Zhang Fei’s Weakness and Liu Bei’s healing absorb the first wave before bringing up your archers.'],
        source: 'player'
      },
      {
        name: ['桃園盾', 'Peach Garden'],
        ids: [1007, 1008, 1009],
        note: ['關羽解鎖兵書後，集中攻擊張飛已施加虛弱的目標，可放大易傷效果。', 'Once Guan Yu unlocks his skill book, focus on targets weakened by Zhang Fei for a stronger Vulnerability effect.'],
        source: 'both'
      },
      {
        name: ['三仙盾', 'Three Immortals'],
        ids: [1022, 1030, 1028],
        note: ['優先接下普攻密集的守軍，讓于吉的符癒多次觸發，左慈的分身則能減少技能傷害。', 'Target guards that use frequent basic attacks to trigger Yu Ji’s heals while Zuo Ci’s clones reduce skill damage.'],
        source: 'player'
      }
    ],
    bow: [
      {
        name: ['月英小喬弓', 'Yueying and Xiao Qiao'],
        ids: [1003, 1024, 1046],
        note: ['讓諸葛亮保持隊內智力最高，取得黃月英的普攻加成，再借樹林地形強化小喬。', 'Keep Zhuge Liang’s INT highest for Huang Yueying’s basic attack bonus and fight in woods to boost Xiao Qiao.'],
        source: 'player'
      },
      {
        name: ['隱忍弓（龐統版）', 'Endurance Archers · Pang Tong'],
        ids: [1004, 1006, 1032],
        note: ['戰鷹凍住目標後繼續集火，讓司馬懿的隱忍傷害有更多機會觸發冰凍附傷。', 'Keep firing on the War Eagle’s frozen target so Sima Yi’s repeated hits can trigger extra damage.'],
        source: 'player'
      },
      {
        name: ['諸葛司馬弓', 'Zhuge Liang and Sima Yi'],
        ids: [1003, 1004, 1032],
        note: ['換裝後重查三人智力，主將智力須全隊最高，龐統二技才有機會讓主將的主動技暴擊。', 'After changing gear, keep the lead’s INT highest for Pang Tong’s active skill crit bonus.'],
        source: 'player'
      },
      {
        name: ['鐵索火弓', 'Fire and Chains'],
        ids: [1012, 1047, 1032],
        note: ['瞄準聚在一起的守軍，讓孫權多命中幾隊，提高周瑜和龐統的技能傷害。', 'Aim at clustered guards so Sun Quan hits more units and boosts skill damage for Zhou Yu and Pang Tong.'],
        source: 'player'
      }
    ],
    ride: [
      {
        name: ['追擊騎', 'Pursuit Cavalry'],
        ids: [1001, 1017, 1010],
        note: ['孫堅的騎兵適性為 A，選近戰騎兵才能靠「江東猛虎」嘗試減速留人。', 'Sun Jian rates A in Cavalry and needs a melee unit for Ferocious Tiger to slow enemies.'],
        source: 'player',
        skills: ['1+3>2', '3>2>1', '1+3>2']
      },
      {
        name: ['混搭速攻騎', 'Mixed Speed Rush'],
        ids: [1013, 1010, 1025],
        note: ['先挑移速較慢的守軍，典韋靠速度差增傷，馬超用倒戈補回兵力。', 'Pick slower guards so Dian Wei gains damage from the speed gap while Ma Chao recovers troops on hit.'],
        source: 'player'
      },
      {
        name: ['混搭破陣騎', 'Mixed Linebreakers'],
        ids: [1013, 1025, 1002],
        note: ['想讓呂布橫掃密集守軍，可把他的武力調到隊內最高，吃到曹操主動技的增傷。', 'Keep Lü Bu’s STR highest so Cao Cao’s active skill boosts his sweep against clustered guards.'],
        source: 'player'
      }
    ]
  },
  s3: {
    shield: [
      {
        name: ['張角關張盾', 'Zhang Jiao and the Oath Brothers'],
        ids: [1022, 1008, 1009],
        note: ['換下劉備後少了治療，先用張角接戰，再讓張飛、關羽的範圍技打到更多守軍。', 'Without Liu Bei’s healing, let Zhang Jiao engage first and line up clustered guards for Zhang Fei and Guan Yu.'],
        source: 'player',
        skills: ['1>3', '1>2', '3>1>2']
      },
      {
        name: ['三仙盾', 'Three Immortals'],
        ids: [1022, 1028, 1030],
        note: ['左慈解鎖第三技後，優先守橋梁或峽谷，利用地形提高部曲防禦。', 'Once Zuo Ci unlocks skill 3, hold bridges or ravines for extra defense.'],
        source: 'official',
        skills: ['1+2+3', '1', '1']
      },
      {
        name: ['桃園盾', 'Peach Garden'],
        ids: [1007, 1008, 1009],
        note: ['讓張飛承接守軍普攻來提高防禦，配合劉備的治療，替後排弓隊爭取輸出時間。', 'Use Zhang Fei’s defense against basic attacks and Liu Bei’s healing to buy time for your archers.'],
        source: 'official',
        skills: ['1', '2', '1']
      }
    ],
    bow: [
      {
        name: ['薪火弓（賭狗流）', 'Legacy Archers · High Roll'],
        ids: [1003, 1071, 1032],
        note: ['挑武力和智力都低於姜維的敵方主將，讓「薪膽承志」打出兩段額外傷害。', 'Pick an enemy lead with lower STR and INT than Jiang Wei to trigger both extra hits of Unyielding Resolve.'],
        source: 'both',
        skills: ['1', '1', '2>1>3']
      },
      {
        name: ['戰鷹弓（鳥爆流）', 'War Eagle Burst'],
        ids: [1006, 1071, 1032],
        note: ['鎖定戰鷹冰凍的守軍，利用姜維討伐成功的額外命中，增加觸發冰凍附傷的機會。', 'Focus on the War Eagle’s frozen target so Jiang Wei’s extra hits have more chances to trigger bonus damage.'],
        source: 'player',
        skills: ['1>3>2', '1', '2>1>3']
      },
      {
        name: ['隱忍弓（龐統版）', 'Endurance Archers · Pang Tong'],
        ids: [1004, 1006, 1032],
        note: ['鐵索生效後鎖定主目標，六秒內累計造成超過其兵力 5% 的傷害才能觸發第二段。', 'Trigger Iron Chain’s extra hit by removing over 5% of the target’s troop strength within six seconds.'],
        source: 'player',
        skills: ['1>3', '1>3>2', '2>1>3']
      },
      {
        name: ['隱忍弓（張春華版）', 'Endurance Archers · Zhang Chunhua'],
        ids: [1004, 1006, 1072],
        note: ['遇到治療型守軍，趁張春華的「絕情」降低治療效果時，集中火力打同一隊。', 'Against healers, focus fire on one unit while Zhang Chunhua’s Ruthless effect reduces its healing.'],
        source: 'official',
        skills: ['1+3', '1', '1+3']
      }
    ],
    ride: [
      {
        name: ['白門騎', 'White Gate Cavalry'],
        ids: [1002, 1034, 1070],
        note: ['優先瞄準男性武將多的隊伍，讓貂蟬有機會以魅惑阻止多名武將普攻和施放主動技。', 'Target several male generals in one unit so Diao Chan’s Charm can interrupt their attacks and active skills.'],
        source: 'official',
        skills: ['1', '2+3', '1']
      },
      {
        name: ['免控騎', 'Control-Resistant Cavalry'],
        ids: [1002, 1013, 1070],
        note: ['曹操兵書能免疫武將技能減速，陳宮第三技卻未必能擋下嘲諷，切入前先留退路。', 'Cao Cao’s skill book blocks skill slows, but leave room to retreat because Chen Gong may fail to resist taunts.'],
        source: 'official',
        skills: ['1', '1+2', '1']
      },
      {
        name: ['追擊騎', 'Pursuit Cavalry'],
        ids: [1001, 1010, 1017],
        note: ['馬超解鎖兵書後，利用趙雲的騎兵移速加成與孫堅的近戰減速拉開速度差。', 'Pair Zhao Yun’s speed boost with Sun Jian’s melee slow to strengthen Ma Chao’s skill book bonus.'],
        source: 'official',
        skills: ['1', '1+2', '1+2+3']
      }
    ]
  }
}
