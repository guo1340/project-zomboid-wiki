/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "traits": [
    {
      "id": "smoker",
      "name": "Smoker",
      "polarity": "negative",
      "cost": "+3",
      "difficulty": "Moderate",
      "worthIt": "Skip if you want Athletic",
      "tone": "Smoker gives you 3 points in Build 42.23, but it rules out Athletic. Pass on it if you plan to spend long stretches away from your tobacco supply.",
      "sidebarTip": "Remove Smoker before you look for Athletic. Adding more points cannot make the pair compatible.",
      "summaryRows": [
        [
          "Excludes",
          "Athletic"
        ],
        [
          "Watch",
          "Stress and unhappiness"
        ]
      ],
      "sections": [
        {
          "h": "Can those three points pay for Strong?",
          "paragraphs": [
            "Start with Custom Occupation and no extra sandbox points. Its 8 points leave you 2 short of Strong, which costs 10. Add Smoker and the balance becomes 8 + 3 − 10 = 1 point left. You can leave that point unspent.",
            "Try the same plan with Athletic and the price still fits, but the pair is forbidden. For a Fitness bonus that works with Smoker, Fit costs 6 points and adds 2 Fitness levels."
          ]
        },
        {
          "h": "Why is my survivor still stressed?",
          "paragraphs": [
            "The Stressed icon combines ordinary stress with nicotine withdrawal. Even if withdrawal clears, the other part can keep the warning on screen. Check the separate Unhappy icon before deciding whether the character’s mood has improved.",
            "The trait description warns that going without tobacco can raise unhappiness. It also describes relief after smoking. In one player’s unmodded 42.23.0 debug test, a single cigarette cleared withdrawal, yet unhappiness only fell from 50 to 49.95. That’s a drop of just 0.05 points in that test. Don’t count on a cigarette to clear both warnings."
          ]
        },
        {
          "h": "Plan for the trip back",
          "paragraphs": [
            "Before leaving town, count the tobacco you can take and set some aside for the return trip. If a delay would send you searching unfamiliar buildings just for tobacco, shorten the trip. For a survivor who will live far from town, consider another drawback at character creation."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare Strong and Stout",
          "href": "/traits/strong/"
        },
        {
          "label": "Compare Fit and Athletic",
          "href": "/traits/athletic/"
        },
        {
          "label": "Report a correction",
          "href": "/contact/"
        }
      ],
      "buildStatus": "Build 42.23 stable · PC single-player",
      "lastUpdated": "2026-12-18",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 character files",
          "note": "Custom Occupation budget, Smoker description and conflicts, Strong and Fit costs, and the minimum final balance.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PinDrop · Status icons",
          "note": "The Stressed warning includes nicotine stress. Unhappy has its own indicator.",
          "url": "https://pindrop.gg/project-zomboid/moodles"
        },
        {
          "label": "Amfysky · Smoker test on The Indie Stone forums",
          "note": "Single-player debug output for a cigarette in stable 42.23.0. This is a player report.",
          "url": "https://theindiestone.com/forums/topic/104149-4223-smoking-barely-reduces-unhappiness-for-smokers-005-instead-of-5/"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release on 14 December 2026.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Smoker in Project Zomboid 42.23 | Points and withdrawal",
        "description": "Smoker gives 3 points and rules out Athletic. See a build that can use the refund and why a cigarette may leave your survivor unhappy in Build 42.23."
      }
    },
    {
      "id": "athletic",
      "name": "Athletic",
      "polarity": "positive",
      "cost": "-10",
      "difficulty": "Easy",
      "worthIt": "For long runs on foot",
      "tone": "Pick Athletic for +4 Fitness and longer runs before your survivor tires. It costs 10 points in Build 42.23. If the skill you want to raise is Running, check Runner instead.",
      "sidebarTip": "Read both skill names on the character screen. Runner adds a Running level. Athletic adds Fitness.",
      "summaryRows": [
        [
          "Skill",
          "+4 Fitness"
        ],
        [
          "Conflicts",
          "Fit, Smoker and others"
        ]
      ],
      "sections": [
        {
          "h": "Two ways to spend 10 points",
          "paragraphs": [
            "Athletic’s description lists faster running and the ability to keep running longer. Take it when you want the larger Fitness bonus for a route with long gaps between places to stop.",
            "Fit costs 6 points for +2 Fitness. Runner costs 4 for +1 Running. Together they cost 6 + 4 = 10 points. This trades two of Athletic’s starting Fitness levels for one Running level. Pick the combination if you want both skills on the sheet."
          ]
        },
        {
          "h": "When the character screen blocks your choice",
          "paragraphs": [
            "If Athletic is missing, check for conflicts first. You cannot pair it with Fit, Smoker, Out of Shape, Unfit, High Weight, Very High Weight or Very Low Weight. If you want to keep Smoker, Fit and Runner are compatible with it.",
            "If Athletic is selected but the balance is negative, check the budget. Custom Occupation starts with 8 points without sandbox extras. Athletic alone puts you 2 points short. Slow Reader gives 2 back, so 8 + 2 − 10 = 0 points. That balance works if you can live with slower reading."
          ]
        },
        {
          "h": "What to do when you see Out of Breath",
          "paragraphs": [
            "Out of Breath warns that running and swinging a weapon are already difficult. If you reach it on the way to a building, find a safe place to rest before going inside. For the next run, choose a closer stopping point so you have room to retreat."
          ]
        }
      ],
      "related": [
        {
          "label": "Check the Smoker tradeoff",
          "href": "/traits/smoker/"
        },
        {
          "label": "Read the warnings on a loot run",
          "href": "/guides/common-beginner-mistakes/"
        },
        {
          "label": "Report a correction",
          "href": "/contact/"
        }
      ],
      "buildStatus": "Build 42.23 stable · PC single-player",
      "lastUpdated": "2026-12-18",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 character files",
          "note": "Skill bonuses, prices, conflicts, Slow Reader and the zero-point finish.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PinDrop · Status icons",
          "note": "The Out of Breath warning and its effect on running and weapon swings.",
          "url": "https://pindrop.gg/project-zomboid/moodles"
        },
        {
          "label": "PinDrop · Occupations in Build 42.23",
          "note": "Custom Occupation starts with 8 points before other choices.",
          "url": "https://pindrop.gg/project-zomboid/guides/best-occupations"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release on 14 December 2026.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Athletic vs Fit and Runner | Project Zomboid 42.23",
        "description": "Athletic costs 10 points for +4 Fitness. Compare it with Fit and Runner, check the Smoker conflict and balance a Custom Occupation build in 42.23."
      }
    },
    {
      "id": "strong",
      "name": "Strong",
      "polarity": "positive",
      "cost": "-10",
      "difficulty": "Easy",
      "worthIt": "For heavier loads and knockback",
      "tone": "Choose Strong if your survivor gets weighed down while there is still room in the bag. In Build 42.23 it costs 10 points for +4 Strength, more carrying capacity and extra melee weapon knockback.",
      "sidebarTip": "Pack your usual kit first. Use the remaining carrying capacity to decide which loot is worth taking home.",
      "summaryRows": [
        [
          "Skill",
          "+4 Strength"
        ],
        [
          "Excludes",
          "Stout, Weak, Puny"
        ]
      ],
      "sections": [
        {
          "h": "Which limit are you hitting?",
          "paragraphs": [
            "If you see a Heavy Load warning, check how much the character is carrying. Stout also improves carrying capacity and melee knockback, but it costs 6 points and gives +2 Strength. You cannot stack Strong with Stout, Weak or Puny.",
            "If the bag fills up while the character still has carrying capacity to spare, look at Organized. It costs 4 points and expands container capacity. With 10 points to spend, Stout plus Organized costs 6 + 4 = 10. You give up two starting Strength levels compared with Strong and gain room in containers."
          ]
        },
        {
          "h": "Leave a margin for the way back",
          "paragraphs": [
            "Suppose the character’s load reads 12 out of 15 after you equip your usual kit. That leaves 15 − 12 = 3 units. If the loot adds 4 to the displayed load, you are at 16, one over the limit. Leave behind enough to lower the reading by 2 and you return at 14, with one unit to spare.",
            "Use your own inventory reading in place of these example numbers. An equipped backpack reduces the burden of its contents, so the space you fill in the bag can differ from the load you add to your survivor. The +4 on Strong counts skill levels. It doesn’t tell you how many more items will fit."
          ]
        },
        {
          "h": "When to settle for Stout",
          "paragraphs": [
            "If a normal haul already fits and you mainly want extra knockback, try budgeting for Stout first. Spending 6 instead of 10 leaves 4 points for another choice. Keep a route out of melee range even with Strong."
          ]
        }
      ],
      "related": [
        {
          "label": "Read the warnings on a loot run",
          "href": "/guides/common-beginner-mistakes/"
        },
        {
          "label": "Compare bonuses for running",
          "href": "/traits/athletic/"
        },
        {
          "label": "Report a correction",
          "href": "/contact/"
        }
      ],
      "buildStatus": "Build 42.23 stable · PC single-player",
      "lastUpdated": "2026-12-18",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 character files",
          "note": "Strong, Stout and Organized prices, exclusions and tooltips.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PinDrop · Status icons",
          "note": "Heavy Load warnings refer to the character’s carrying capacity.",
          "url": "https://pindrop.gg/project-zomboid/moodles"
        },
        {
          "label": "PinDrop · Strength skill",
          "note": "The starting Strength bonuses from Strong and Stout.",
          "url": "https://pindrop.gg/project-zomboid/skills/strength"
        },
        {
          "label": "PZwiki · Containers in 42.23.0",
          "note": "Bag capacity and how equipping a bag reduces the burden of its contents.",
          "url": "https://pzwiki.net/wiki/Container"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release on 14 December 2026.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Strong vs Stout and Organized | Project Zomboid 42.23",
        "description": "Strong costs 10 points for +4 Strength. Compare Stout and Organized at the same price and check how much of your haul your character can carry."
      }
    },
    {
      "id": "keen-hearing",
      "name": "Keen Hearing",
      "polarity": "positive",
      "cost": "-6",
      "difficulty": "Easy",
      "tone": "Keen Hearing saves more runs than armour ever will.",
      "whyPlayersTake": "It widens your awareness bubble — the cone in which zombies are detected and shown to you. More warning means fewer ambushes, and ambushes are what kill careful players.",
      "earlyImpact": "Quietly huge. Most early deaths come from a zombie you did not know was there. Keen Hearing turns those flank attacks into \"noticed in time\" moments.",
      "midImpact": "Pairs beautifully with stealthy play. Better detection lets you route around groups instead of fighting through them, conserving endurance and durability.",
      "lateImpact": "Never stops mattering. Information is the resource that prevents the surprise death, and surprise deaths happen at every stage of the game.",
      "hidden": "The benefit is psychological as much as mechanical — knowing what is behind you lets you commit to fights and movement with confidence instead of constant nervous turning.",
      "worthIt": "Yes. Many veterans consider it close to mandatory on cautious, long-term builds.",
      "occupationPairings": [
        "burglar",
        "police-officer",
        "veteran"
      ],
      "communityVerdict": "Frequently called an underrated must-have; the awareness it grants prevents exactly the deaths that feel \"unfair.\""
    },
    {
      "id": "weak-stomach",
      "name": "Weak Stomach",
      "polarity": "negative",
      "cost": "+3",
      "difficulty": "Easy",
      "tone": "Weak Stomach sounds terrifying until you realise most experienced players avoid dangerous food entirely anyway.",
      "whyPlayersTake": "It increases the chance of getting sick from questionable food — but if your food discipline is good, that chance rarely gets a chance to fire.",
      "earlyImpact": "Low, provided you do not eat rotten or borderline food. Early on you usually have fresh loot, so the downside almost never triggers.",
      "midImpact": "Manageable. Once you cook properly and keep an eye on freshness, the trait is mostly theoretical. Good cooking practice neutralises it.",
      "lateImpact": "Effectively free on a disciplined run. A survivor who never gambles on sketchy food never pays the Weak Stomach tax.",
      "hidden": "The trait punishes a behaviour good players already avoid. You are essentially being paid 3 points to keep a habit you should keep regardless.",
      "worthIt": "Yes for experienced players. Risky for brand-new players who have not built food discipline yet.",
      "occupationPairings": [
        "unemployed",
        "carpenter",
        "engineer"
      ],
      "communityVerdict": "Considered near-free points by veterans; the consensus caveat is that beginners should learn food management first."
    },
    {
      "id": "lucky",
      "name": "Lucky",
      "polarity": "positive",
      "cost": "-4",
      "difficulty": "Easy",
      "tone": "Lucky is a small, quiet trait that improves the texture of every loot run you ever do.",
      "whyPlayersTake": "It nudges loot tables and foraging in your favour. No single pickup feels different, but the cumulative effect over hundreds of containers is genuine.",
      "earlyImpact": "Subtle. You will not notice it on any one house, but a slightly better stream of useful loot helps the fragile early game.",
      "midImpact": "Pairs well with foraging and scavenging playstyles where you open a large number of loot sources and small probability shifts add up.",
      "lateImpact": "Marginal but never negative. It is points spent on consistency rather than power.",
      "hidden": "Because the effect is statistical and invisible, players routinely under- or over-rate it. Treat it as a cheap consistency tax, not a power pick.",
      "worthIt": "Situational. Fine as a points filler; never a priority over survivability traits.",
      "occupationPairings": [
        "burglar",
        "unemployed"
      ],
      "communityVerdict": "Generally seen as a low-impact but harmless filler trait — pleasant, not transformative."
    },
    {
      "id": "brave",
      "name": "Brave",
      "polarity": "positive",
      "cost": "-4",
      "difficulty": "Easy",
      "tone": "Brave does not make you stronger — it stops fear from making you weaker.",
      "whyPlayersTake": "It reduces panic. Panic hurts your combat accuracy and clouds the screen, so a calmer survivor simply fights better when surrounded.",
      "earlyImpact": "Useful. Beginners spend a lot of the early game panicking, and panic-induced misses cause exactly the swarm deaths they fear.",
      "midImpact": "Steady value. As you face larger groups intentionally, keeping accuracy under pressure is worth real points.",
      "lateImpact": "Less critical once you naturally desensitise to zombies through experience, but it never becomes a liability.",
      "hidden": "Panic resistance also smooths your mood and decision-making. A non-panicking survivor makes fewer frantic, fatal choices.",
      "worthIt": "Yes for nervous or newer players; optional for veterans who have learned to stay calm anyway.",
      "occupationPairings": [
        "fire-officer",
        "police-officer",
        "veteran"
      ],
      "communityVerdict": "Solid mid-tier pick — especially recommended to beginners who notice panic wrecking their fights."
    },
    {
      "id": "fast-learner",
      "name": "Fast Learner",
      "polarity": "positive",
      "cost": "-6",
      "difficulty": "Moderate",
      "tone": "Fast Learner is an investment trait — it pays nothing today and a great deal six weeks from now.",
      "whyPlayersTake": "It boosts XP gain across all skills. Every hour of carpentry, cooking, farming and combat XP arrives faster for the entire run.",
      "earlyImpact": "Low. On Day One you have no XP to multiply, so the trait feels dead.",
      "midImpact": "Where it shines. As you grind skills, the multiplier compounds and you hit useful skill breakpoints noticeably sooner.",
      "lateImpact": "Strong on long runs and weaker on short ones. The longer you survive, the more total XP it has accelerated.",
      "hidden": "It multiplies skill-book bonuses too, so a Fast Learner with the right books levels key skills dramatically faster than the point cost implies.",
      "worthIt": "Yes for players who commit to long runs; skippable for short, combat-focused playthroughs.",
      "occupationPairings": [
        "carpenter",
        "engineer",
        "unemployed"
      ],
      "communityVerdict": "Respected on long-term builds; the common note is that its value is entirely back-loaded."
    },
    {
      "id": "outdoorsman",
      "name": "Outdoorsman",
      "polarity": "positive",
      "cost": "-2",
      "difficulty": "Easy",
      "tone": "Outdoorsman is cheap insurance against the wilderness quietly killing you.",
      "whyPlayersTake": "It reduces the damage and chill from moving through trees and bushes, and softens cold-weather penalties. For two points, it removes a steady stream of small annoyances.",
      "earlyImpact": "Modest in town, larger if your start involves forest travel or a rural base.",
      "midImpact": "Grows in value as you forage, hunt and travel cross-country. Less scratching through brush means less infection-risk exposure under non-bite settings.",
      "lateImpact": "Significant for wilderness-leaning Build 42 playstyles built around hunting and foraging.",
      "hidden": "The cold-resistance component makes it a stealth winter trait — it takes some of the edge off the cold moodle before you even own warm clothing.",
      "worthIt": "Yes. At two points it is one of the best value positive traits in the game for any nature-adjacent build.",
      "occupationPairings": [
        "lumberjack",
        "veteran"
      ],
      "communityVerdict": "Considered excellent value, particularly with Build 42 pushing players toward wilderness systems."
    },
    {
      "id": "wakeful",
      "name": "Wakeful",
      "polarity": "positive",
      "cost": "-2",
      "difficulty": "Easy",
      "tone": "Wakeful buys you more usable hours in every single day of the run.",
      "whyPlayersTake": "Your character needs less sleep. Less time unconscious means more time looting, building and travelling — and fewer vulnerable sleep windows.",
      "earlyImpact": "Useful immediately. Sleep is dead time and a danger window; cutting it down is pure tempo.",
      "midImpact": "Consistent value. More waking hours means faster base-building and skill grinding across the whole run.",
      "lateImpact": "Steady. The benefit is the same on Day 200 as on Day 2 — a quietly efficient trait.",
      "hidden": "Sleeping is when a base breach becomes lethal. Less required sleep is a small but real safety improvement, not just a productivity one.",
      "worthIt": "Yes. Two points for permanently more daytime is an easy purchase.",
      "occupationPairings": [
        "carpenter",
        "engineer",
        "mechanic"
      ],
      "communityVerdict": "Widely liked as cheap, reliable value with effectively no downside."
    },
    {
      "id": "cats-eyes",
      "name": "Cat's Eyes",
      "polarity": "positive",
      "cost": "-2",
      "difficulty": "Easy",
      "tone": "Cat's Eyes turns the most dangerous part of the day — night — into something survivable.",
      "whyPlayersTake": "It improves night vision. After the power fails, nights are near-total darkness, and being able to see in them is a genuine capability upgrade.",
      "earlyImpact": "Limited while the power is still on and streetlights work.",
      "midImpact": "Large once the grid fails. Night travel and night defence become realistic options instead of blind gambles.",
      "lateImpact": "Permanently useful. Every night of a long run is a little safer and a little more usable.",
      "hidden": "It effectively extends your productive day into the night, indirectly giving you more time much like Wakeful does — the two stack into a serious tempo build.",
      "worthIt": "Yes. Two points for meaningfully safer nights is excellent value.",
      "occupationPairings": [
        "burglar",
        "police-officer"
      ],
      "communityVerdict": "Regarded as strong cheap value, especially for players who refuse to waste the night hours."
    },
    {
      "id": "dextrous",
      "name": "Dextrous",
      "polarity": "positive",
      "cost": "-2",
      "difficulty": "Easy",
      "tone": "Dextrous is a quality-of-life trait that pays you back every time you open an inventory.",
      "whyPlayersTake": "It speeds up transferring items between inventories. Across a full run you move thousands of items, and faster transfers mean less standing-still time.",
      "earlyImpact": "Minor but constant. Looting is faster, which means less time exposed in dangerous buildings.",
      "midImpact": "Consistent. Base organisation, vehicle loading and big loot hauls all happen quicker.",
      "lateImpact": "Stable. It never gets stronger, but it never stops paying out either.",
      "hidden": "The real benefit is reduced time-standing-still in unsafe places. Faster looting is faster leaving, and leaving is survival.",
      "worthIt": "Yes. A cheap, painless efficiency pick with no real downside.",
      "occupationPairings": [
        "burglar",
        "unemployed"
      ],
      "communityVerdict": "Seen as low-drama, reliably good value — rarely a regret pick."
    },
    {
      "id": "slow-healer",
      "name": "Slow Healer",
      "polarity": "negative",
      "cost": "+6",
      "difficulty": "Moderate",
      "tone": "Slow Healer is a gamble that pays well if you simply refuse to get hurt.",
      "whyPlayersTake": "It grants 6 points for slower recovery from injuries. If your playstyle avoids damage in the first place, you rarely feel the cost.",
      "earlyImpact": "Risky. Beginners take a lot of incidental damage, and slow healing turns a minor injury into a long-term liability.",
      "midImpact": "Manageable for cautious players who fight carefully and rely on First Aid and rest.",
      "lateImpact": "Near-free for disciplined veterans who go weeks without a serious wound; punishing for anyone who fights sloppily.",
      "hidden": "It interacts badly with deep wounds and fractures — a single bad fight can sideline you for a very long time. The trait rewards consistency and punishes one mistake hard.",
      "worthIt": "Situational. Good points for experienced careful players; a trap for beginners.",
      "occupationPairings": [
        "burglar",
        "engineer"
      ],
      "communityVerdict": "Polarising — veterans treat it as cheap points, while the common warning is that it can snowball a single injury into a crisis."
    },
    {
      "id": "prone-to-illness",
      "name": "Prone To Illness",
      "polarity": "negative",
      "cost": "+4",
      "difficulty": "Moderate",
      "tone": "Prone To Illness is mostly a cold-weather and corpse-management problem disguised as a scary name.",
      "whyPlayersTake": "It grants 4 points for an increased chance of generic (non-zombie) sickness. With good clothing and base hygiene, that chance has few openings to trigger.",
      "earlyImpact": "Low in mild weather, higher if you are cold, wet, or living surrounded by corpses.",
      "midImpact": "Manageable. Warm clothes, a dry base and clearing bodies away from your living space keep it suppressed.",
      "lateImpact": "Mostly neutral on a well-run base; spikes in winter if you neglect insulation.",
      "hidden": "Players confuse it with infection vulnerability — it is not. It affects ordinary illness, which is preventable through habits you should have anyway.",
      "worthIt": "Yes for players with solid clothing and base discipline; risky otherwise.",
      "occupationPairings": [
        "carpenter",
        "unemployed"
      ],
      "communityVerdict": "Considered reasonable value once players understand it is about cold and hygiene, not the Knox virus."
    },
    {
      "id": "high-thirst",
      "name": "High Thirst",
      "polarity": "negative",
      "cost": "+6",
      "difficulty": "Moderate",
      "tone": "High Thirst is generous points for a problem that water solves — until water stops being free.",
      "whyPlayersTake": "It grants 6 points for needing to drink more often. Water is everywhere early, so the cost feels imaginary at first.",
      "earlyImpact": "Almost zero. Taps run, bottles are everywhere, and drinking is trivial.",
      "midImpact": "Rises after the water shutoff. You now manage a faster-draining thirst bar against rain collectors and stored water.",
      "lateImpact": "Fully manageable with rain collectors and a riverside base — the infrastructure makes the trait a non-issue.",
      "hidden": "The trait is really a test of whether you prepared for the water shutoff. Prepared survivors barely notice it; unprepared ones get a harsh reminder.",
      "worthIt": "Yes if you commit to a proper water setup; otherwise it can bite mid-game.",
      "occupationPairings": [
        "carpenter",
        "engineer"
      ],
      "communityVerdict": "Seen as good value for players who build rain collectors early, and a nuisance for those who do not."
    },
    {
      "id": "hearty-appetite",
      "name": "Hearty Appetite",
      "polarity": "negative",
      "cost": "+4",
      "difficulty": "Moderate",
      "tone": "Hearty Appetite is fine while the cans last and a real cost once they do not.",
      "whyPlayersTake": "It grants 4 points for needing more food. With looted food piled up, the early downside is barely visible.",
      "earlyImpact": "Low. Houses are full of food and your hunger system is not yet under pressure.",
      "midImpact": "Noticeable. As looted food depletes, eating more means farming, fishing and hunting harder to keep pace.",
      "lateImpact": "Real, but solvable with a strong renewable food base. Winter is when the trait stings most.",
      "hidden": "It quietly raises the bar for how productive your farm and food systems must be — a self-sufficiency tax, not a survival sentence.",
      "worthIt": "Situational. Fine for players who build serious food production; risky for those who do not.",
      "occupationPairings": [
        "lumberjack",
        "unemployed"
      ],
      "communityVerdict": "Considered acceptable points for self-sufficient players, with the standard warning that it punishes weak food planning."
    }
  ]
});})();
