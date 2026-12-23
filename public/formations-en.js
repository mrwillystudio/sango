// [source, name, generals, tactics, grade, assessment]. Keep indices stable for shared links.
const englishFormations = {
  bows: [
    {
      title: "Marksmen",
      use: "Hold the back line",
      effect: "Slightly slower. Damage builds up in combat until it reaches a cap. The distance to the main target grants an additional damage bonus.",
      teams: [
        ["Guide", "Dragon & Phoenix", "Zhuge Liang|Pang Tong|Sun Quan", "The top pick for this lineup. Keep Zhuge Liang’s Intelligence highest on the team to trigger Pang Tong’s bonus. Stay behind your shields and keep your distance. Moving clears your damage stacks.", "S", "Great at picking off low-Intelligence threats from range. A retreating front line can cost you your stacks."],
        ["Official", "Iron Chains", "Zhuge Liang|Pang Tong|Huang Yueying", "Huang Yueying buffs the general with the highest Intelligence. Keep Zhuge Liang in that spot, hold your ground and target low-Intelligence enemies. Sun Quan stays free for a Wu team.", "A", "Same-faction bonuses support one main damage dealer. Switch targets against high-Intelligence generals."],
        ["Guide", "Chain Reaction", "Sima Yi|Guo Jia|Pang Tong", "Sima Yi’s repeated hits work well with the war hawk’s freeze and Pang Tong’s chains in long fights. Keep Sima Yi’s Intelligence above Guo Jia’s.", "S", "Stacks and repeated hits reward long exchanges. They add less when chasing stragglers."],
        ["Guide", "Wu Fire Archers", "Sun Quan|Zhou Yu|Xiao Qiao", "Sun Quan makes enemies vulnerable, Zhou Yu sets them ablaze and Xiao Qiao follows up. Focus fire on enemies packed into a pass.", "A", "A choke point lets you burn several vulnerable units at once. Scattered enemies dilute the payoff."],
        ["Guide", "Wei Volley", "Xun You|Cheng Yu|Xun Yu", "Use Cheng Yu and Xun Yu to expose one target and focus it from behind shields.", "A", "A budget focus-fire team that needs cover against cavalry."],
        ["Theory", "Frost & Fire", "Sima Yi|Guo Jia|Zhou Yu", "Hold a choke point. Guo Jia’s hawk freezes enemies while Sima Yi and Zhou Yu wear them down.", "A", "Strong in drawn-out fights, weak against a quick disengage."],
        ["Theory", "Shu Reserve", "Xu Shu|Huang Yueying|Fa Zheng", "Use Xu Shu in the back line if you lack Zhuge Liang. Fa Zheng adds vulnerability. Check Intelligence after changing gear.", "B", "Saves your star generals, but Huang Yueying may end up buffing herself."],
      ]
    },
    {
      title: "Wudang Corps",
      use: "Seize key terrain",
      effect: "Slightly faster. The unit deals extra damage on high ground, on bridges, in valleys and in forests.",
      teams: [
        ["Guide", "Fire Archers", "Zhou Yu|Lu Su|Xiao Qiao", "Move onto favorable terrain first. Let Lu Su ignite targets, then follow up with Zhou Yu and Xiao Qiao. Dragon & Phoenix can also use this unit when moving between bridgeheads.", "S", "Bridgeheads combine a terrain bonus with clustered targets. Pursuit onto open ground costs you that bonus."],
        ["Official", "Wei Strategists", "Guo Jia|Sima Yi|Xun Yu", "Secure the bridgehead. Pair the war hawk’s freeze with Sima Yi’s sustained damage while Xun Yu makes enemies vulnerable. This frees Pang Tong for a second team.", "A", "Control buys time for sustained damage. Frequent redeployment cuts each exchange short."],
        ["Guide", "Budget Fire Archers", "Lu Su|Wu Guotai|Cheng Yu", "Lu Su ignites enemies, Wu Guotai hits burning targets and Cheng Yu makes them vulnerable. A good forest defense if you lack Zhou Yu.", "B", "Accessible burn synergy, but switching to an unlit target weakens the follow-up."],
        ["Theory", "Chains & Fire", "Zhou Yu|Lu Su|Pang Tong", "Lu Su keeps enemies burning while Pang Tong applies chains. Zhou Yu needs the highest Intelligence on the team to benefit from Pang Tong’s critical hit bonus.", "A", "Terrain boosts a mix of fire and chain damage, but this takes Pang Tong away from Dragon & Phoenix."],
        ["Guide", "Wu Sustain", "Lu Su|Wu Guotai|Bu Lianshi", "Let Lu Su ignite targets for Wu Guotai. Bu Lianshi heals as you rotate between bridges and hills.", "A", "Good staying power, less burst for quick kills."],
        ["Official", "Shu Starter", "Wang Ping|Fa Zheng|Mi Zhu", "Use Fa Zheng’s vulnerability against resource guards. Take favorable terrain before fighting players.", "B", "Easy to field early, with little healing for sustained combat."],
        ["Theory", "Highland Chains", "Zhuge Liang|Pang Tong|Lu Su", "Keep Zhuge Liang highest in Intelligence. Combine chains and fire at a narrow bridgehead.", "A", "More mobile than a static back line, but lacks Sun Quan’s skill boosts."],
      ]
    },
    {
      title: "Kite Archers",
      use: "Fly over obstacles",
      effect: "Slightly lower Defense. Take off out of combat to cross obstacles at high speed. Ranged enemies can still hit you in flight. Land before attacking.",
      teams: [
        ["Guide", "Battle of Wits", "Zhuge Liang|Huang Yueying|Fa Zheng", "Land safely and use Fa Zheng’s vulnerability effect to help Zhuge Liang pick off low-Intelligence targets. Avoid flying over archers. The official guide says Kite Archers cannot fight on resource tiles or against Qingzhou Bandits, so use other archers for early expansion.", "S", "Bypass the front line to exploit an Intelligence gap. Enemy archers covering the landing zone make this risky."],
        ["Guide", "War Hawks", "Guo Jia|Xun Yu|Cheng Yu", "Land on a flank with a clear escape route. Summon the war hawk, then use skills that hit repeatedly to trigger bonus damage against frozen targets.", "A", "Good for tying up a flank. An immediate retreat after landing cuts off repeated hits."],
        ["Theory", "Dragon & Phoenix Flank", "Zhuge Liang|Pang Tong|Fa Zheng", "Scout for isolated, low-Intelligence enemies. Land and focus fire with Fa Zheng’s vulnerability effect and Pang Tong’s critical hit bonus. Try this if you lack Sun Quan.", "A", "Strong burst if your lead has the highest Intelligence on the team and a clear edge over the target."],
        ["Theory", "Flanking Fire", "Sun Quan|Zhou Yu|Lu Su", "Land near a cluster of enemies and let Sun Quan make them vulnerable. Lu Su keeps the fire going more reliably, at the cost of Xiao Qiao’s Defense bonus.", "B", "Flight opens a route to clustered back lines. Without cover, the team risks focus fire on landing."],
        ["Guide", "Wei Ambush", "Guo Jia|Xun Yu|Xun You", "Swap Xun You in for Cheng Yu. Land on a flank and summon the hawk against an isolated target.", "A", "Freeze buys time, but ranged defenders can punish a bad landing."],
        ["Theory", "Wu Fire Raid", "Zhou Yu|Xiao Qiao|Bu Lianshi", "Land near allies. Zhou Yu ignites targets for Xiao Qiao while Bu Lianshi heals.", "A", "Healing helps with a second wave, but ignition relies on Zhou Yu."],
        ["Theory", "Flank Support", "Fa Zheng|Wang Ping|Huang Yueying", "Land with allies and use Fa Zheng to make their target vulnerable. Avoid solo raids.", "B", "Low-cost support for a group, with limited solo finishing power."],
      ]
    },
  ],
  shields: [
    {
      title: "Halberdiers",
      use: "Stop cavalry",
      effect: "Slightly faster. Basic attacks that damage enemy cavalry have a chance to immobilize them.",
      teams: [
        ["Guide", "Budget Weaken", "Guan Xing|Meng Huo|Liao Hua", "Meng Huo weakens enemies, Liao Hua follows with basic attacks and Guan Xing deals damage. Guard the front corner of your archer line and wait for cavalry to approach. Immobilization can fail, so avoid long chases.", "B", "Tier-two generals can fill a guard slot. Chance-based roots alone cannot reliably cover a wide flank."],
        ["Official", "Peach Garden", "Liu Bei|Zhang Fei|Guan Yu", "Liu Bei heals, Zhang Fei weakens enemies and Guan Yu makes them vulnerable. Pin down cavalry so your back line can focus fire.", "S", "Healing helps absorb repeated cavalry waves. The anti-cavalry root adds little against archers."],
        ["Guide", "Jiangdong Slows", "Sun Jian|Huang Gai|Gan Ning", "Guard a flank. Multiple slows work alongside the Halberdiers’ immobilization to keep enemy cavalry from escaping.", "S", "Slows help even when the root fails. You still need back-line damage to drive cavalry off."],
        ["Theory", "Taunt & Counter", "Zhang Jiao|Zhang Fei|Guan Yu", "Zhang Jiao draws enemies in, Zhang Fei weakens them and Guan Yu makes them vulnerable. Bring archers for support. This team lacks healing and struggles alone in long fights.", "A", "Good at punishing the first charge. Late reinforcements can leave this team in a costly battle of attrition."],
        ["Guide", "Shu Interceptors", "Guan Xing|Zhang Bao (Shu)|Liao Hua", "Screen the archers and use Weaken for Liao Hua. Check that Guan Xing gets the Might buff.", "A", "Affordable faction bonus, but gear can redirect the buff."],
        ["Theory", "Cavalry Trap", "Zhang Jiao|Sun Jian|Gan Ning", "Taunt with Zhang Jiao, then slow with Sun Jian and Gan Ning. Approach from the side to land basic attacks.", "A", "Layered control protects archers, but there is little healing under focus fire."],
        ["Theory", "Outpost Guard", "Zhang Fei|Meng Huo|Liao Hua", "Use Zhang Fei and Meng Huo to weaken attackers for Liao Hua.", "B", "Delays a rush well, but gives up Guan Yu’s vulnerability effect."],
      ]
    },
    {
      title: "Ironclads",
      use: "Absorb ranged fire",
      effect: "Slightly slower. The unit takes less damage from ranged attacks.",
      teams: [
        ["Guide", "Three Immortals", "Zhang Jiao|Yu Ji|Zuo Ci", "Zhang Jiao shields and taunts, Yu Ji heals and Zuo Ci’s clones absorb hits. Let this team lead the push through a pass defended by archers. Keep your back line behind the shields.", "S", "Buys time for archers to set up. Low speed makes it hard to cover a gap on the opposite flank."],
        ["Official", "Mixed Bulwark", "Zhang Jiao|Zhang Fei|Liu Bei", "Swap Guan Yu out of Peach Garden for Zhang Jiao’s shields and taunt. Zhang Fei reduces enemy damage and Liu Bei heals. This helps you advance under heavy bow fire, but you lose Guan Yu’s vulnerability effect.", "S", "Handles ranged pressure and weakens enemies up close. Mixing factions costs the Attack and Defense bonus."],
        ["Guide", "Yellow Turbans", "Zhang Jiao|Zhang Bao (Qun)|Zhang Liang", "Have Zhang Jiao activate Yellow Heaven first so Zhang Bao can boost Defense. Use this front line if you lack Yu Ji or Zuo Ci.", "B", "An accessible same-faction front line. Without Yu Ji’s healing, losses add up over repeated fights."],
        ["Guide", "Shu Weaken", "Zhang Fei|Meng Huo|Guan Yu", "Zhang Fei and Meng Huo keep enemies weakened so Guan Yu can make them vulnerable. Hold a narrow pass where enemies cannot easily get around you.", "A", "Turns defense into offense at close range. It struggles to retaliate against enemies who keep their distance."],
        ["Guide", "Wu Gate Guard", "Huang Gai|Cheng Pu|Gan Ning", "Wait for enemies to enter the pass before applying slows with Huang Gai and Gan Ning.", "B", "Slows an advance but struggles to chase retreating archers."],
        ["Theory", "Shu Bulwark", "Liu Bei|Zhang Fei|Wei Yan", "Liu Bei heals while Zhang Fei weakens attackers. Let Wei Yan hold the line when surrounded.", "A", "Durable against a crowd, less effective against a lone target."],
        ["Theory", "Healing Taunt", "Zhang Jiao|Yu Ji|Zhang Fei", "Open with Zhang Jiao’s shield and taunt. Yu Ji heals and Zhang Fei applies Weaken.", "A", "Frees Liu Bei for another team, but loses Zuo Ci’s clones."],
      ]
    },
    {
      title: "Greatshields",
      use: "Hold a pass in pairs",
      effect: "Slightly slower. On entering combat, this unit automatically links to a nearby shield unit you control. Both take less damage and share all incoming damage.",
      teams: [
        ["Guide", "Three Immortals Lead", "Zhang Jiao|Yu Ji|Zuo Ci", "Lead your second team with Guan Xing alongside Meng Huo and Liao Hua. Keep both units close and watch their troop counts. An ally’s shield unit cannot trigger your link.", "S", "Shields and healing sustain a long hold, but a depleted partner may force an early rotation."],
        ["Official", "Early Support Shields", "Guan Xing|Zhang Bao (Shu)|Wei Yan", "Pair with Zhang Jiao’s Three Immortals without reusing any generals. Bring both units together before engaging so neither faces concentrated fire alone.", "A", "Fills a second shield slot while saving key generals. Separation from the main unit costs damage sharing."],
        ["Theory", "Sustained Defense", "Zhang Jiao|Yu Ji|Liu Bei", "Combine Zhang Jiao’s shields with healing from Yu Ji and Liu Bei. Use Zhang Fei, Meng Huo and Guan Yu on the second team to keep your damage up.", "A", "Two healers can stall for reinforcements, but this commits both healers to one team."],
        ["Theory", "Clone Counterattack", "Zhang Jiao|Zuo Ci|Guan Yu", "Taunts and clones absorb concentrated fire while Guan Yu gains bonuses when surrounded. Pair with Guan Xing, Meng Huo and Liao Hua. Watch your troop count as this lineup lacks healing.", "B", "Crowded fights favor counterattacks, but a long encirclement drains the linked unit too."],
        ["Guide", "Qun Reserve", "Zhang Liang|Zhang Yan|Zhang Bao (Qun)", "Pair with a second shield unit of Liu Bei, Zhang Fei and Guan Yu. Keep both units together.", "B", "Leaves Zhang Jiao available, at the cost of Zhang Bao’s Yellow Heaven synergy."],
        ["Guide", "Shu Shield Link", "Wei Yan|Guan Xing|Liao Hua", "Advance beside your Three Immortals. Wei Yan absorbs pressure in a crowd while Guan Xing deals damage.", "A", "No overlap with the Immortals. Check both health bars before linking."],
        ["Theory", "Wu Escort", "Sun Jian|Gan Ning|Cheng Pu", "Use slows to protect your other shield unit of Liu Bei, Zhang Fei and Guan Yu. Stay in link range.", "A", "Effective in narrow passes, slower to reposition than Halberdiers."],
      ]
    },
  ],
  riders: [
    {
      title: "Tiger & Leopard Cavalry",
      use: "Reinforce and pursue",
      effect: "Slightly faster. Periodic charges grant a burst of speed when closing on a target. Periodic area damage splits among up to five enemy units.",
      teams: [
        ["Guide", "Budget Pursuit", "Xu Huang|Zhang Xingcai|Guan Yinping", "Xu Huang boosts speed, Zhang Xingcai exploits the speed gap and Guan Yinping boosts basic attacks for the team. Chase isolated archers. Grouped enemies split the damage.", "B", "Charges close the gap quickly. A shield screen can cut off follow-up basic attacks on the target."],
        ["Player", "Mixed Speed Rush", "Cao Cao|Dian Wei|Ma Chao", "Cao Cao boosts speed, Dian Wei exploits the speed gap and Ma Chao follows up with basic attacks. Check Ma Chao’s war manual first and break off if the enemy slows you down.", "A", "Combines speed-based damage with follow-up attacks at the cost of a full Wei team’s faction bonus."],
        ["Guide", "Wei Skirmishers", "Xu Huang|Dian Wei|Cao Cao", "Xu Huang slows the enemy and Cao Cao speeds up your unit, widening the speed gap for Dian Wei. Pick off isolated units while keeping Ma Chao free.", "S", "Both speed buffs and slows help Dian Wei. The payoff drops against targets you struggle to slow."],
        ["Official", "Shu Pursuit", "Zhao Yun|Ma Chao|Guan Yinping", "Zhao Yun boosts speed, Ma Chao makes follow-up attacks and Guan Yinping strengthens basic attacks. Unlock Guan Yinping’s war manual for her own follow-up attacks.", "S", "Charging into follow-up attacks excels in short pursuits. Halberdiers can stop a head-on approach."],
        ["Guide", "Budget Wei", "Xu Huang|Yue Jin|Cao Pi", "Let Xu Huang create a speed gap for Yue Jin. Cao Pi adds skill damage. Charge isolated targets.", "A", "Needs neither Cao Cao nor Dian Wei, but slows hurt its damage."],
        ["Theory", "Double Rush", "Zhao Yun|Dian Wei|Cao Cao", "Stack speed from Zhao Yun and Cao Cao for Dian Wei. Charge through gaps on the flank.", "A", "Closes gaps fast, but wastes mobility in a static brawl."],
        ["Theory", "Wei Pursuit", "Xu Huang|Yue Jin|Dian Wei", "Let Xu Huang slow one enemy for Dian Wei and Yue Jin. Keep all three on the same target.", "B", "Keeps the Wei bonus without Cao Cao, but depends heavily on a speed gap."],
      ]
    },
    {
      title: "War Elephants",
      use: "Advance in groups",
      effect: "Slightly slower. Nearby friendly War Elephant units increase damage dealt and reduce damage taken. Both bonuses stack up to a cap.",
      teams: [
        ["Guide", "Lü Bu’s Duelists", "Lü Bu|Chen Gong|Diao Chan", "Keep Lü Bu’s Might highest on the team to benefit from Chen Gong’s armor break and Diao Chan’s support. Rally with allies before advancing. Chasing alone can put you outside bonus range.", "A", "Elephant support helps break a priority target. Low mobility makes it hard to finish retreating units."],
        ["Guide", "Area Damage", "Lü Bu|Gao Shun|Lü Lingqi", "Gao Shun buffs the general with the highest Might. All three deal area damage. Advance with the other elephants and engage where enemies cluster.", "S", "Massed elephants and three area attacks shine in pitched battles. Spread-out enemies reduce their value."],
        ["Theory", "Armor Break", "Lü Bu|Chen Gong|Gao Shun", "Both deputies empower Lü Bu for frontal attacks against clustered enemies. Stay close to the other elephants since you lack Diao Chan’s healing.", "A", "Armor break sets up a strong burst, but the lineup loses impact if Gao Shun’s skill damage bonus goes to someone other than Lü Bu."],
        ["Theory", "Mixed Assault", "Lü Bu|Diao Chan|Cao Cao", "Diao Chan buffs Lü Bu and Cao Cao adds mobility. Move between fronts with the group. If Cao Cao is already with Dian Wei, use Chen Gong instead.", "B", "Gets Lü Bu to the main fight faster, but leaves Cao Cao unavailable for a pursuit team."],
        ["Guide", "Qun Rally", "Gao Shun|Lü Lingqi|Gongsun Zan", "Enter with allied elephants. Gongsun Zan helps slow enemies. Gao Shun boosts skill damage for the general with the highest Might.", "B", "Works without Lü Bu, but has less finishing power."],
        ["Theory", "Line Breakers", "Lü Bu|Dian Wei|Cao Cao", "Lü Bu hits clustered enemies. Cao Cao helps Dian Wei create a speed gap. Stay with the herd.", "A", "Heavy frontal damage, but the elephant speed penalty limits Dian Wei."],
        ["Theory", "Qun Escort", "Lü Bu|Gao Shun|Diao Chan", "Keep Lü Bu highest in Might to receive both deputies’ buffs. Wait for allied elephants.", "A", "Concentrates buffs on the lead but gives up Chen Gong’s armor break."],
      ]
    },
    {
      title: "White Horse Riders",
      use: "Strike from behind",
      effect: "Slightly lower Attack and Defense, with a small boost to range. When attacking from directly behind an enemy unit, every general’s basic attacks have a 100% critical hit chance.",
      teams: [
        ["Official", "Shu Pursuit", "Ma Chao|Zhao Yun|Guan Yinping", "Guan Yinping boosts basic attacks. Let your front line engage, then circle around to the rear. Reposition if the enemy turns. Only basic attacks get guaranteed critical hits.", "S", "Basic attack buffs pair well with rear critical hits. Frontal fights expose the unit’s reduced Attack and Defense."],
        ["Guide", "Budget Rear Attack", "Xu Huang|Zhang Xingcai|Guan Yinping", "Xu Huang widens the speed gap while Zhang Xingcai and Guan Yinping boost basic attacks. Strike retreating units from behind.", "A", "Retreating enemies are easy to hit from behind. If they turn to fight, you need room to circle around again."],
        ["Theory", "Fast Flank", "Zhao Yun|Ma Chao|Cao Cao", "Two speed boosts help Zhao Yun and Ma Chao reach the enemy rear and keep landing basic attacks. Reposition when the target turns.", "A", "Excellent mobility for flanking in open ground. Replacing Guan Yinping costs a teamwide basic attack bonus."],
        ["Theory", "Mixed Pursuit", "Ma Chao|Guan Yinping|Cao Cao", "Cao Cao’s speed boost helps Ma Chao reach the rear while Guan Yinping strengthens basic attacks. Try this if you lack Zhao Yun. Avoid head-on clashes.", "B", "A fast basic attack option without Zhao Yun. Tight terrain leaves little room to exploit that speed."],
        ["Theory", "Shu Light Horse", "Zhao Yun|Zhang Xingcai|Guan Yinping", "Use Zhao Yun to get behind the target. Zhang Xingcai uses the speed gap and Guan Yinping boosts basic attacks.", "A", "Keeps the Shu bonus without Ma Chao, but needs room to reposition."],
        ["Theory", "Rear Pursuit", "Ma Chao|Zhao Yun|Xu Huang", "Xu Huang slows the enemy while Zhao Yun helps Ma Chao reach the rear for pursuit attacks.", "A", "Tracks fleeing units well, but loses Guan Yinping’s teamwide basic attack buff."],
        ["Theory", "Budget Flank", "Gongsun Zan|Zhang Xingcai|Guan Yinping", "Gongsun Zan slows the target for Zhang Xingcai. Circle around before attacking.", "B", "Frees Xu Huang for Wei cavalry. Avoid head-on fights."],
      ]
    },
  ],
}
