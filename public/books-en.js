// Keep the skill order aligned with skills.js for icons, prerequisites and saved progress.
const englishSkills = [
  [
    ["Apothecary", "—", "Brew a Vitality Pill and prepare a Medicine Chest to give an ally.", "10 Energy · 20 h cooldown"],
    ["Rare Remedies", "Apothecary", "Brewing or opening a gifted Medicine Chest can also yield a Guard Pill or Reinforcement Powder.", ""],
    ["Extra Dose", "Apothecary", "Brewing has a chance to yield one extra pill.", ""],
    ["Refinement", "Apothecary", "Gives pills a chance to improve in quality and upgrades your Medicine Chests.", ""],
    ["Rapid Recovery", "Refinement", "Heal all serious injuries among your unit’s generals. For 10 min, defeat causes no serious injuries.", "40 Energy · 20 h cooldown"],
    ["Rest & Regroup", "Rapid Recovery", "Shortens Rapid Recovery’s cooldown by 10 h.", ""],
    ["Restock", "Extra Dose", "Refill your reserves at the alliance supply point.", "20 Energy · 20 h cooldown"],
    ["Rapid Draft", "Restock", "Recruit 20% faster for 2 h after using Restock.", ""],
    ["Field Aid", "Rare Remedies", "Support allies on an empty tile. In PvP, a higher share of their casualties suffer only light wounds.", "50 Energy · 10 h cooldown"],
    ["Extended Care", "Field Aid", "Extends Field Aid by 30 min.", ""],
    ["Wider Reach", "Field Aid", "Field Aid covers 3 more units.", ""],
    ["Second Wind", "Rapid Recovery", "Rapid Recovery costs 20 less Energy.", ""],
    ["Efficient Supply", "Restock", "Restock costs 10 less Energy.", ""]
  ],
  [
    ["Army Farm", "—", "Turn a resource tile outside your city into a farm where you and your allies can gather.", "10 Energy · 20 h cooldown"],
    ["Daily Harvest", "Army Farm", "Gather 1 extra time per day.", ""],
    ["Rich Fields", "Army Farm", "Increases farm output by 20%.", ""],
    ["Spoils of War", "Daily Harvest", "For 60 min, earn up to 24,000 reserves based on the military merit you gain.", "10 Energy · 20 h cooldown"],
    ["Farm Expansion", "Army Farm", "The farm can be harvested 4 more times.", ""],
    ["Reinforce", "Farm Expansion", "Send reserves from your city to replenish a unit in the field.", "20 Energy · 10 h cooldown · Max 1 charge"],
    ["Quick Rally", "Reinforce", "Shortens Reinforce’s cooldown by 5 h.", ""],
    ["Reserve Force", "Reinforce", "Store up to 4 charges of Reinforce.", ""],
    ["Quick Turnaround", "Spoils of War", "Shortens the cooldown of Spoils of War by 10 h.", ""],
    ["Larger Garrison", "Spoils of War", "Raises the reserve cap for Spoils of War by 24,000.", ""],
    ["Stealth March", "Rich Fields", "Conceal one of your units and up to two nearby idle allied units for 180 sec.", "20 Energy · 1 h cooldown"],
    ["Swift Retreat", "Stealth March", "Shortens the cooldown of Stealth March by 45 min.", ""],
    ["Deep Cover", "Stealth March", "Extends Stealth March by 120 sec.", ""]
  ],
  [
    ["Early Harvest", "—", "Claim a portion of your resource tiles’ future output immediately.", "10 Energy · 20 h cooldown"],
    ["Crop Planning", "Early Harvest", "Gain 10% more resources from Early Harvest.", ""],
    ["Field Yield", "Early Harvest", "Early Harvest yields 20% more from tiles outside your city.", ""],
    ["City Yield", "Early Harvest", "Early Harvest yields 20% more from tiles inside your city.", ""],
    ["Disguise", "City Yield", "Pose as a unit of an enemy alliance for 30 min. Enemies can select your unit to expose it.", "5 Energy · 3 h cooldown"],
    ["Quick Change", "Disguise", "Shortens the cooldown of Disguise by 2 h.", ""],
    ["Decoy", "Crop Planning", "Place a decoy unit on an empty tile for 30 min.", "20 Energy · 3 h cooldown"],
    ["False Numbers", "Decoy", "Adds 2 more decoy units.", ""],
    ["Sabotage", "Field Yield", "Inflict a random debuff on an enemy’s main city.", "50 Energy · 5 h cooldown"],
    ["Disruption", "Sabotage", "Makes the effects of Sabotage stronger.", ""],
    ["Conserve Energy", "Sabotage", "Sabotage costs 20 less Energy.", ""],
    ["Stay Hidden", "Disguise", "Extends Disguise by 30 min.", ""],
    ["Lasting Illusion", "Decoy", "Extends Decoy by 30 min.", ""]
  ],
  [
    ["Requisition", "—", "Choose food, wood, stone or copper coins. The amount depends on your ruler’s hall level.", "10 Energy · 20 h cooldown"],
    ["Stockpile", "Requisition", "Gain 20% more resources from Requisition.", ""],
    ["Land Production", "Requisition", "Resource tiles produce 20% more of the chosen resource for 2 h.", ""],
    ["Industry", "Requisition", "City buildings produce 20% more of the chosen resource for 2 h.", ""],
    ["Pit Trap", "Stockpile", "Set a trap on an empty tile. It immobilizes a unit for 30 sec and removes troops equal to 5% of its maximum capacity.", "20 Energy · 20 h cooldown · Max 2 charges"],
    ["Deep Pit", "Pit Trap", "Extends the immobilization by 30 sec.", ""],
    ["Spikes", "Pit Trap", "A trapped unit loses an additional 5% of its maximum troop capacity.", ""],
    ["Upgrade Engines", "Industry", "Strengthen your alliance’s siege engines and defensive equipment.", "50 Energy · 10 h cooldown"],
    ["Heavy Machinery", "Upgrade Engines", "Increases the bonus from Upgrade Engines.", ""],
    ["Efficient Upgrades", "Upgrade Engines", "Upgrade Engines costs 20 less Energy.", ""],
    ["Fortify Beacon", "Land Production", "Fortify a Beacon Tower or its lookout. Each use increases maximum durability by 1%.", "50 Energy · 20 h cooldown"],
    ["Rapid Repairs", "Fortify Beacon", "Each fortification increases repair speed by 2%, up to 20%.", ""],
    ["Thick Walls", "Fortify Beacon", "Each fortification adds 1% more durability.", ""]
  ]
];

