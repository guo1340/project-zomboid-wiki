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
      "cost": "+2",
      "difficulty": "Moderate",
      "worthIt": "Keep a backup meal",
      "tone": "Weak Stomach gives 2 points in Build 42.23 and raises the chance of food illness. Skip it on a run where you expect to eat whatever you find. Take it if you can afford to leave a meal behind.",
      "sidebarTip": "Check the can opener before you count a sealed tin as your backup meal.",
      "summaryRows": [
        [
          "Excludes",
          "Iron Gut"
        ],
        [
          "Watch",
          "Food condition and water quality"
        ]
      ],
      "sections": [
        {
          "h": "Pack a meal you can still use after a delay",
          "paragraphs": [
            "The power is out and you find three things in the kitchen. Leave the rotten meal. Hover over the raw meat to check for an illness warning. If it is still good and you have a heat source, cook it until it reads Cooked. Burnt food can make your survivor sick too.",
            "A sealed can keeps until you open it. Many cans need an opener, so pack one or bring something ready to eat, such as beef jerky. Save that backup for the trip when your first choice spoils."
          ]
        },
        {
          "h": "What if Queasy appears after eating?",
          "paragraphs": [
            "Queasy is the first stage of the Sick icon. Check what you drank as well as what you ate. Tainted water can cause sickness even if every meal was fine.",
            "Time near rotting corpses and a zombie infection can trigger the same icon. If you were hurt recently, review the wound separately before blaming dinner."
          ]
        },
        {
          "h": "What happens if you switch to Iron Gut?",
          "paragraphs": [
            "Older builds may show a 3-point refund. The 42.16.0 test update reduced the bonus. On stable 42.23, Weak Stomach gives 2 points and blocks Iron Gut.",
            "Suppose you finish at zero with Weak Stomach. Removing it puts you 2 points short. Buying Iron Gut for its lower chance of food illness costs 2 more, leaving a 4-point deficit. If you can only free up 2 points, leave both traits off."
          ]
        }
      ],
      "related": [
        {
          "label": "Check the wound and the Sick icon",
          "href": "/guides/how-infection-works/"
        },
        {
          "label": "Plan meals after a power cut",
          "href": "/guides/first-week/"
        },
        {
          "label": "Keep drinking water on hand",
          "href": "/traits/high-thirst/"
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
          "note": "Refund, Iron Gut price, food illness effects and the conflict between the two traits.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "The Indie Stone · 42.16.0 Unstable",
          "note": "The balance changes reduced the Weak Stomach bonus.",
          "url": "https://theindiestone.com/forums/topic/93251-42160-unstable-released/"
        },
        {
          "label": "Yosharian · Older character plans",
          "note": "The Build 41 examples use the old 3-point refund.",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2691971477"
        },
        {
          "label": "PZwiki · Food",
          "note": "Spoilage, canned food and the risk of leaving food in the oven too long.",
          "url": "https://pzwiki.net/wiki/Food"
        },
        {
          "label": "PinDrop · Causes of sickness",
          "note": "Raw and spoiled food, tainted water, corpse exposure and infection.",
          "url": "https://pindrop.gg/project-zomboid/injuries"
        },
        {
          "label": "PinDrop · Status icons",
          "note": "Queasy is the first level of Sick and can have several causes.",
          "url": "https://pindrop.gg/project-zomboid/moodles"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release on 14 December 2026.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Weak Stomach in Project Zomboid 42.23 | Food illness",
        "description": "Weak Stomach gives 2 points and rules out Iron Gut. Learn which foods to pass up, what to pack instead and why Queasy alone can’t tell you the cause."
      }
    },
    {
      "id": "lucky",
      "name": "Lucky",
      "polarity": "removed",
      "cost": "—",
      "difficulty": "—",
      "worthIt": "Removed in Build 42",
      "tone": "You can’t pick Lucky in unmodded Project Zomboid 42.23. Unlucky is gone too. If an old character plan uses either one, leave it off the sheet and check the other prices before spending anything.",
      "sidebarTip": "If your old plan used both Lucky and High Thirst, check the refund before spending those four points again.",
      "summaryRows": [
        [
          "Build 42.23",
          "Unavailable"
        ],
        [
          "Build 41",
          "Cost 4 in single-player"
        ]
      ],
      "sections": [
        {
          "h": "Why older guides show Lucky",
          "paragraphs": [
            "In Build 41 single-player, Lucky cost 4 points and could improve your chances of finding loot. The 41.66 patch notes already excluded Lucky and Unlucky from multiplayer. Switching to single-player today won’t bring them back."
          ]
        },
        {
          "h": "Why your balance may stay the same",
          "paragraphs": [
            "Take just two lines from an old Build 41 plan. High Thirst gave 6 points and Lucky spent 4, leaving a net gain of 2. In 42.23, High Thirst gives 2 by itself. You lose the old bonus from Lucky and have exactly the same two points to spend.",
            "If you used Unlucky to fund the build instead, remove its refund as well. Start with the occupation shown on your current character screen and add each available trait again."
          ]
        },
        {
          "h": "What to buy if you still have four points",
          "paragraphs": [
            "With Custom Occupation, consider what you want on the next trip. Organized costs 4 and makes room in containers. Herbalist costs 4 and starts you with +1 Foraging and the ability to find medicinal herbs. Neither choice restores Lucky’s old loot effect.",
            "If you also want Trapping, Hiker gives +1 Foraging and +1 Trapping for 5 points. A four-point budget leaves you one short."
          ]
        }
      ],
      "related": [
        {
          "label": "Recheck the High Thirst refund",
          "href": "/traits/high-thirst/"
        },
        {
          "label": "Compare container space and carrying capacity",
          "href": "/traits/strong/"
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
          "label": "PinDrop · Build 42.23 changes",
          "note": "Lucky and Unlucky are absent from the character scripts. High Thirst now gives 2 points.",
          "url": "https://pindrop.gg/project-zomboid/guides/best-traits"
        },
        {
          "label": "PinDrop · Character creation",
          "note": "Current prices and starting benefits for Organized, Herbalist and Hiker.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PZwiki · Lucky",
          "note": "Historical cost and loot effect. The page marks Lucky as removed.",
          "url": "https://pzwiki.net/wiki/Lucky"
        },
        {
          "label": "The Indie Stone · Build 41.66",
          "note": "Multiplayer change for Lucky and Unlucky.",
          "url": "https://theindiestone.com/forums/topic/49523-4166-released/"
        },
        {
          "label": "Yosharian · Build 41 examples",
          "note": "The B41 section shows High Thirst at +6 and Unlucky at +4.",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2691971477"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release on 14 December 2026.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Where did Lucky go in Project Zomboid Build 42?",
        "description": "Lucky is missing from the unmodded 42.23 trait list. Rebuild a Build 41 character and compare four-point options for carrying loot or foraging."
      }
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
      "worthIt": "For several trainable skills",
      "tone": "Fast Learner gives 30% more XP to skills other than Strength and Fitness. The bonus applies as you earn eligible XP, even on your first day. It costs 6 character points.",
      "sidebarTip": "Count only the XP you expect to earn in eligible skills. Multiply that subtotal by 0.3 to estimate the extra XP.",
      "summaryRows": [
        [
          "Eligible XP",
          "1.3 times normal"
        ],
        [
          "Excluded",
          "Fitness and Strength"
        ]
      ],
      "sections": [
        {
          "h": "Which practice benefits most?",
          "paragraphs": [
            "Suppose a day of practice would give 60 Carpentry XP and 40 Cooking XP without the trait. Keeping everything else fixed, you would get 78 and 52 respectively. That totals 130 XP across the two skills, a gain of 30. Each skill still has its own progress bar."
          ]
        },
        {
          "h": "Now swap Cooking for Fitness",
          "paragraphs": [
            "Start with the same 60 Carpentry XP and replace the cooking session with exercise worth 40 Fitness XP. Carpentry still gives 78, but Fitness stays at 40. This time you gain just 18 extra XP. If you spend the entire session on Strength and Fitness, the bonus is zero."
          ]
        },
        {
          "h": "Is a specialist better off?",
          "paragraphs": [
            "Check your starting level in the skill you care about before choosing a trait. Starting levels also affect training speed. When comparing two characters, use the same occupation, books and sandbox settings to isolate the effect of Fast Learner."
          ]
        }
      ],
      "related": [
        {
          "label": "Plan a Carpentry session",
          "href": "/skills/carpentry/"
        },
        {
          "label": "Compare Fitness training",
          "href": "/skills/fitness/"
        },
        {
          "label": "Check Strength gains",
          "href": "/skills/strength/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 traits",
          "note": "Six-point cost and character creation rules.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PinDrop · Skill XP",
          "note": "Fast Learner multiplier, exclusions, starting levels, books and sandbox factors.",
          "url": "https://pindrop.gg/project-zomboid/skills"
        },
        {
          "label": "PZwiki · Fast Learner",
          "note": "Earlier build reference corroborating the multiplier and the two exceptions.",
          "url": "https://pzwiki.net/wiki/Fast_Learner"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Release branch and version.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Fast Learner XP math and exceptions | Project Zomboid 42.23",
        "description": "Fast Learner costs 6 points and gives 30% more XP outside Strength and Fitness. Compare two training plans with the same total XP in Project Zomboid."
      }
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
      "cost": "-3",
      "difficulty": "Easy",
      "worthIt": "For regular night trips",
      "tone": "Cat’s Eyes costs 3 points and improves vision at night. Choose it for the walk home if you routinely finish looting after dark. If you always turn back before dusk, try spending those points on a daytime skill instead.",
      "sidebarTip": "Choose a landmark you can recognise on the way back. The front of a building may be hidden from the opposite direction.",
      "summaryRows": [
        [
          "Benefit",
          "Night vision"
        ],
        [
          "Custom Occupation",
          "5 points left"
        ]
      ],
      "sections": [
        {
          "h": "Why an older build plan can come up short",
          "paragraphs": [
            "Custom Occupation starts with 8 points. Taking Cat’s Eyes leaves 5. Fast Learner costs 6, so choosing both would put you one point below zero. You need to earn at least one point back or drop a choice before you can finish."
          ]
        },
        {
          "h": "A flashlight changes what you can carry",
          "paragraphs": [
            "A flashlight uses a battery and occupies a hand. Before you leave, switch it on and check what happens to your usual weapon. If equipping the light forces a change of grip, try a different loadout while you are still inside."
          ]
        },
        {
          "h": "Try the return route before a supply run",
          "paragraphs": [
            "Pick a familiar stretch between your door and the first turn. At night, see whether you can pick out the turn without the beam. Then check it again with the light on. If you lose track of the road, keep the flashlight ready or move the trip earlier."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare Fast Learner",
          "href": "/traits/fast-learner/"
        },
        {
          "label": "Start with Custom Occupation",
          "href": "/occupations/unemployed/"
        },
        {
          "label": "Plan the first day",
          "href": "/guides/first-day-survival/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 traits",
          "note": "Night vision, both trait costs, Custom Occupation and the zero-point minimum.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PZwiki · Flashlight",
          "note": "Battery, hand slot and weapon grip when equipping a light.",
          "url": "https://pzwiki.net/wiki/Flashlight"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Release branch and version.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Cat's Eyes in Project Zomboid 42.23 | Night vision and cost",
        "description": "Cat's Eyes costs 3 points in Build 42.23. Compare it with carrying a flashlight and check what you can still afford after choosing Fast Learner."
      }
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
      "cost": "+3",
      "difficulty": "Moderate",
      "worthIt": "Only for a specific purchase",
      "tone": "Slow Healer gives you 3 points in Build 42.23. The game warns of slower recovery from injuries and illness. Skip it if you already have enough points for your build.",
      "sidebarTip": "Remove Slow Healer and check which purchase would actually put you below zero.",
      "summaryRows": [
        [
          "Conflicts with",
          "Fast Healer"
        ],
        [
          "Check first",
          "Points to Spend"
        ]
      ],
      "sections": [
        {
          "h": "Can three points pay for Strong?",
          "paragraphs": [
            "Start with Custom Occupation and no extra points. Strong costs 10 and adds four Strength levels. Your eight points leave you two short. Taking Slow Healer brings you to 11, enough to buy Strong and keep one point.",
            "Try adding Fast Reader for two more points. The balance drops to −1. If Strong is your priority, leave Fast Reader out. The character creator requires a balance of at least zero."
          ]
        },
        {
          "h": "A build where I would skip it",
          "paragraphs": [
            "If you want Fit and Fast Reader, you already have exactly enough. Fit gives two Fitness levels for six points and Fast Reader costs two. Spending all eight avoids taking a recovery penalty for points you have no plan to use."
          ]
        },
        {
          "h": "Why is Fast Healer unavailable?",
          "paragraphs": [
            "The two healing traits exclude each other. Remove Slow Healer before trying Fast Healer, then check your points again. Losing the three-point refund changes the budget even before you pay for a replacement.",
            "I would avoid Slow Healer if an injury would already force you to abandon a trip. The character description gives no fixed recovery time, so leave room to turn back early."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare Strong and Stout",
          "href": "/traits/strong/"
        },
        {
          "label": "Plan your eight starting points",
          "href": "/occupations/unemployed/"
        },
        {
          "label": "Report a correction",
          "href": "/contact/"
        }
      ],
      "sources": [
        {
          "label": "PinDrop · Character planner",
          "url": "https://pindrop.gg/project-zomboid/traits",
          "note": "Build 42.23 starting points, trait prices, conflicts and descriptions."
        },
        {
          "label": "Just Game Guides · Traits",
          "url": "https://justgameguides.com/game/project-zomboid/traits",
          "note": "Earlier pricing and trait descriptions for comparison."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Stable release and version context."
        }
      ],
      "seo": {
        "title": "Slow Healer in Project Zomboid 42.23 | Is +3 worth it?",
        "description": "Compare a Strong build that needs the three points from Slow Healer with a Fit build that can skip it. Check the Fast Healer conflict."
      },
      "lastUpdated": "2026-12-18",
      "buildStatus": "Stable 42.23 · unmodded PC single-player"
    },
    {
      "id": "prone-to-illness",
      "name": "Prone to Illness",
      "polarity": "negative",
      "cost": "+4",
      "difficulty": "Moderate",
      "worthIt": "Weigh the cold risk",
      "tone": "Prone to Illness refunds 4 character points. You are more susceptible to illness and zombification progresses faster if you contract the Knox Infection. Consider both costs before using it to balance a build.",
      "sidebarTip": "Check whether you are looking at Has a Cold or Sick. The two warnings answer different questions.",
      "summaryRows": [
        [
          "Refund",
          "4 points"
        ],
        [
          "Watch for",
          "Cold symptoms"
        ],
        [
          "Knox Infection",
          "Faster progression"
        ]
      ],
      "sections": [
        {
          "h": "Would you spend the refund?",
          "paragraphs": [
            "Police Officer starts at minus 4. With no other traits selected, taking Prone to Illness brings the balance to zero, enough to finish. If you already have a complete build, name what you would buy with those four points before accepting the drawback."
          ]
        },
        {
          "h": "How a cold can spoil a quiet trip",
          "paragraphs": [
            "Wet or cold conditions can lead to a cold. Sneezing and coughing can draw nearby zombies. If a supply trip depends on slipping past a group, check for the Has a Cold icon first. Pick a route with room to withdraw or wait until the symptoms pass."
          ]
        },
        {
          "h": "What faster zombification means",
          "paragraphs": [
            "A shorter infection clock matters after infection. It does not tell you the chance that a particular wound transmitted the virus. The Sick icon alone cannot settle that question either, since food sickness and exposure to corpses can also cause it. Check the wound history and your sandbox rules before drawing conclusions."
          ]
        }
      ],
      "related": [
        {
          "label": "Review the Knox Infection",
          "href": "/guides/how-infection-works/"
        },
        {
          "label": "Check Police Officer starting points",
          "href": "/occupations/police-officer/"
        },
        {
          "label": "Prepare for winter",
          "href": "/guides/surviving-winter/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 traits",
          "note": "Four-point refund, disease exposure, faster zombification and Police Officer balance.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PinDrop · Mood recap",
          "note": "Has a Cold, overlapping causes of Sick and a shorter infection timer.",
          "url": "https://pindrop.gg/project-zomboid/moodles"
        },
        {
          "label": "PZwiki · Has a cold",
          "note": "Wet and cold exposure and the noise from sneezing or coughing in Build 42.",
          "url": "https://pzwiki.net/wiki/Has_a_Cold"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Release branch and version.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "Prone to Illness and the infection clock | Project Zomboid 42.23",
        "description": "Prone to Illness gives 4 points in Project Zomboid. Weigh cold symptoms and faster zombification against the build those points let you finish."
      }
    },
    {
      "id": "high-thirst",
      "name": "High Thirst",
      "polarity": "negative",
      "cost": "+2",
      "difficulty": "Moderate",
      "worthIt": "Plan the return trip",
      "tone": "High Thirst gives 2 points in Build 42.23. Your survivor needs more water and can’t take Low Thirst. Choose it if you can carry enough clean water to get home even when a planned refill falls through.",
      "sidebarTip": "Keep plain water in your main inventory. Check the contents of a refilled bottle before relying on Autodrink.",
      "summaryRows": [
        [
          "Excludes",
          "Low Thirst"
        ],
        [
          "Autodrink",
          "Plain water in main inventory"
        ]
      ],
      "sections": [
        {
          "h": "Why am I thirsty with a full bottle?",
          "paragraphs": [
            "Check that Autodrink is on. Move a full water bottle out of your backpack into your main inventory. Look at the contents, too. The 42.19.0 test update restricted Autodrink to 100% water. Try a separate bottle of plain drinking water if you have been mixing liquids.",
            "Watch for the Slightly Thirsty warning and check whether the water level changes. If the warning persists, stop somewhere safe to drink and inspect the bottle before going farther."
          ]
        },
        {
          "h": "Set a turnaround point",
          "paragraphs": [
            "Suppose you leave with 2 litres and want 0.5 litres in reserve. That leaves 1.5 litres for the route. Allow equal amounts each way and your outward limit is 0.75 litres. Turn back with 1.25 litres left.",
            "If you reach the first house with only 1 litre, you have already used 0.25 litres more than your outward limit. Find a safe refill or shorten the route. These are example readings. Use what your own survivor drinks to plan the next trip."
          ]
        },
        {
          "h": "Where to refill after shutoff",
          "paragraphs": [
            "The Water Shutoff setting affects when the supply ends. A sink can still hold some water after that, but it runs out. Mark the empty ones on your route.",
            "Treat collected rain and river water as tainted. Boil it in a pot over a campfire before filling your drinking bottle. Keep untreated water separate from your return reserve."
          ]
        },
        {
          "h": "Why the old point totals disagree",
          "paragraphs": [
            "Build 41 examples can show 6 points for High Thirst. Early Build 42 plans may show 1. The 42.17.0 test patch raised it from 1 to 2. If you budgeted around the old 6, your 42.23 character needs another 4 points from somewhere else."
          ]
        }
      ],
      "related": [
        {
          "label": "Prepare for a water shutoff",
          "href": "/guides/first-week/"
        },
        {
          "label": "Separate drinking water from garden water",
          "href": "/guides/long-term-survival/"
        },
        {
          "label": "Check other causes of sickness",
          "href": "/traits/weak-stomach/"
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
          "note": "High Thirst refund, increased water needs and the Low Thirst conflict.",
          "url": "https://pindrop.gg/project-zomboid/traits"
        },
        {
          "label": "PinDrop · Thirst warnings",
          "note": "Slightly Thirsty is the first warning.",
          "url": "https://pindrop.gg/project-zomboid/moodles"
        },
        {
          "label": "The Indie Stone · 42.19.0 Unstable",
          "note": "Autodrink change for mixed fluids.",
          "url": "https://theindiestone.com/forums/topic/95733-build-42190-unstable-released/"
        },
        {
          "label": "PZwiki · Survival Guide",
          "note": "Bottle placement, water sources and boiling in a pot.",
          "url": "https://pzwiki.net/wiki/Survival_Guide"
        },
        {
          "label": "PZwiki · Custom Sandbox",
          "note": "Water Shutoff settings and remaining water in sinks.",
          "url": "https://pzwiki.net/wiki/Custom_Sandbox"
        },
        {
          "label": "The Indie Stone · 42.17.0 Unstable",
          "note": "The refund changed from 1 point to 2.",
          "url": "https://theindiestone.com/forums/topic/94253-build-42170-unstable-released/"
        },
        {
          "label": "Yosharian · Old build examples",
          "note": "The B41 section shows +6 and the early B42 examples show +1.",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2691971477"
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release on 14 December 2026.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        }
      ],
      "seo": {
        "title": "High Thirst in Project Zomboid 42.23 | Water and points",
        "description": "High Thirst gives 2 points. Check why your survivor is still thirsty with a full bottle, plan a return reserve and find water after shutoff."
      }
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
