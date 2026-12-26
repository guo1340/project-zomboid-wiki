/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "skills": [
    {
      "id": "carpentry",
      "name": "Carpentry",
      "overview": "Carpentry 3 lets you build the crate rain collector. The round barrel needs level 5. Check which one you selected if the menu still shows a skill shortage.",
      "sections": [
        {
          "h": "Build before the next rain",
          "body": "<p>Put the collector outside under open sky. Take a suitable hammer. For each crate, set aside four planks and four nails. A barrel takes six planks and five nails. Either design also needs a lining of four garbage bags or one tarp.</p><p>Suppose you have ten planks, nine nails and eight garbage bags for two collection points. At Carpentry 3, two crates use eight planks, eight nails and all eight bags. Keep the two planks and one nail left over.</p><p>At level 5 the same supplies cover one crate and one barrel exactly. If you want two barrels, you need twelve planks and ten nails. Take two more planks and one more nail on the next trip. You already have enough bags.</p>"
        },
        {
          "h": "Why the skill bar stays still",
          "body": "<p>Check the sandbox setting <strong>Maximum Dismantling XP Level</strong> before taking another room apart. At the standard Build 42 setting of zero, dismantling furniture gives no Carpentry XP. A server can change that limit.</p><p>Try building something you need instead. At level 3, a wooden crate for your spare materials is one option. Compare the skill bar before and after the build before committing the rest of your planks.</p>"
        },
        {
          "h": "Which book belongs in the tool bag?",
          "body": "<p>If you have just reached level 2, read Carpentry II for progress toward levels 3 and 4. A Carpenter starts at level 4 and can go straight to Carpentry III for levels 5 and 6. Reading improves XP gains within the volume’s range. You still have to earn the level.</p>"
        }
      ],
      "sidebarTip": "Sort the lining into bundles of four bags. If you have only one bundle for two builds, look for a tarp for the second collector.",
      "related": [
        {
          "label": "Compare the Carpenter start",
          "href": "/occupations/carpenter/"
        },
        {
          "label": "Choose a timber gatherer",
          "href": "/occupations/lumberjack/"
        },
        {
          "label": "Plan the rest of your base",
          "href": "/guides/"
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "PC Build 42.23 skill data. Collector recipes and dismantling rules use standard Build 42 references. Check custom server settings.",
      "sources": [
        {
          "label": "PinDrop · Carpentry",
          "url": "https://pindrop.gg/project-zomboid/skills/carpentry",
          "note": "Build 42.23 starting level, book ranges and XP multipliers."
        },
        {
          "label": "ProjectZom · Build 42 Carpentry",
          "url": "https://projectzom.com/carpentry.html",
          "note": "Crate and barrel skill requirements, crate construction and the dismantling XP setting."
        },
        {
          "label": "ProjectZom · Base building",
          "url": "https://projectzom.com/base-building.html",
          "note": "Build 42.21 material quantities, lining options and open-sky placement."
        },
        {
          "label": "TheClick · Rain collector",
          "url": "https://www.theclick.gg/project-zomboid-rain-collector/",
          "note": "Build 42 cross-check of tools, wood, nails, linings and skills."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Carpentry | Rain collector materials and XP",
        "description": "Plan the planks, nails and lining for two rain collectors. Check your Carpentry level, choose a skill book and find out why dismantling gives no XP."
      }
    },
    {
      "id": "mechanics",
      "name": "Mechanics",
      "overview": "Removing and refitting one vehicle part can earn Mechanics XP twice. Repeating those same two actions immediately on the same car wastes time. The game tracks them separately for 24 in-game hours.",
      "sections": [
        {
          "h": "Keep a two-car practice log",
          "body": "<p>Take a screwdriver to a spare vehicle. Open Vehicle Mechanics and inspect the battery, radio or headlights. Pick a component for which you meet the requirements. Keep your getaway car out of this exercise.</p><p>Imagine you successfully remove a battery on Monday at 09:00 and reinstall it at 09:10. Both actions were fresh. At 09:05 on Tuesday the removal is past 24 hours, but the installation still has five minutes to go. Wait until after 09:10 to repeat the whole pair.</p><p>Instead of waiting beside the first car, try the same two operations on a second car with its own battery. Two cars give you four eligible actions if each succeeds and none was done in the previous 24 hours. The XP amount can vary.</p>"
        },
        {
          "h": "A book and a magazine solve different problems",
          "body": "<p>If you are working toward levels 1 and 2, look for Mechanics I, <em>Carzone’s Repair Guide</em>. It improves XP gains. When a part asks for a recipe, check the vehicle class and the matching auto manual instead. A Mechanic starts with the repair knowledge for all three classes.</p>"
        },
        {
          "h": "Stop at the right milestone",
          "body": "<p>For a keyless car, check both skill bars before spending another day in the parking lot. The usual route requires Mechanics 2 and Electrical 1. At Mechanics 2 and Electrical 0, put down the spare parts and work on Electrical. A Burglar can attempt the job immediately.</p>"
        }
      ],
      "sidebarTip": "Write down the later of the two times if you plan to repeat a removal and installation together tomorrow.",
      "related": [
        {
          "label": "Check the hotwire action",
          "href": "/vehicles/how-to-hotwire-cars/"
        },
        {
          "label": "Compare repair knowledge",
          "href": "/occupations/mechanic/"
        },
        {
          "label": "Train Electrical",
          "href": "/skills/electrical/"
        },
        {
          "label": "Consider Burglar",
          "href": "/occupations/burglar/"
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Unmodded PC Build 42.23 book data. Successful part work follows the documented Build 42.20.2 to 42.22 behavior. Times are in game.",
      "sources": [
        {
          "label": "Pype · Mechanics XP",
          "url": "https://www.pype.org/en/zomboid/skills/vehicle-mechanics/xp-list/",
          "note": "Build 42.20.2 action tracking, successful work and variable XP."
        },
        {
          "label": "ProjectZom · Mechanics",
          "url": "https://projectzom.com/mechanics.html",
          "note": "Build 42.21 and 42.22 vehicle classes, manuals, hotwiring and the 24-hour rule."
        },
        {
          "label": "TheClick · Mechanics practice",
          "url": "https://www.theclick.gg/project-zomboid-how-to-level-mechanics-fast/",
          "note": "Low-level components, screwdriver, Mechanics panel and separate action timers."
        },
        {
          "label": "PinDrop · Mechanics",
          "url": "https://pindrop.gg/project-zomboid/skills/mechanics",
          "note": "Mechanics I title, level range and XP benefit."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Mechanics | Why swapping parts stops giving XP",
        "description": "Track which car, part and action can still earn Mechanics XP. Plan a two-car practice route, choose a manual and check the hotwiring requirements."
      }
    },
    {
      "id": "electrical",
      "name": "Electrical",
      "overview": "Electrical helps with generator connections, repairing equipment and hotwiring cars. A generator can keep a freezer cold when the grid goes down.",
      "whyItMatters": "If you can already connect the generator, spend your next trip finding fuel and spare parts. If the connection recipe is missing, the Electrical 3 route in Build 42.12 and later gives you an alternative to searching for the magazine.",
      "fastestXP": "Keep a working radio for broadcasts. With a screwdriver, check the dismantling recipe for a spare radio or camera. The Build 42.22 recipes award Electrical XP and produce Scrap Electronics. Keep some scrap for generator repairs and check the XP gain in your own save.",
      "bestBooks": "Choose the Electrical volume for the level you are training. For example, volume I boosts XP toward levels 1 and 2. The magazine How to Use Generators teaches the connection recipe directly.",
      "commonMistakes": "If the freezer has stopped cooling, verify it is connected and listed in Generator Info. Check the machine’s condition as well as its fuel. A full tank cannot compensate for a breakdown.",
      "pairings": [
        "mechanics"
      ],
      "lastUpdated": "2026-12-18",
      "seo": {
        "title": "Generator runtime calculator and Electrical guide | Project Zomboid",
        "description": "Estimate fuel on return from two Generator Info readings. Plan a turnaround time, check your reserve and reduce freezer draw in Project Zomboid Build 42.23."
      },
      "sources": [
        "build4223",
        {
          "label": "The Indie Stone · Build 42.12.0 notes",
          "url": "https://theindiestone.com/forums/topic/86939-build-42120-unstable-released/",
          "note": "Introduction of automatic generator knowledge at Electrical 3."
        },
        "generator",
        {
          "label": "Zomboid Gang · Generator fuel display",
          "url": "https://www.zomboidgang.com/help/power",
          "note": "Percentage readings only. This server also describes modded generator behavior."
        },
        {
          "label": "PZwiki · Skill books",
          "url": "https://pzwiki.net/wiki/Skill_book",
          "note": "Electrical volumes and the levels they cover."
        },
        {
          "label": "ProjectZom · Dismantle Electronic Device",
          "url": "https://projectzom.com/recipes/dismantle-electronic-device.html",
          "note": "Radio recipe, screwdriver and scrap output in Build 42.22."
        },
        {
          "label": "ProjectZom · Dismantle Simple Electronic Item",
          "url": "https://projectzom.com/recipes/dismantle-simple-electronic-item.html",
          "note": "Camera recipe, tool and Electrical XP in Build 42.22."
        },
        "pcgamerHotwire"
      ],
      "related": [
        {
          "label": "Surviving winter",
          "href": "/guides/surviving-winter"
        },
        {
          "label": "Finding fuel",
          "href": "/vehicles/fuel-guide"
        },
        {
          "label": "Hotwiring cars",
          "href": "/vehicles/how-to-hotwire-cars"
        }
      ]
    },
    {
      "id": "aiming",
      "name": "Aiming",
      "overview": "Aiming affects your chance to hit in Project Zomboid. To choose a book, check the next level you want to earn. A new Police Officer can skip the first two Aiming volumes.",
      "sections": [
        {
          "h": "Match the book to the survivor",
          "body": "<p>For a character with no Aiming levels, take <strong>Better Aiming</strong> for levels 1 and 2. A Veteran starts at 2 and benefits from <strong>Drawing and Shooting</strong> on the way to 3 and 4. A Police Officer starts at 4, so look for <strong>Leading Moving Targets</strong> for levels 5 and 6.</p><p>Say your group finds only volumes II and III. Give II to the Veteran and III to the officer. Once the Veteran reaches 4, both characters need the same volume for the next level.</p>"
        },
        {
          "h": "What the two-level head start saves",
          "body": "<p>From the very start of Aiming 2, the next two levels require 300 and 750 XP. Reaching level 4 therefore takes 1,050 XP. Getting from 4 to 5 requires another 1,500. The Veteran needs 2,550 XP to reach 5, while the officer needs 1,500.</p><p>These are amounts of progress on the skill bar. They cannot tell you how much ammunition to pack. The amount earned depends on the character and which targets you hit.</p>"
        },
        {
          "h": "When a book appears to do nothing",
          "body": "<p>Reading changes your XP gain within the relevant level range. It does not instantly fill the skill bar. Check Aiming itself after a hit. Reloading is a separate skill, and counting shots fired gives a poor measure of progress.</p><p>If your skill has improved but the results still vary, check your survivor’s panic and compare the same in-game weapon before switching equipment. An XP multiplier changes the rate of learning, not the chance that the next shot connects.</p>"
        }
      ],
      "sidebarTip": "If a teammate is already at Aiming 4, save volume II for someone who is still working toward 3 or 4.",
      "related": [
        {
          "label": "Compare Veteran and Brave",
          "href": "/occupations/veteran/"
        },
        {
          "label": "Check the officer’s point cost",
          "href": "/occupations/police-officer/"
        },
        {
          "label": "Read about panic",
          "href": "/traits/brave/"
        },
        {
          "label": "Compare weapon entries",
          "href": "/weapons/"
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "PC Build 42.23 books, XP thresholds and starting levels. Hit and panic notes are qualitative. The example assumes no partial level progress.",
      "sources": [
        {
          "label": "PinDrop · Aiming",
          "url": "https://pindrop.gg/project-zomboid/skills/aiming",
          "note": "Build 42.23 skill requirements, occupations, book titles and multiplier ranges."
        },
        {
          "label": "ProjectZom · Aiming",
          "url": "https://projectzom.com/skills/aiming.html",
          "note": "Build 42.21 cross-check for hits, XP per level and the five book volumes."
        },
        {
          "label": "PinDrop · Firearm data",
          "url": "https://pindrop.gg/project-zomboid/guides/best-guns",
          "note": "Build 42.23 context for panic, skill and weapon differences."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Aiming | Skill books and starting levels",
        "description": "Choose the right Aiming book for a fresh survivor, Veteran or Police Officer. See how much XP remains to level 5 and why a higher multiplier does not guarantee hits."
      }
    },
    {
      "id": "fitness",
      "name": "Fitness",
      "overview": "Fitness governs endurance — how long you can fight, run and work before exhaustion sets in.",
      "whyItMatters": "Endurance is the hidden survival stat. An exhausted survivor swings slowly, misses and cannot flee. Fitness is the buffer that lets you survive a fight going wrong.",
      "fastestXP": "Fitness rises through sustained exertion — running and combat — and through deliberate exercise routines. It levels notoriously slowly, which is exactly why the Athletic trait is so valued.",
      "bestBooks": "Fitness is trained primarily through activity rather than books; exercise consistency matters more than reading.",
      "vhsPriority": "Exercise VHS tapes can be followed for genuine Fitness gains and are worth collecting.",
      "commonMistakes": "Neglecting Fitness because it has no flashy output, then dying to exhaustion in a fight that endurance would have won; over-exercising into injury.",
      "build42Changes": "Exercise and fatigue systems are periodically tuned; check current behaviour in your build.",
      "pairings": [
        "strength"
      ]
    },
    {
      "id": "strength",
      "name": "Strength",
      "overview": "Strength governs melee damage, knockback, carry weight and melee stamina efficiency.",
      "whyItMatters": "Strength makes fights end faster and safer — more damage and stronger shoves mean more zombies on the ground. It also decides how much loot you can carry without the encumbrance moodle crippling you.",
      "fastestXP": "Strength rises through melee combat and through exercise routines. Unlike Fitness it levels comparatively faster, but it is still a long-term project worth a head start.",
      "bestBooks": "Like Fitness, Strength is built through activity and exercise rather than reading.",
      "vhsPriority": "Strength-oriented exercise VHS tapes provide real training value.",
      "commonMistakes": "Ignoring carry weight and constantly fighting the encumbrance moodle; assuming Strength alone wins fights without the endurance to back it up.",
      "build42Changes": "Melee and exercise tuning shifts between builds; verify against your version.",
      "pairings": [
        "fitness"
      ]
    },
    {
      "id": "cooking",
      "name": "Cooking",
      "overview": "Cooking improves the quality, safety and nutrition of prepared food, and unlocks better recipes.",
      "whyItMatters": "Good cooking stretches your food supply, improves mood through tastier meals, and reduces the risk of food-borne illness. On long runs, a skilled cook turns marginal ingredients into reliable nutrition.",
      "fastestXP": "Prepare meals constantly — even simple ones. Cooking on a stove or campfire grants XP, and skill books multiply it. Higher levels let you safely use ingredients a beginner would have to discard.",
      "bestBooks": "The Cooking book series, tiered 1 through 5. Read before grinding meals.",
      "vhsPriority": "Cooking-themed VHS tapes give bonus XP and are a pleasant supplement to the books.",
      "commonMistakes": "Not cooking enough early to bank XP while ingredients are plentiful; eating food raw or spoiled and getting sick when a cooked meal was an option.",
      "build42Changes": "Build 42 adjusts food and crafting systems; confirm recipes in your build.",
      "pairings": [
        "farming",
        "foraging"
      ]
    },
    {
      "id": "farming",
      "name": "Farming",
      "overview": "Farming covers planting, tending and harvesting crops — the backbone of renewable food.",
      "whyItMatters": "Looted food is a countdown timer. Farming converts that timer into a renewable supply, and a productive farm is what makes a multi-month run genuinely stable.",
      "fastestXP": "Plant and tend crops actively — watering, removing pests and disease, harvesting. Each stage grants XP, and farming books multiply it. Start a farm early so it is producing before looted food runs low.",
      "bestBooks": "Farming skill books raise the XP multiplier and improve your ability to manage crop disease.",
      "vhsPriority": "Gardening VHS content gives bonus XP and is worth watching.",
      "commonMistakes": "Starting a farm too late and facing a food gap; ignoring crop disease and losing a whole harvest; forgetting that most crops stall through winter.",
      "build42Changes": "Build 42 revisits farming and seasons; verify crop behaviour and timings in your build.",
      "pairings": [
        "cooking",
        "foraging"
      ]
    },
    {
      "id": "foraging",
      "sidebarTip": "Choosing between Hiker and Herbalist? Decide whether you need traps or herbs before spending the extra point.",
      "name": "Foraging",
      "overview": "Use Search Mode to look for food and materials. At character creation, Hiker and Herbalist both add one Foraging level, but the extra benefits differ.",
      "sections": [
        {
          "h": "Which trait fits your first trip?",
          "body": "<p>Choose <strong>Hiker</strong> if you plan to set traps. Five points buy a level each in Foraging and Trapping, plus recipes for the Stick Trap, Snare Trap and Crate Trap.</p><p>Choose <strong>Herbalist</strong> if you want to find medicinal herbs and make medicines and poultices. It costs four points. Both choices start your Foraging skill one level higher.</p>"
        },
        {
          "h": "When one point changes the build",
          "body": "<p>Start with Custom Occupation and no extra points. If you spend four of your eight points on Herbalist, four remain. Hiker leaves three. Suppose you also want a separate four-point purchase. Herbalist fits exactly. Hiker leaves you one point short. Check compatibility on the character screen before committing.</p>"
        },
        {
          "h": "How to start searching",
          "body": "<p>Open <strong>Investigate Area</strong> using the spyglass and switch on <strong>Search Mode</strong>. Check the indicated terrain and look for the visible search area around your survivor. If you only opened the panel, check that the search itself is active.</p><p>Try a short stretch you can retrace. If the search area looks small, compare the same stretch in daylight before spending more character points on a new survivor. Light can affect how far you spot items.</p>"
        },
        {
          "h": "What counts toward practice?",
          "body": "<p>Watch for finds while searching. The community guide links skill progress to finding items. Foraging I covers levels one and two and boosts experience gain. If you start at level one, the first volume still covers your next level.</p><p>The search instructions and book ranges come from a Build 42.18 guide. Check them against your interface in 42.23. The character costs above use 42.23 game data.</p>"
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
        },
        {
          "label": "PZwiki · Foraging",
          "url": "https://pzwiki.net/wiki/Foraging",
          "note": "Search controls, lighting, skill progress and book ranges documented for 42.18."
        }
      ],
      "related": [
        {
          "label": "Compare traits",
          "href": "/traits/"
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
      "seo": {
        "title": "Foraging in Project Zomboid | Hiker or Herbalist in 42.23?",
        "description": "Choose between Hiker and Herbalist on an eight-point budget. Check Search Mode, visibility and the first Foraging book."
      },
      "lastUpdated": "2026-12-18",
      "buildStatus": "Stable 42.23 · unmodded PC single-player"
    },
    {
      "id": "first-aid",
      "name": "First Aid",
      "overview": "First Aid governs treating wounds — cleaning, bandaging, stitching and speeding recovery.",
      "whyItMatters": "First Aid does not cure the Knox infection, but it manages everything else: bleeding, deep wounds, fractures and infection of ordinary wounds. Good First Aid keeps a survivable injury from snowballing.",
      "fastestXP": "The skill rises through actually treating injuries, which is hard to farm safely. Skill books multiply what XP you do earn, so read them early.",
      "bestBooks": "First Aid skill books raise the XP multiplier and improve treatment effectiveness.",
      "vhsPriority": "Medical VHS content is rare; books are the reliable route.",
      "commonMistakes": "Expecting First Aid to cure zombie infection — it cannot; leaving wounds dirty and letting an ordinary wound become infected; not keeping bandages and disinfectant stocked.",
      "build42Changes": "Health and injury systems are periodically tuned; verify treatment behaviour in your build.",
      "pairings": [
        "foraging"
      ]
    }
  ]
});})();