const englishRoles = [
  ["pojun", "Vanguard", "Front line", "Farming and reinforcements", "A good route for Dragon & Phoenix archers in group battles. Start with extra gathers and farm output. Use Spoils of War before fighting and Reinforce when you need troops in the field. If PvP is still a while off, take Farm Expansion first.", 1],
  ["jishi", "Medic", "Support", "Medicine and recovery", "Improve your brewing first, then unlock Rapid Recovery and Restock. For frequent alliance battles, take Field Aid and Wider Reach right after Rare Remedies.", 0],
  ["guimou", "Strategist", "Disruption", "Disguises and decoys", "Boost resource gains, then use Disguise and Decoy to split the enemy force. If a raid on a main city is coming up, take Sabotage right after Field Yield.", 2],
  ["xuangong", "Engineer", "Siege and defense", "Traps and siege engines", "Start with resources, then improve Pit Trap to hold chokepoints. For siege duty, take Upgrade Engines and Heavy Machinery right after Industry.", 3]
];

const englishPlayerFit = {
  pojun: {
    short: "Frequent field battles",
    who: "Best for players who pursue military merit and can stay with the main force through several waves. Short sessions make it harder to get full value from Spoils of War.",
    attack: "Use Spoils of War after rallying, just before combat. Use Reinforce to replenish troops as you advance.",
    defense: "Take turns holding objectives with the main force. Save Reinforce charges for the next counterattack."
  },
  jishi: {
    short: "Regular support shifts",
    who: "A low-cost way to help the whole alliance, even as a free player. Deliver medicine during short sessions or join frontline rescue efforts when you can attend rallies.",
    attack: "Hand out Medicine Chests before departure. Use Field Aid near the battlefield as the main force gathers.",
    defense: "Rotate with other Medics to support the garrison. Watch your reserves at the supply point and use Restock when they run low."
  },
  xuangong: {
    short: "Map knowledge and early setup",
    who: "Best for players who can study enemy routes and arrive before battle. If your schedule is unpredictable, help fortify defenses and share responsibility for key chokepoints.",
    attack: "Time your equipment upgrades for the siege. Set traps on routes enemy reinforcements must cross.",
    defense: "Fortify Beacon Towers early. Assign each teammate a different area so traps cover more routes."
  },
  guimou: {
    short: "Precise control and coordination",
    who: "Best for scouts who enjoy flanking, can stay online at critical moments and can switch targets quickly on command.",
    attack: "Place decoys on the flanks before the main force arrives. Approach in disguise on command. Enemies can expose you by selecting your unit.",
    defense: "Place decoys at secondary entrances to draw enemies away. Report any change of direction immediately."
  }
};
