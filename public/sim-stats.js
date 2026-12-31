// TW client: HeroBase.Hero, HeroUpgrade.Level, Skill.LevelItem.
// Rows: camp, point focus, attack type, aptitude (shield/bow/cavalry),
// then [base, growth per level] for STR, INT, command and siege.
window.simStats = (() => {
  'use strict'
  const rows = {
    1001: ["蜀","str",1,"ABS",85,2.89,50,1.11,85,2.59,81,2.64],
    1002: ["群","str",1,"BAS",90,3,26,0.79,85,2.5,81,2.64],
    1003: ["蜀","int",2,"BSA",27,0.86,90,3,88,2.66,86,2.7],
    1004: ["魏","int",2,"BSA",26,0.82,89,2.92,88,2.76,87,2.72],
    1005: ["魏","int",2,"BSA",24,0.55,71,2.23,63,2.19,86,2.14],
    1006: ["魏","int",2,"BSA",29,0.83,87,2.93,77,2.6,84,2.58],
    1007: ["蜀","cmd",3,"SBA",66,1.86,79,2.57,90,3,82,2.34],
    1008: ["蜀","str",1,"SCA",87,2.86,24,0.51,87,2.55,80,2.5],
    1009: ["蜀","str",1,"SBA",87,2.84,55,1.07,86,2.63,84,2.54],
    1010: ["蜀","str",1,"ABS",87,2.93,26,1.25,85,2.69,81,2.64],
    1011: ["蜀","int",2,"BSC",25,0.89,74,2.5,70,2.41,42,1.98],
    1012: ["吳","int",2,"BSA",53,1.03,87,2.93,88,2.65,85,2.68],
    1013: ["魏","cmd",2,"ABS",62,1.11,83,2.79,89,2.98,87,2.72],
    1014: ["魏","str",1,"ABS",87,2.91,11,0.74,86,2.6,50,1.5],
    1016: ["吳","str",1,"SAA",68,2.37,22,1.25,70,2.01,57,1.62],
    1017: ["吳","cmd",1,"SBA",75,2.79,54,1.27,83,2.95,82,2.08],
    1019: ["吳","str",1,"SBA",86,2.84,51,1.11,82,2.75,83,2.12],
    1022: ["群","int",2,"SAC",49,0.72,86,2.91,84,2.88,87,2.78],
    1023: ["群","str",3,"BAS",70,2,68,1.48,65,1.91,55,1.74],
    1024: ["蜀","int",2,"BSB",24,0.42,72,2.56,70,1.93,48,1.78],
    1025: ["魏","str",1,"ABS",87,2.89,25,0.59,88,2.67,81,2.42],
    1028: ["群","int",2,"SBA",36,0.57,87,2.9,86,2.87,88,2.8],
    1030: ["群","int",2,"SBA",34,0.56,85,2.93,86,2.88,89,2.76],
    1032: ["蜀","int",2,"BSA",21,0.81,86,2.9,85,2.62,83,2.74],
    1033: ["蜀","int",2,"ASB",40,1.02,72,2.52,70,2.01,55,1.76],
    1034: ["群","int",2,"ABS",20,0.47,87,2.89,86,2.41,80,2.72],
    1035: ["魏","int",2,"BSA",23,0.79,88,2.91,87,2.6,85,2.82],
    1036: ["蜀","cmd",1,"SBB",73,2.15,37,0.97,68,2.39,55,1.3],
    1037: ["蜀","cmd",1,"SBA",68,2.16,32,0.52,74,2.33,55,1.74],
    1039: ["蜀","int",3,"ASB",60,1.61,63,2.18,52,1.7,53,1.26],
    1040: ["魏","str",1,"ABS",73,2.53,11,0.74,72,2.48,50,1.5],
    1045: ["吳","int",2,"SBA",36,0.54,87,2.89,77,2.43,53,1.62],
    1046: ["吳","int",2,"BSA",34,0.5,85,2.77,70,1.73,51,1.46],
    1047: ["吳","int",3,"BSA",74,2.49,83,2.89,85,2.71,85,2.68],
    1048: ["吳","int",2,"ABC",20,0.27,40,1.58,41,1.45,42,1.16],
    1049: ["吳","cmd",3,"SAB",65,2.1,63,1.75,70,2.39,47,1.44],
    1050: ["吳","cmd",3,"SCA",63,2,65,1.57,69,2.37,53,1.76],
    1051: ["吳","int",2,"CSB",19,0.33,67,2.29,62,1.93,46,1.54],
    1057: ["吳","int",2,"CSB",21,0.34,69,2.29,63,2,47,1.54],
    1058: ["蜀","str",1,"SCA",73,2.5,40,1.07,70,2.03,57,1.62],
    1059: ["吳","int",3,"BSA",77,2.41,80,2.86,83,2.58,81,2.34],
    1060: ["吳","int",2,"ASC",21,0.34,74,2.46,68,2.1,47,1.54],
    1062: ["蜀","str",1,"CAS",73,2.38,40,0.89,70,2.07,57,1.62],
    1063: ["蜀","str",1,"BAS",85,2.85,40,1.48,68,2.7,57,1.26],
    1064: ["群","str",2,"SAC",71,2.42,33,0.63,69,2.06,61,1.6],
    1065: ["群","int",2,"SAB",43,1.49,72,2.29,68,2.08,60,1.54],
    1066: ["群","str",2,"SAB",73,2.35,40,0.49,70,2.07,59,1.58],
    1067: ["魏","int",2,"BSA",30,0.76,70,2.37,65,1.94,47,1.58],
    1068: ["魏","int",2,"CSA",43,1.49,72,2.29,68,2.14,60,1.54],
    1069: ["群","str",1,"ACS",75,2.49,33,0.75,72,2.03,54,1.64],
    1070: ["群","int",2,"ABS",30,0.67,88,2.91,87,2.44,86,2.76],
    1071: ["蜀","int",3,"BSA",75,2.5,76,2.52,74,2.49,72,2.43],
    1072: ["魏","int",2,"BSA",20,0.33,86,2.93,72,1.88,54,1.53],
    1073: ["吳","cmd",1,"SBA",73,2.69,47,0.89,88,2.94,86,2.84],
    1074: ["群","int",2,"BSA",85,2.8,86,2.88,80,2.77,70,2.6],
    1075: ["魏","str",1,"ABS",89,2.93,12,0.79,85,2.56,83,2.54],
    1076: ["群","int",2,"SBA",21,0.31,87,2.95,85,2.83,88,2.78],
    1077: ["蜀","str",1,"ABS",88,2.92,50,1.52,83,2.68,86,2.88],
    2001: ["魏","cmd",2,"BBS",35,0.71,65,2.15,71,2.21,80,2.66],
    2002: ["群","str",1,"BAS",71,2.54,36,0.85,69,1.96,53,1.54],
    2004: ["群","str",1,"ABC",43,1.43,21,0.5,45,1.31,46,1.12],
    2005: ["群","cmd",1,"BCA",42,1.4,24,0.6,44,1.54,49,0.98],
    2006: ["蜀","str",1,"ACB",45,1.49,30,0.81,44,1.35,43,1.14],
    2007: ["蜀","str",1,"BAS",73,2.44,39,0.77,70,2.01,59,1.2],
    2008: ["蜀","int",2,"CSB",29,0.58,66,2.29,60,1.81,45,1.16],
    2009: ["魏","int",3,"BCA",40,1.08,43,1.15,42,1.11,42,1.02],
    2011: ["吳","cmd",1,"ABB",42,1.45,35,0.45,43,1.54,44,1.26],
    2016: ["群","str",1,"BCA",43,1.49,36,0.56,42,1.31,39,1.18],
    2018: ["魏","str",1,"ABS",73,2.43,45,0.72,70,2.19,54,1.68],
    2020: ["群","int",2,"BAC",17,0.41,42,1.45,40,1.21,37,1.14],
    2021: ["蜀","str",1,"SCA",75,2.37,35,0.99,70,2.13,43,1.22],
    2022: ["吳","str",1,"ACB",43,1.43,24,0.39,41,1.33,46,1.22],
    2023: ["蜀","str",1,"SCA",74,2.36,33,0.96,71,2.18,40,1.4],
    2024: ["魏","cmd",2,"BCA",33,0.54,40,1.41,42,1.61,43,1.22],
    2025: ["魏","int",2,"CBA",24,0.38,43,1.33,42,1.17,41,1.14],
    2027: ["吳","int",2,"CAC",20,0.37,42,1.43,39,1.31,43,1.18],
    2028: ["魏","int",2,"BAC",22,0.23,43,1.49,40,1.41,44,1.16],
    2029: ["吳","str",2,"CAC",42,1.41,23,0.4,40,1.37,44,1.28],
    2030: ["吳","int",2,"BAC",21,0.29,45,1.39,40,1.33,44,1.22]
  }
  const attrs = ['str', 'int', 'cmd', 'siege']
  const unitIndex = new Map([
    ['盾', 0], ['弓', 1], ['騎', 2], ['盾兵', 0], ['弓兵', 1], ['騎兵', 2],
    ['shield', 0], ['bow', 1], ['ride', 2], ['archer', 1], ['cavalry', 2],
    [1, 0], [2, 1], [4, 2]
  ])
  const limit = (x, lo, hi) => Number.isFinite(+x) ? Math.min(hi, Math.max(lo, Math.trunc(+x))) : lo
  const round = x => Math.round(x * 1e6) / 1e6
  // The fourth skill uses six rows: unlocked 0★ through 5★. A locked book uses no row.
  function bookLevel(star) {
    return star == null || star === '' ? 0 : limit(star, -1, 5) + 1
  }
  // TW live: ExEdition 7 → HeroBase.ServerGroup 7 → Star2. Star is the alternative schedule.
  function starPoints(star, star2 = true) {
    const n = limit(star, 0, 5)
    return star2 ? [0, 0, 20, 20, 50, 50][n] : n * 10
  }
  // TW help 129068, HeroUpgrade.Const[6] and S2 BuildingUpgrade[39].
  const troopsForLevel = lv => 100 * limit(lv, 1, 50)
  const hallTroops = lv => 450 * limit(lv, 0, 18)
  function get(id, lv, star, unit, opts = {}) {
    id = Number(id)
    if (!Object.hasOwn(rows, id)) return null
    lv = limit(lv, 1, 50)
    star = limit(star, 0, 5)
    const [camp, main, forceType, grades, ...growth] = rows[id]
    const spec = opts.spec === 'none' || attrs.includes(opts.spec) ? opts.spec : main
    const points = starPoints(star, opts.star2)
    const grade = grades[unitIndex.get(unit) ?? grades.indexOf('S')]
    // The troop editor uses grade × HeroUpgrade.Const[6] across all 50 levels.
    // The separate Level.Troops column is blank for levels 46–50.
    const m = {id, lv, star, camp, main, spec, points, grade, forceType, troops: troopsForLevel(lv)}
    attrs.forEach((key, n) => {
      m[key] = round(growth[2*n] + (lv - 1) * growth[2*n+1] + (key === spec ? points : 0))
    })
    // Percentage points per stat, TW descriptions 55018, 500608, 500609.
    // These are modeled combat contributions, not the barracks preview.
    const [strRate, intRate] = [null, [.065, .012], [.012, .065], [.04, .04]][forceType]
    m.atkPct = round(m.str * strRate + m.int * intRate)
    m.defPct = round(m.cmd * .065)
    m.siegePct = round(m.siege * .012)
    return m
  }
  // TW S2: troop editor adds Const[1022] once, plus BuildingUpgrade[39].SoldierNum.
  function team(members, hall = 0) {
    const active = members.filter(Boolean).slice(0, 3)
    const groups = new Map()
    let count = 0, camp = ''
    for (const m of active) {
      const n = (groups.get(m.camp) ?? 0) + 1
      groups.set(m.camp, n)
      if (n > count) {
        count = n
        camp = n > 1 ? m.camp : ''
      }
    }
    // Ordinary faction effect, independent of later-season bonds.
    const campPct = [0, 0, 2, 5][count]
    const sum = (key, base = 0) => round(active.reduce((a, m) => a + m[key], base))
    const baseTroops = active.length ? 900 : 0
    const heroTroops = sum('troops')
    const hallBonus = active.length ? hallTroops(hall) : 0
    return {
      baseTroops, heroTroops, hallBonus,
      camp, count, campPct, atkPct: sum('atkPct', campPct), defPct: sum('defPct', campPct),
      siegePct: sum('siegePct'), troops: baseTroops + heroTroops + hallBonus
    }
  }
  return Object.freeze({get, team, bookLevel, starPoints, troopsForLevel, hallTroops})
})()
