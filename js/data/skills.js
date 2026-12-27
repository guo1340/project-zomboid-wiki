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
      "overview": "Fitness helps your survivor stay active longer before exhaustion. If you plan to leave on foot at dawn, check when your last set of squats ended. Your legs can start hurting just as you head out.",
      "sections": [
        {
          "h": "Work back from your departure",
          "body": "<p>In Project Zomboid, exercise stiffness can set in roughly 12 in-game hours after a session. Finish squats at 19:00 and that puts the likely onset around 07:00 the next day. Leg pain can slow your survivor down. Treat 07:00 as a time to check your condition, never an all-clear.</p><p>If the morning job is a long walk to a warehouse, save the session for after the trip. If you can stay home, use that morning to sort supplies. Before leaving, try walking inside the base and check the Health panel for pain.</p>"
        },
        {
          "h": "Pick a move for the skill you want",
          "body": "<p>Open Exercise from the Health panel. For a first session without equipment, try ten in-game minutes of squats and compare your Fitness XP before and after. Push-ups train Strength. Burpees train both skills but can leave your arms and legs sore together.</p><p>Regularity tracks each exercise separately. Repeating squats can make them less tiring and reduce later stiffness. Switching to burpees means checking a different regularity bar.</p>"
        },
        {
          "h": "When the session will not start",
          "body": "<p>Stand up, get out of the car if necessary and unload heavy gear. Check for tiredness and severe pain before trying again. If you still need to travel, skip the workout. Jogging can earn Fitness XP on the way.</p><p>There is no Fitness skill book. If you want a head start on a new character, Firefighter adds one level of Fitness and one of Strength.</p>"
        }
      ],
      "sidebarTip": "Record the finish time next to your planned departure. A quiet evening workout can affect the next morning’s route.",
      "related": [
        {
          "label": "Pack for the return walk",
          "href": "/skills/strength/"
        },
        {
          "label": "Compare the Firefighter start",
          "href": "/occupations/fire-officer/"
        },
        {
          "label": "Plan the first week",
          "href": "/guides/first-week/"
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "PC Build 42.23. Exercise details use Build 42 references. The stiffness window is approximate.",
      "sources": [
        {
          "label": "ProjectZom · Exercise",
          "url": "https://projectzom.com/fitness.html",
          "note": "Exercise menu, session lengths, skill targets, regularity and approximate stiffness delay."
        },
        {
          "label": "ProjectZom · Health panel",
          "url": "https://projectzom.com/health.html",
          "note": "Exercise fatigue in the legs and arms, pain and movement."
        },
        {
          "label": "ProjectZom · Fitness skill",
          "url": "https://projectzom.com/skills/fitness.html",
          "note": "Build 42.21 endurance, jogging XP and lack of Fitness books."
        },
        {
          "label": "PinDrop · Character planner",
          "url": "https://pindrop.gg/project-zomboid/traits",
          "note": "Firefighter and Lumberjack starting skills."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Fitness | When to train before a loot run",
        "description": "Choose a Fitness exercise, time the next morning’s loot run around delayed stiffness and check what stops a survivor starting a session in Project Zomboid."
      }
    },
    {
      "id": "strength",
      "name": "Strength",
      "overview": "Strength affects carry weight, melee damage and knockback. Before leaving loot behind, check two numbers. How much space does your bag have, and how much more load can your survivor carry comfortably?",
      "sections": [
        {
          "h": "Can you take the last four units?",
          "body": "<p>Suppose your survivor is carrying 11 against a limit of 12. Your equipped backpack is already included in that 11. Its inventory shows 16 of 20 capacity used and its weight reduction is 75%.</p><p>The bag has room for four units. While you wear it, those four units of new contents add only a quarter of their weight to your load. Four times 0.25 is one, so the bag reaches 20 of 20 and the survivor reaches 12 of 12. Putting all four directly into your main inventory instead would take the survivor to 15 of 12.</p><p>If you need room for something else on the walk back, take only two units now. That brings the bag to 18 of 20 and your load to 11.5 of 12. Leave a marker or write down where you left the rest.</p>"
        },
        {
          "h": "Why the load can jump",
          "body": "<p>A loose bag in your main inventory loses its weight reduction. Equip it, check the load again and use the new reading as your starting point. Apply the reduction only to the extra contents you plan to add.</p><p>If you see Heavy Load, consider dropping the least useful cargo before the return trip. That moodle can slow you down and make a fall more likely.</p>"
        },
        {
          "h": "Plan the next supply run",
          "body": "<p>Push-ups train Strength without weights. If you also want Fitness, choose burpees on a day you can spend at base. Neither requires a Strength book.</p><p>For a new survivor, both Firefighter and Lumberjack add one Strength level. Firefighter also adds Fitness. Lumberjack adds two Axe levels and one Maintenance level. Choose based on what you expect to do between supply runs.</p>"
        }
      ],
      "sidebarTip": "Check the bag first. A full pack cannot take another item even when your survivor has plenty of carrying capacity left.",
      "related": [
        {
          "label": "Plan a Fitness session",
          "href": "/skills/fitness/"
        },
        {
          "label": "Compare Lumberjack",
          "href": "/occupations/lumberjack/"
        },
        {
          "label": "Compare Firefighter",
          "href": "/occupations/fire-officer/"
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "PC Build 42.23. This example uses an equipped bag and sample inventory readings. Substitute the numbers shown in your save.",
      "sources": [
        {
          "label": "ProjectZom · Strength skill",
          "url": "https://projectzom.com/skills/strength.html",
          "note": "Build 42.21 carry weight, melee effects and skills without books."
        },
        {
          "label": "ProjectZom · Bags and backpacks",
          "url": "https://projectzom.com/bags.html",
          "note": "Capacity, equipped weight reduction and the contribution of each extra item."
        },
        {
          "label": "ProjectZom · Moodles",
          "url": "https://projectzom.com/moodles.html",
          "note": "Heavy Load movement penalties."
        },
        {
          "label": "ProjectZom · Exercise",
          "url": "https://projectzom.com/fitness.html",
          "note": "Exercise menu, session lengths, skill targets, regularity and approximate stiffness delay."
        },
        {
          "label": "PinDrop · Character planner",
          "url": "https://pindrop.gg/project-zomboid/traits",
          "note": "Firefighter and Lumberjack starting skills."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Strength | How much loot can you carry?",
        "description": "Check how much loot fits in an equipped bag and how much it adds to your survivor’s load. Compare Strength training with a Firefighter or Lumberjack start."
      }
    },
    {
      "id": "cooking",
      "name": "Cooking",
      "overview": "Have fresh vegetables but no working stove? Start a salad in a bowl. If you can heat a pot of water, you can use the same vegetables in soup. Cooking also gives you more recipes as you level up.",
      "sections": [
        {
          "h": "One harvest, two ways to use it",
          "body": "<p>Suppose you bring home fresh radishes, carrots, cabbage and broccoli. All four can go into either dish. To make a salad, start with a bowl and add each vegetable once. You can eat the finished salad without cooking it.</p><p>For soup, start with a cooking pot of water. Add the same four vegetables, then cook the pot. If you have a potato and an onion too, add those before heating it. Four additions leave two spaces. Six fill the pot, so save a seventh vegetable for your next meal.</p><p>Both recipes take up to six ingredients. You can finish with fewer. When you have only one kind of vegetable, try to find another before adding the same one a third time. A third helping of the same ingredient cancels its mood bonus.</p>"
        },
        {
          "h": "What counts toward Cooking XP?",
          "body": "<p>Open the crafting menu and look for Pour Bowl of Cereal, Pour Bowl of Oatmeal or Slice Bread. Each of those recipes lists three base Cooking XP. Completing one of each gives nine base XP before multipliers. If you have no bread, the two bowls together give six.</p><p>Use that comparison to decide what to make with food already in your kitchen. The skill bar can move by a different amount because your starting skills and reading affect XP gains. Adding ingredients to a dish like soup can also train Cooking.</p>"
        },
        {
          "h": "When the TV stops helping",
          "body": "<p>Under default sandbox settings, Cooking shows and VHS tapes stop giving XP at level 3. At that point, read Cooking II for the step to level 4 and keep preparing meals. At level 4, switch to Cooking III for levels 5 and 6.</p><p>If bread is your goal, look for the recipe called Prepare Bread Dough. Reaching Cooking 7 teaches it. Slicing a loaf you already found is a separate recipe.</p>"
        }
      ],
      "sidebarTip": "Before you spend a potato on soup, check whether you need it for planting. A salad can use the other vegetables while you save the potato.",
      "related": [
        {
          "label": "Check the planting calendar",
          "href": "/skills/farming/"
        },
        {
          "label": "Find more ingredients",
          "href": "/skills/foraging/"
        },
        {
          "label": "Plan freezer power",
          "href": "/skills/electrical/"
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "PC Build 42.23. The meal example uses fresh vegetables in the base game. XP figures are base recipe values.",
      "sources": [
        {
          "label": "ProjectZom · Soup",
          "url": "https://projectzom.com/cooking/soup.html",
          "note": "Pot, ingredient limit and six compatible vegetables."
        },
        {
          "label": "ProjectZom · Salad",
          "url": "https://projectzom.com/cooking/salad.html",
          "note": "Bowl, ingredient limit and the four shared vegetables."
        },
        {
          "label": "ProjectZom · Cooking",
          "url": "https://projectzom.com/cooking.html",
          "note": "Heat, soup base, ingredient variety and how adding food trains Cooking."
        },
        {
          "label": "PinDrop · Cooking",
          "url": "https://pindrop.gg/project-zomboid/skills/cooking",
          "note": "Recipe XP, book ranges, broadcast and tape limits, and learning bread dough."
        },
        {
          "label": "pype · Cooking XP",
          "url": "https://www.pype.org/en/zomboid/skills/cooking/xp-list/",
          "note": "Base XP for both bowls and Slice Bread."
        },
        {
          "label": "PinDrop · Farming",
          "url": "https://pindrop.gg/project-zomboid/farming",
          "note": "Planting a potato directly."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Cooking | Soup, salad and recipe XP",
        "description": "Turn vegetables into soup or salad in Project Zomboid. Compare six ingredient slots, check Cooking XP for three simple recipes and find the next skill book."
      }
    },
    {
      "id": "farming",
      "name": "Farming",
      "overview": "Have potato and radish seeds in July? Plant the radishes and save the potato seeds. With growing seasons on, July is a preferred month for radishes and falls outside the potato window. Look for Agriculture in the skills panel.",
      "sections": [
        {
          "h": "Which seeds go in first?",
          "body": "<p>Radishes have a February through August sowing window. March and July are their best months, while August carries extra risk. Potatoes have a shorter window from February through April. March is best and April is risky.</p><p>Imagine you have space for one crop in March and can open another bed in July. Sow potatoes first. You keep the chance to plant both crops in a preferred month. Reversing the order leaves you with potato seeds in July and no suitable month left for them that year.</p><p>If you start in April instead, you can still plant either crop. With only one packet of each, I would sow radishes and keep the potato seeds for next spring. A risky sowing can leave the plant more vulnerable to disease and missed watering.</p>"
        },
        {
          "h": "Food now or seeds for next time?",
          "body": "<p>If you want radish seeds, wait for the seed-bearing stage before harvesting. Suppose the harvest from one seed-bearing plant gives you nine radishes. The seed calculation takes half the count and rounds down, so you get four seeds. A tenth radish would bring that to five.</p><p>Potatoes give you another option. You can plant the potato itself. If the next planting window is close, set some aside before deciding how many to put in soup.</p>"
        },
        {
          "h": "Which book should you read before harvest?",
          "body": "<p>Harvesting crops you planted trains Agriculture. If you are starting at level 0, look for Agriculture I, Better Gardening. It covers levels 1 and 2. A new Farmer starting at level 4 can use Agriculture III for levels 5 and 6.</p><p>Check Plant Growing Seasons in the sandbox options if your results differ from the calendar. Check the plants themselves before planning a meal. Dry soil or disease can delay a harvest.</p>"
        }
      ],
      "sidebarTip": "Planning a July garden in March? Label a packet for the second bed. Radishes have a second preferred month, while potatoes have only March.",
      "related": [
        {
          "label": "Use the harvest in two meals",
          "href": "/skills/cooking/"
        },
        {
          "label": "Forage while crops grow",
          "href": "/skills/foraging/"
        },
        {
          "label": "Compare rain collectors",
          "href": "/skills/carpentry/"
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "PC Build 42.23. Outdoor growing with Plant Growing Seasons enabled. The example uses a hypothetical harvest from one seed-bearing radish plant.",
      "sources": [
        {
          "label": "PinDrop · Farming",
          "url": "https://pindrop.gg/project-zomboid/farming",
          "note": "Build 42.23 sow months, seasonal risks, health, seed-bearing yield calculation and planting potatoes."
        },
        {
          "label": "ProjectZom · Crop calendar",
          "url": "https://projectzom.com/crop-data.html",
          "note": "Best and risky months for potatoes and radishes."
        },
        {
          "label": "ProjectZom · Farming",
          "url": "https://projectzom.com/farming.html",
          "note": "Sowing windows, preferred months and delayed harvests."
        },
        {
          "label": "ProjectZom · Agriculture",
          "url": "https://projectzom.com/skills/agriculture.html",
          "note": "Skill name, harvest XP and reading order."
        },
        {
          "label": "PinDrop · Agriculture",
          "url": "https://pindrop.gg/project-zomboid/skills/agriculture",
          "note": "Farmer starting level and Agriculture book ranges."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Farming | When to sow radishes and potatoes",
        "description": "Compare radish and potato planting months in Project Zomboid Build 42. Check Agriculture books, plan a second crop and decide when to wait for seeds."
      }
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
      "overview": "A new Doctor can go straight to First Aid IV. A Nurse can use First Aid II. Check your survivor’s current level before you empty a bookstore shelf or spend an evening watching tapes.",
      "sections": [
        {
          "h": "Choose a book for the next level",
          "body": "<p>First Aid books multiply XP earned within a pair of levels. Look at the level you are working toward. A character at level 2 has already finished the range covered by the first volume.</p><p>At level 0 or 1, read First Aid I. At 2 or 3, pick II. At 4 or 5, use III. At 6 or 7, use IV. At 8 or 9, finish with V. Level 10 is the cap.</p><p>For example, a Nurse starting at 3 needs level 4 next. Use II now and keep III for the moment you reach 4. A Doctor starting at 6 is working toward 7, the first level covered by IV. Check the skill panel if traits or server settings change your start.</p>"
        },
        {
          "h": "Why did the XP bar stop moving?",
          "body": "<p>If you were watching First Aid tapes, check the sandbox limit. Under default settings, VHS stops giving First Aid XP once the skill reaches level 3. That puts a standard Nurse at the cutoff from the start.</p><p>If you were using the Health panel, the game checks whether the wound qualifies for XP. Build 42.20.2 action data lists five base XP for an eligible bandage action and excludes dirty bandages. Your final gain can differ with multipliers. Check the bar after a normal in-game event and avoid injuring a survivor just to earn points.</p>"
        },
        {
          "h": "What the skill can change",
          "body": "<p>Raising First Aid can help your survivor recover from injuries. In the base game, ordinary wound infection and the Knox infection are separate. A wound getting better tells you about that wound. It cannot establish whether a zombie attack transmitted Knox, and no First Aid level cures Knox.</p>"
        }
      ],
      "sidebarTip": "Playing co-op with a Nurse and a Doctor? Give the Nurse volume II and the Doctor volume IV. Save III for the Nurse’s next level.",
      "related": [
        {
          "label": "Check the game’s infection settings",
          "href": "/guides/how-infection-works/"
        },
        {
          "label": "Plan the first day",
          "href": "/guides/first-day-survival/"
        },
        {
          "label": "Browse all skills",
          "href": "/skills/"
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Project Zomboid on PC, Build 42.23. Game mechanics only. The bandage example uses earlier Build 42 data and assumes standard rules.",
      "sources": [
        {
          "label": "PinDrop · First Aid",
          "url": "https://pindrop.gg/project-zomboid/skills/first-aid",
          "note": "Build 42 skill levels, book ranges, starting occupations and the default VHS cutoff."
        },
        {
          "label": "pype · First Aid XP",
          "url": "https://www.pype.org/en/zomboid/skills/first-aid/xp-list/",
          "note": "Build 42.20.2 action data for bandage eligibility and base XP."
        },
        {
          "label": "ProjectZom · First Aid skill",
          "url": "https://projectzom.com/skills/first-aid.html",
          "note": "Build 42.21 treatment effects, bandage XP and book ranges."
        },
        {
          "label": "ProjectZom · Health panel",
          "url": "https://projectzom.com/health.html",
          "note": "Ordinary wound infection and Knox in the base game."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid First Aid | Which book to read and why XP stalls",
        "description": "Match your survivor’s First Aid level to a skill book, check bandage XP and VHS limits, and distinguish wound infection from Knox infection in Project Zomboid."
      }
    }
  ]
});})();
