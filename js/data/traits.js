/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "traitDirectory": {
    "lastUpdated": "2026-12-26",
    "buildStatus": "PC Build 42.23 · Unmodded character creation · Selected traits only",
    "sidebarTip": "Keep the same occupation while comparing traits. Enter the balance before you select the next one.",
    "sources": [
      {
        "url": "https://pindrop.gg/project-zomboid/traits",
        "label": "PinDrop · Build 42.23",
        "note": "Game data for costs, occupation bonuses, refunds and the minimum balance."
      },
      {
        "url": "https://pindrop.gg/project-zomboid/guides/best-traits",
        "label": "PinDrop · Trait exclusions",
        "note": "Smoker and Athletic conflict. Lucky is absent from the Build 42 files."
      },
      {
        "url": "https://pzwiki.net/wiki/Outdoorsman",
        "label": "PZwiki · Outdoorsy",
        "note": "Previous name and Build 42 rename."
      },
      {
        "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
        "label": "The Indie Stone · Build 42.23",
        "note": "PC release and version."
      }
    ]
  },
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
      "worthIt": "For earlier warning from behind",
      "tone": "Keen Hearing costs 6 points and expands the radius in which you notice nearby threats. A zombie coming up behind your survivor can appear on screen sooner.",
      "summaryRows": [
        [
          "Affects",
          "Perception"
        ],
        [
          "Version",
          "42.23"
        ]
      ],
      "sidebarTip": "At a wall cupboard, turn around before searching. Pick a second exit while the doorway is still clear.",
      "sections": [
        {
          "h": "Where the extra warning matters",
          "paragraphs": [
            "Picture a kitchen with a cupboard against the far wall and a doorway behind you. Before opening the cupboard, look through the doorway and choose where to move if someone approaches. If a zombie appears behind you during the search, leave the cupboard and turn to check the exit."
          ]
        },
        {
          "h": "What did you miss on the last run?",
          "paragraphs": [
            "Think back to the first moment you spotted trouble. If a zombie was already at your back, extra perception could have helped. If you were facing a dark yard and struggled to make out the route, consider Cat’s Eyes for better night vision instead."
          ]
        },
        {
          "h": "Can you afford both?",
          "paragraphs": [
            "Custom Occupation starts with 8 points. Keen Hearing leaves 2. Cat’s Eyes costs 3, so the pair puts you 1 point short. If you want both, find a compatible drawback you can live with. Deaf and Hard of Hearing each rule out Keen Hearing."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare night vision",
          "href": "/traits/cats-eyes/"
        },
        {
          "label": "Budget for a second trait",
          "href": "/traits/"
        },
        {
          "label": "Compare panic responses",
          "href": "/traits/brave/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "Build 42.23 character planner",
          "note": "Perception radius, starting budget, trait prices and night vision."
        },
        {
          "url": "https://pzwiki.net/wiki/Keen_Hearing",
          "label": "Keen Hearing",
          "note": "Visibility of approaching zombies behind you and incompatible hearing traits."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Keen Hearing in Project Zomboid 42.23 | Rear awareness",
        "description": "Decide whether Keen Hearing is worth 6 points in Project Zomboid. Compare rear awareness with night vision and check which hearing traits conflict."
      }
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
      "worthIt": "For panic during zombie encounters",
      "tone": "Brave costs 4 points and reduces the panic your survivor gains from seeing zombies. You can still become panicked, so check the moodle before committing to another encounter.",
      "summaryRows": [
        [
          "Affects",
          "Panic gain"
        ],
        [
          "Version",
          "42.23"
        ]
      ],
      "sidebarTip": "Separate the peak panic stage from the time it takes to recover. They tell you different things about a build.",
      "sections": [
        {
          "h": "Watch the first sighting",
          "paragraphs": [
            "On a familiar street, note the panic icon when you spot a group. If you keep turning away and looking back, spotting the same zombies again can add panic. Record what happens on the first look separately from what happens after several turns."
          ]
        },
        {
          "h": "Compare survivors of similar age",
          "paragraphs": [
            "How fast the icon fades once you get clear is a different question. Panic recovery improves with days survived. Comparing a new character with an established survivor can make the veteran look calmer even when neither has Brave. For a cleaner comparison, use two fresh starts and look at the highest panic stage reached in similar encounters."
          ]
        },
        {
          "h": "Why did my armour stop bothering me?",
          "paragraphs": [
            "Build 42.23 links discomfort to panic. At Alarmed or higher, new discomfort moodles are suppressed and existing ones gradually clear while panic stays that high. If the discomfort icon vanishes during a fight, wait until your survivor is calm before deciding whether the outfit works."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare rear awareness",
          "href": "/traits/keen-hearing/"
        },
        {
          "label": "Choose a starting occupation",
          "href": "/occupations/"
        },
        {
          "label": "Compare trait costs",
          "href": "/traits/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "Build 42.23 character planner",
          "note": "Brave costs 4 points and makes panic less likely."
        },
        {
          "url": "https://pzwiki.net/wiki/Panic",
          "label": "Panic",
          "note": "Zombie sightings, repeated sightings, Brave and the effect of survival time on recovery."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "How the Alarmed panic stage and higher stages affect discomfort."
        }
      ],
      "seo": {
        "title": "Brave in Project Zomboid 42.23 | Panic and discomfort",
        "description": "See when Brave helps with zombie encounters, how to tell panic gain from recovery and why armour discomfort can disappear in Project Zomboid Build 42.23."
      }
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
      "name": "Outdoorsy",
      "polarity": "positive",
      "cost": "-2",
      "difficulty": "Easy",
      "worthIt": "For repeated woodland trips",
      "tone": "Outdoorsy costs 2 points in Build 42. Older guides call it Outdoorsman. It reduces the risk of catching a cold and the chance of scratches when you move through trees.",
      "summaryRows": [
        [
          "Affects",
          "Weather and trees"
        ],
        [
          "Version",
          "42.23"
        ]
      ],
      "sidebarTip": "Mark the stretch you cross most often. A shortcut through trees on every supply run matters more than a single walk into town.",
      "sections": [
        {
          "h": "Trace a regular trip",
          "paragraphs": [
            "Sketch the route from your shelter to a place you expect to visit often. Mark the stretches where you have to push through trees. If a short detour along a road avoids the only patch of trees, try the detour first. A wooded route you repeat for supplies gives the trait more chances to help."
          ]
        },
        {
          "h": "If you stop to forage",
          "paragraphs": [
            "Outdoorsy also improves your foraging search radius and reduces the effect of bad weather on the search. On a wooded supply run, choose a landmark where you will stop looking and head home. Stick to that limit even if you have found very little."
          ]
        },
        {
          "h": "Catching a cold and feeling cold",
          "paragraphs": [
            "Read the icon before changing your plans. Has a Cold tracks illness. Hypothermia tracks falling body temperature. If Chilly appears on the way out, shorten the trip and get warm. A lower chance of catching a cold still leaves you with a temperature problem to solve."
          ]
        }
      ],
      "related": [
        {
          "label": "Plan a foraging trip",
          "href": "/skills/foraging/"
        },
        {
          "label": "Distinguish illness risks",
          "href": "/traits/prone-to-illness/"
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
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "Build 42.23 character planner",
          "note": "Outdoorsy name, cost and weather description."
        },
        {
          "url": "https://pzwiki.net/wiki/Outdoorsy",
          "label": "Outdoorsy",
          "note": "Earlier Outdoorsman name and reduced risks from colds and tree scratches."
        },
        {
          "url": "https://pzwiki.net/wiki/Foraging",
          "label": "Foraging",
          "note": "Outdoorsy search radius and weather modifiers."
        },
        {
          "url": "https://pindrop.gg/project-zomboid/moodles",
          "label": "Moodle guide",
          "note": "Has a Cold, Hypothermia and the Chilly stage."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Outdoorsy in Project Zomboid 42.23 | Formerly Outdoorsman",
        "description": "Find Outdoorsman under its Build 42 name, Outdoorsy. Weigh the 2-point cost against your route, foraging plans and exposure to cold weather."
      }
    },
    {
      "id": "wakeful",
      "name": "Wakeful",
      "polarity": "positive",
      "cost": "-3",
      "difficulty": "Easy",
      "worthIt": "For trips cut short by drowsiness",
      "tone": "Wakeful costs 3 points in Build 42.23 and reduces your need for sleep. Consider it if drowsiness keeps cutting short the trip home. If you are simply out of breath after a sprint, check endurance first.",
      "summaryRows": [
        [
          "Affects",
          "Sleep needs"
        ],
        [
          "Version",
          "42.23"
        ]
      ],
      "sidebarTip": "Write down the first warning you see on the way home. Running out of breath and getting sleepy are different problems.",
      "sections": [
        {
          "h": "Which warning stopped the trip?",
          "paragraphs": [
            "Look at the status icon the next time you turn back. Drowsy is the first stage of tiredness. Out of Breath belongs to endurance. If that second warning appears after running, try walking the same stretch and stopping to rest before you spend points on sleep."
          ]
        },
        {
          "h": "Pick a landmark on the return route",
          "paragraphs": [
            "Choose a regular stop such as the petrol station on the way home. Record when you wake up, which errands you finish and where you first see Drowsy. Compare another survivor with Wakeful on a similar schedule. If both get home before the warning, you may prefer another trait."
          ]
        },
        {
          "h": "Budget for the current price",
          "paragraphs": [
            "If your build has 2 points left, selecting Wakeful puts you one point below zero. With 3 available you finish at zero. Check the cost in your character screen before copying an older build."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare Fitness",
          "href": "/skills/fitness/"
        },
        {
          "label": "Check the food trade",
          "href": "/traits/hearty-appetite/"
        },
        {
          "label": "Plan your point balance",
          "href": "/traits/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "Build 42.23 trait planner",
          "note": "Wakeful costs three points, reduces sleep needs and follows the zero-or-higher point rule."
        },
        {
          "url": "https://projectzom.com/traits/wakeful.html",
          "label": "Wakeful in Build 42.21",
          "note": "Earlier Build 42 reference independently confirms the three-point cost and sleep effect."
        },
        {
          "url": "https://pindrop.gg/project-zomboid/moodles",
          "label": "Build 42 moodles",
          "note": "Drowsy belongs to tiredness and Out of Breath belongs to endurance."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Wakeful in Project Zomboid 42.23 | Sleep and fatigue",
        "description": "Choose Wakeful by checking which warning ends your trips. Compare Drowsy with Out of Breath and work out whether three points fit your Build 42.23 survivor."
      }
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
      "worthIt": "For frequent inventory transfers",
      "tone": "Dextrous costs 2 points and speeds up inventory transfers. It suits a survivor who spends a long time emptying cupboards, packing a vehicle and unloading it again at home.",
      "summaryRows": [
        [
          "Affects",
          "Item transfers"
        ],
        [
          "Version",
          "42.23"
        ]
      ],
      "sidebarTip": "Try unloading into a crate beside the door. If you still spend the trip waiting for items to move, consider Dextrous.",
      "sections": [
        {
          "h": "Trace one item from shelf to storage",
          "paragraphs": [
            "Follow a tin of food through your usual routine. Moving it from a shelf into a bag, then into a car boot and finally into a kitchen cupboard makes three transfers. Carrying the bag straight home and moving the tin into the cupboard takes two. Count how often you handle the same supplies before deciding how much faster transfers matter."
          ]
        },
        {
          "h": "Separate waiting from choosing",
          "paragraphs": [
            "Try the same small load between two nearby containers. Decide what to take before starting the transfer. Compare the time spent watching items move with the time spent reading labels or walking between rooms. If walking takes most of the trip, try moving the drop-off point closer to the door."
          ]
        },
        {
          "h": "Other reasons to take Dextrous",
          "paragraphs": [
            "Build 42.23 also lists quicker rope climbing, a lower chance of falling while climbing and faster weapon shouldering. A fall is still possible. Keep another way out in mind if a rope is part of your escape plan."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare carrying capacity",
          "href": "/traits/strong/"
        },
        {
          "label": "Price a Police Officer build",
          "href": "/occupations/police-officer/"
        },
        {
          "label": "Check the next trait",
          "href": "/traits/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "Build 42.23 trait planner",
          "note": "Current point cost, transfer speed, rope climbing, fall chance and weapon shouldering."
        },
        {
          "url": "https://pzwiki.net/wiki/Dextrous",
          "label": "Dextrous mechanics",
          "note": "The trait description also lists faster transfers, climbing and shouldering and reduced fall chance."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Dextrous in Project Zomboid 42.23 | Transfer time",
        "description": "Check where time goes during a supply run in Project Zomboid. Compare transfer time with walking and sorting, then weigh the rope and weapon effects of Dextrous."
      }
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
      "worthIt": "Only with a reliable meal plan",
      "tone": "Hearty Appetite gives you 4 points in Build 42.23 and makes you hungry more often. Choose it only after deciding what those points buy and where your next meal will come from on a bad trip.",
      "summaryRows": [
        [
          "Affects",
          "Hunger"
        ],
        [
          "Version",
          "42.23"
        ]
      ],
      "sidebarTip": "On a supply run, check the food you brought from home before counting anything you found along the way.",
      "sections": [
        {
          "h": "What do four points actually buy?",
          "paragraphs": [
            "Start with a balance of zero. Hearty Appetite gives you 4 points, enough for the 3-point Wakeful trait with one left over. If you also want Dextrous for 2 points, you will be one point short. Decide which purchase matters before you commit to the extra meals."
          ]
        },
        {
          "h": "Pack for an empty kitchen",
          "paragraphs": [
            "Pick a familiar trip and plan it as if the destination has no food. Separate your food for the outward journey from a reserve for the return. When you reach the destination, check how much of the reserve you have already used. If you had to open it before arriving, shorten the next trip or pack more."
          ]
        },
        {
          "h": "Use the first warning as a checkpoint",
          "paragraphs": [
            "Peckish is the first hunger warning. By the Hungry stage your survivor is growing weaker. If you see Peckish with a long walk ahead and little food left, make a decision about turning back while you still have options."
          ]
        }
      ],
      "related": [
        {
          "label": "Compare extra water needs",
          "href": "/traits/high-thirst/"
        },
        {
          "label": "Check the price of Wakeful",
          "href": "/traits/wakeful/"
        },
        {
          "label": "Try the Police Officer start",
          "href": "/occupations/police-officer/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "Build 42.23 trait planner",
          "note": "Hearty Appetite grants four points and increases eating frequency. Wakeful and Dextrous cost three and two points respectively."
        },
        {
          "url": "https://pzwiki.net/wiki/Hearty_Appetite",
          "label": "Hearty Appetite mechanics",
          "note": "Four-point drawback and increased hunger."
        },
        {
          "url": "https://pindrop.gg/project-zomboid/moodles",
          "label": "Build 42 moodles",
          "note": "Peckish and Hungry stages and the weakness warning."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Hearty Appetite in Project Zomboid 42.23 | Food and refunds",
        "description": "Decide whether Hearty Appetite fits your Project Zomboid build. Check what four points buy and test your food reserve on a route without reliable restocks."
      }
    }
  ]
});})();
