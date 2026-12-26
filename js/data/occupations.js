/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "occupationDirectory": {
    "lastUpdated": "2026-12-24",
    "buildStatus": "Unmodded PC 42.23 with no extra starting points. Selected occupations only.",
    "options": {
      "fire-officer": [
        0,
        "Firefighter (Fire Officer)",
        "Running, Fitness, Strength and Axe each start one level higher. Choose this if you want a little of each."
      ],
      "burglar": [
        -6,
        "Burglar",
        "Can hotwire from the start. Also gains two levels each in Sneaking, Nimble and Lightfooted."
      ],
      "carpenter": [
        -2,
        "Carpenter",
        "Pick this for a focus on Carpentry. You also get a head start in Maintenance, Carving and Masonry."
      ],
      "veteran": [
        -8,
        "Veteran",
        "Start with Desensitized plus Aiming and Reloading bonuses. Check which drawbacks you would accept to cover the cost."
      ],
      "police-officer": [
        -4,
        "Police Officer",
        "Start with Aiming, Reloading and Nimble bonuses. Compare the point cost with Veteran before choosing."
      ],
      "lumberjack": [
        0,
        "Lumberjack",
        "Start with two extra Axe levels, one in Strength and one in Maintenance. A focused alternative to Firefighter."
      ],
      "mechanic": [
        -4,
        "Mechanic",
        "Choose this for an early Mechanics advantage. You still need Electrical training to hotwire without other bonuses."
      ],
      "engineer": [
        -4,
        "Engineer",
        "Start one level up in Electrical, Carpentry and Masonry. Useful if you want to split time between tools and building."
      ],
      "unemployed": [
        8,
        "Custom Occupation (Unemployed)",
        "Get eight points for traits and no occupation skill bonuses. Start here if you have specific traits in mind."
      ]
    },
    "sources": [
      {
        "label": "PinDrop · Occupation data",
        "note": "42.23 skill bonuses, granted traits and job names.",
        "url": "https://pindrop.gg/project-zomboid/guides/best-occupations"
      },
      {
        "label": "PinDrop · Character planner",
        "note": "Starting balances, Fast Reader cost and the minimum balance.",
        "url": "https://pindrop.gg/project-zomboid/traits"
      },
      {
        "label": "ProjectZom · Hotwiring",
        "note": "Skill thresholds and the Burglar exception.",
        "url": "https://projectzom.com/hotwiring.html"
      },
      {
        "label": "PZwiki · Occupations",
        "note": "Earlier 42.13.1 names such as Fire Officer. Some skill values and costs changed later.",
        "url": "https://pzwiki.net/wiki/Occupation"
      },
      {
        "label": "The Indie Stone · Build 42.23",
        "note": "Stable release and save compatibility notes.",
        "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
      }
    ]
  },
  "occupations": [
    {
      "cost": "0",
      "buildStatus": "PC Build 42.23 · Unmodded occupations with no extra starting points.",
      "lastUpdated": "2026-12-26",
      "id": "fire-officer",
      "name": "Firefighter (Fire Officer)",
      "beginnerFriendly": "High",
      "tone": "Look for Firefighter in Build 42.23. Older guides call this job Fire Officer. You start with four skill bonuses and can finish character creation without taking a drawback.",
      "summary": "I’d pick Firefighter for a first run on foot. You get a head start in Running and Fitness even if you never find an axe. Keep your first route short enough to walk back.",
      "bonuses": [
        "Running +1",
        "Fitness +1",
        "Strength +1",
        "Axe +1"
      ],
      "sections": [
        {
          "h": "Why your spare points disappeared",
          "body": "<p>Try switching from Custom Occupation to Firefighter with no traits selected. The balance drops from eight to zero. Firefighter itself costs zero points. The eight spare points belong to Custom Occupation.</p><p>Now try Keen Hearing. On Custom Occupation its six-point cost leaves two. On Firefighter it leaves you six short. If your plan depends on hearing trouble behind you, compare those two starts before committing to drawbacks.</p>"
        },
        {
          "h": "A better test than counting bonuses",
          "body": "<p>Suppose your first task is to check two houses and carry supplies back. Watch what ends the trip. If you keep getting exhausted, the Fitness bonus is a reason to stay with Firefighter. If the problem is how much you carry, switching to Lumberjack leaves the same Strength bonus.</p><p>For a fair comparison, take the same route with a similar load. If most of the outing goes into cutting trees for a new base, compare the extra Axe level and Maintenance bonus on Lumberjack.</p>"
        }
      ],
      "verdict": "Start with Firefighter and no traits if you want to learn the route before deciding which drawbacks you can manage.",
      "sidebarTip": "A zero balance is playable. Try a blank trait list before trading away anything for extra points.",
      "related": [
        {
          "label": "Compare Lumberjack",
          "href": "/occupations/lumberjack/"
        },
        {
          "label": "Check the cost of Keen Hearing",
          "href": "/traits/keen-hearing/"
        },
        {
          "label": "Try another point balance",
          "href": "/traits/"
        },
        {
          "label": "Read about Fitness",
          "href": "/skills/fitness/"
        }
      ],
      "sources": [
        {
          "label": "PinDrop · Character planner",
          "url": "https://pindrop.gg/project-zomboid/traits",
          "note": "Build 42.23 occupation balances, bonuses and trait costs."
        },
        {
          "label": "ProjectZom · Firefighter",
          "url": "https://projectzom.com/occupations/firefighter.html",
          "note": "Earlier Fire Officer name, zero cost and the four starting bonuses."
        },
        {
          "label": "PinDrop · Axe",
          "url": "https://pindrop.gg/project-zomboid/skills/axe",
          "note": "Build 42.23 starting Axe levels for both jobs."
        },
        {
          "label": "ProjectZom · Fitness",
          "url": "https://projectzom.com/skills/fitness.html",
          "note": "Fitness and endurance in Build 42."
        },
        {
          "label": "ProjectZom · Strength",
          "url": "https://projectzom.com/skills/strength.html",
          "note": "Carry weight and the shared Strength bonus."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Firefighter or Fire Officer? Project Zomboid Build 42.23",
        "description": "Find Fire Officer under its new name, check why the trait budget drops to zero and compare Firefighter with Lumberjack on a first supply run."
      }
    },
    {
      "id": "burglar",
      "name": "Burglar",
      "beginnerFriendly": "High",
      "cost": "-6",
      "tone": "Choose Burglar if the first car you find needs to get you out of town without a key. You can attempt Hotwire Engine immediately, even with Electrical and Mechanics both at zero.",
      "summary": "Burglar costs six points. You also get three movement skill bonuses and start with recipes including Copy Building Key and Hollow Out Book. The building key recipe and the car’s ignition are separate features.",
      "bonuses": [
        "Nimble +2",
        "Sneaking +2",
        "Lightfooted +2",
        "Burglar trait for immediate hotwiring"
      ],
      "sections": [
        {
          "h": "Which car would you try first?",
          "body": "<p>Imagine a driveway with two cars. You found the key to one, but its battery is flat. The other has fuel, a charged battery and a working engine, but no key. With Burglar, try the second car first. A successful hotwire gets past the key requirement. It leaves a flat battery just as flat.</p>"
        },
        {
          "h": "The option is missing, or the attempt failed",
          "body": "<p>Check that you are in the driver’s seat with the engine off. Open the vehicle menu with V on the default keyboard controls. If Hotwire Engine is missing, check for a matching key, a key already in the ignition or an earlier successful hotwire.</p><p>Seeing the option and failing an attempt is a different problem. Burglar lets you try. Success can still take another attempt. If the car is already hotwired, try the usual ignition and check the dashboard before spending more time on it.</p>"
        },
        {
          "h": "What would two fewer points buy?",
          "body": "<p>Mechanic costs four points and starts above the Mechanics 2 requirement. Without other bonuses, that survivor still needs Electrical 1. A group with a working car and a key can save two points by picking Mechanic for repairs. A group stranded beside a usable car without a key has a reason to pay for Burglar.</p>"
        }
      ],
      "verdict": "Choose Burglar for a move on the first day. If your route works on foot, decide whether the movement bonuses alone justify taking six points of drawbacks.",
      "sidebarTip": "A car that is already hotwired can still be out of fuel. Check the dashboard before you go looking for the menu option again.",
      "related": [
        {
          "label": "Check the vehicle menu",
          "href": "/vehicles/how-to-hotwire-cars/"
        },
        {
          "label": "Plan a fuel stop",
          "href": "/vehicles/fuel-guide/"
        },
        {
          "label": "Compare Mechanic",
          "href": "/occupations/mechanic/"
        },
        {
          "label": "Check your remaining points",
          "href": "/traits/"
        }
      ],
      "buildStatus": "Unmodded PC Build 42.23 occupations. Car menu checks use the documented 42.22 controls.",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "PinDrop · Build 42.23 game data",
          "note": "Burglar and Mechanic costs, skill bonuses, occupation traits and starting recipes."
        },
        {
          "url": "https://projectzom.com/occupations/burglar.html",
          "label": "ProjectZom · Burglar",
          "note": "Build 42.21 cross-check for movement skills, hotwiring and recipe examples."
        },
        {
          "url": "https://projectzom.com/hotwiring.html",
          "label": "ProjectZom · Car checks",
          "note": "Build 42.22 driver menu, key and seat conditions, skill requirements and vehicle condition checks."
        },
        {
          "url": "https://projectzomboid.wiki/guides/hotwire/",
          "label": "Project Zomboid Wiki · Hotwire guide",
          "note": "Build 42 cross-check for both skill thresholds, the Burglar bypass and failed attempts."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Burglar in Project Zomboid 42.23 | Hotwiring and skill bonuses",
        "description": "Compare Burglar’s six-point cost with Mechanic. Check which car to try first and why Hotwire Engine may be missing from the vehicle menu."
      }
    },
    {
      "id": "carpenter",
      "name": "Carpenter",
      "beginnerFriendly": "High",
      "cost": "-2",
      "tone": "A Carpenter starts at Carpentry 4, enough for a rain collector crate and one level short of the round barrel. You need to cover a two-point deficit at character creation.",
      "summary": "Pick Carpenter if you want to start building before spending time training. Check the recipe for the exact object you plan to build. A similar name can hide a different skill requirement.",
      "bonuses": [
        "Carpentry +4",
        "Carving +1",
        "Short Blunt +1",
        "Masonry +1",
        "Maintenance +1"
      ],
      "sections": [
        {
          "h": "Which rain collector can you build first?",
          "body": "<p>Suppose your group needs a collector before the next supply run. The crate requires Carpentry 3, so you already clear its skill requirement. If the menu shows level 5, check whether you picked the round collector. Switch to the crate and check the tools and materials before you send someone out to find a skill book.</p><p>For the round collector, plan to gain one Carpentry level first. If you were choosing between Carpenter and Engineer, the Engineer starts with one level of Carpentry and would need two more just to meet the crate requirement.</p>"
        },
        {
          "h": "Can you afford High Thirst on this run?",
          "body": "<p>With no extra points or other traits, High Thirst refunds two points and brings Carpenter to zero. It also increases your water needs. Picture the trip to fetch materials before the first rain. If you are already cutting the return journey short to refill, consider a different drawback.</p>"
        },
        {
          "h": "When the same two points buy a better start",
          "body": "<p>Compare Construction Worker if the group already has a woodworker. Both jobs cost two points. Construction Worker starts with two levels each in Masonry and Short Blunt, one more in each than Carpenter, but only one level of Carpentry. You can swap jobs without changing your trait budget.</p>"
        }
      ],
      "verdict": "For the first water project, choose the collector shape first. Carpenter can skip the initial training for the crate. Pick Construction Worker if someone else can handle it and you want the extra Masonry level.",
      "sidebarTip": "A level 5 requirement on the rain collector? Check the shape. The crate only needs Carpentry 3.",
      "related": [
        {
          "label": "Plan the next Carpentry level",
          "href": "/skills/carpentry/"
        },
        {
          "label": "Budget water for the return trip",
          "href": "/traits/high-thirst/"
        },
        {
          "label": "Compare Engineer",
          "href": "/occupations/engineer/"
        },
        {
          "label": "Check another trait",
          "href": "/traits/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation and base Carpentry requirements",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "PinDrop · Build 42.23 game data",
          "note": "Starting balances and skill levels for all three jobs, High Thirst and the zero-point minimum."
        },
        {
          "url": "https://projectzom.com/occupations/carpenter.html",
          "label": "ProjectZom · Carpenter",
          "note": "Build 42.21 cross-check for Carpenter and Construction Worker costs and skill bonuses."
        },
        {
          "url": "https://pindrop.gg/project-zomboid/skills/carpentry",
          "label": "PinDrop · Carpentry recipes",
          "note": "The Rain Collector and Rain Collector Round entries require levels 3 and 5 respectively."
        },
        {
          "url": "https://projectzom.com/base-building.html",
          "label": "ProjectZom · Base building",
          "note": "Build 42.21 cross-check for the crate and barrel names, skill thresholds and required supplies."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Carpenter in Project Zomboid 42.23 | Cost and rain collectors",
        "description": "Check Carpenter’s two-point cost and five skill bonuses. Compare rain collector requirements at Carpentry 4 and decide when to take Construction Worker."
      }
    },
    {
      "id": "veteran",
      "name": "Veteran",
      "beginnerFriendly": "Medium",
      "cost": "-8",
      "tone": "Veteran starts eight points short and comes with Desensitized. Police Officer starts two Aiming levels ahead and costs four points less. Choose between them by comparing what you get for those extra four points.",
      "summary": "Veteran gives you a head start in Reloading and greatly reduces panic. You also start with the Make Tarp Chest Rig recipe. The main decision is how much of your trait budget you want to spend on managing panic.",
      "bonuses": [
        "Aiming +2",
        "Reloading +2",
        "Desensitized",
        "Make Tarp Chest Rig recipe"
      ],
      "sections": [
        {
          "h": "Compare two starts at the same price",
          "body": "<p>Start a character with no extra points. Select Veteran alone and note the balance of −8. Now switch to Police Officer at −4 and add Brave for another four points. You are back at −8. Both choices still require eight points in refunds before you can finish.</p><p>With Veteran you get Aiming 2 and Reloading 2. The Police Officer build has Aiming 4, Reloading 1 and Nimble 1. At the same price the officer gains two levels of Aiming and one of Nimble, while the veteran has one extra level of Reloading.</p>"
        },
        {
          "h": "Why Brave disappears",
          "body": "<p>Brave reduces the tendency to panic. Veteran already has Desensitized, which conflicts with Brave. If Brave is unavailable after you switch jobs, check the trait list before changing your points. More points cannot remove that conflict.</p><p>The descriptions of Desensitized vary by game version. Plan for much less panic around zombies and keep an exit open. A calm survivor can still be cut off.</p>"
        },
        {
          "h": "If eight points means too many drawbacks",
          "body": "<p>Try the same comparison with only four points refunded. Police Officer alone is at zero, while Veteran and Police Officer with Brave each remain four short. If you dislike the next drawback you would have to add, try the officer without Brave.</p>"
        }
      ],
      "verdict": "Pick Veteran for Desensitized and the extra Reloading level. For a survivor who usually avoids crowds, I would keep the cheaper Police Officer start and spend fewer points on panic control.",
      "sidebarTip": "Compare Veteran with Police Officer plus Brave first. Then remove Brave and decide whether keeping four points matters more.",
      "related": [
        {
          "label": "Compare Police Officer",
          "href": "/occupations/police-officer/"
        },
        {
          "label": "Review Brave and panic",
          "href": "/traits/brave/"
        },
        {
          "label": "Check your point balance",
          "href": "/traits/"
        },
        {
          "label": "Review the Aiming skill",
          "href": "/skills/aiming/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded occupations and trait selection. Panic advice is qualitative.",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "PinDrop · Build 42.23 game data",
          "note": "Veteran and Police Officer costs, skills, Veteran’s recipe, Brave cost, Desensitized conflict and point rules."
        },
        {
          "url": "https://projectzom.com/occupations/veteran.html",
          "label": "ProjectZom · Veteran",
          "note": "Build 42.21 cross-check for Veteran, Desensitized and the tarp chest rig recipe."
        },
        {
          "url": "https://projectzom.com/occupations/police-officer.html",
          "label": "ProjectZom · Police Officer",
          "note": "Build 42.21 comparison of the three starting skills and cost."
        },
        {
          "url": "https://projectzom.com/traits/desensitized.html",
          "label": "ProjectZom · Desensitized",
          "note": "Earlier Build 42 panic effect. No guarantee of immunity in every circumstance."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Veteran vs Police Officer in Project Zomboid | Desensitized and Brave",
        "description": "Compare Veteran with Police Officer plus Brave at the same eight-point cost. See the starting skills and why Veteran cannot take Brave."
      }
    },
    {
      "id": "police-officer",
      "name": "Police Officer",
      "beginnerFriendly": "Medium",
      "cost": "-4",
      "tone": "Police Officer starts four points short. You get four levels of Aiming, one of Reloading and one of Nimble. Decide which drawbacks you can manage before adding another skill.",
      "summary": "Take Police Officer for an early lead in Aiming. Veteran costs four more points and comes with Desensitized. If you mainly want spare points for traits, compare both with Custom Occupation.",
      "bonuses": [
        "Aiming +4",
        "Reloading +1",
        "Nimble +1"
      ],
      "sections": [
        {
          "h": "Why does the counter say −4?",
          "body": "<p>The number is your remaining balance. With no extra starting points or other traits, adding Hearty Appetite gives back four and brings you to zero. You can finish there if you are comfortable needing food more often. Try planning the return leg of a supply run before taking that trade.</p>"
        },
        {
          "h": "Can you fit Dextrous as well?",
          "body": "<p>Dextrous costs two points, so it takes that same build back to −2. High Thirst would restore two points. Now the build balances, but you have to plan for both hunger and thirst. If you keep running out of supplies on the way home, try dropping Dextrous and High Thirst together.</p>"
        },
        {
          "h": "Compare the same choices across jobs",
          "body": "<p>Keep just Hearty Appetite and switch jobs. Police Officer finishes at zero. Veteran starts at −8 and ends at −4, while Custom Occupation starts at +8 and ends at +12. Check which starting bonus you would actually miss before accepting another drawback.</p>"
        }
      ],
      "verdict": "My first test would be Police Officer with just Hearty Appetite. If keeping food in reserve is already the hardest part of your run, choose a cheaper start.",
      "sidebarTip": "Compare two jobs with the same traits. Switching from Police Officer to Veteran needs four more points.",
      "related": [
        {
          "label": "Check the next trait",
          "href": "/traits/"
        },
        {
          "label": "Plan your meal reserve",
          "href": "/traits/hearty-appetite/"
        },
        {
          "label": "Compare transfer times",
          "href": "/traits/dextrous/"
        },
        {
          "label": "Account for extra water",
          "href": "/traits/high-thirst/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded character creation",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "PinDrop · Build 42.23",
          "note": "Game data for costs, occupation bonuses, refunds and the minimum balance."
        },
        {
          "url": "https://pindrop.gg/project-zomboid/guides/best-occupations",
          "label": "PinDrop · Occupation comparison",
          "note": "Build 42.23 skill levels and Veteran comparison."
        },
        {
          "url": "https://projectzom.com/occupations/police-officer.html",
          "label": "ProjectZom · Police Officer",
          "note": "Build 42.21 cross-check for the same three skill levels and cost."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Police Officer in Project Zomboid 42.23 | Skills and point cost",
        "description": "Check the four-point Police Officer cost, compare Aiming, Reloading and Nimble bonuses and see which drawbacks cover Dextrous in Project Zomboid 42.23."
      }
    },
    {
      "cost": "0",
      "buildStatus": "PC Build 42.23 · Unmodded occupations with no extra starting points.",
      "lastUpdated": "2026-12-26",
      "id": "lumberjack",
      "name": "Lumberjack",
      "beginnerFriendly": "Medium",
      "tone": "Pick Lumberjack if you expect to spend time cutting trees. The job costs zero points and includes Ax-pert. For a building project, check who will handle the construction before you choose.",
      "summary": "Lumberjack gets two levels in Axe and one each in Strength and Maintenance. There is no starting Carpentry bonus. Bringing in wood and turning it into a finished structure are separate jobs.",
      "bonuses": [
        "Axe +2",
        "Strength +1",
        "Maintenance +1",
        "Ax-pert included"
      ],
      "sections": [
        {
          "h": "What Ax-pert adds",
          "body": "<p>Ax-pert speeds up axe swings and tree chopping. It comes with the job, so leave it out of your trait budget. The occupation also reduces muscle strain from felling trees and gives a small movement advantage in woodland.</p><p>If you have a long walk through town to reach the trees, count the return trip too. A faster cut may do little for a route where most of your time goes into getting the wood home.</p>"
        },
        {
          "h": "Plan a two-person build",
          "body": "<p>Imagine two survivors trying to finish a building project. One spends the morning gathering timber and the other waits at a recipe that asks for Carpentry. A second Lumberjack can help bring in wood. Neither gets a Carpentry head start.</p><p>Pair a Lumberjack with a Carpenter instead. The Carpenter starts with four Carpentry levels but needs to cover a two-point deficit on their own character. Check the recipe, tools and materials before deciding that another trip for wood will solve the delay.</p>"
        },
        {
          "h": "What you trade for more Axe skill",
          "body": "<p>Firefighter starts with one Axe level and Lumberjack with two. Both get the same Strength bonus and cost zero. Firefighter trades the extra Axe level and Maintenance bonus for a level each in Running and Fitness. If you have yet to decide where to settle, try choosing by the work you can do before you find an axe.</p>"
        }
      ],
      "verdict": "Choose Lumberjack when cutting and moving timber is a regular task. If the first problem is meeting a Carpentry requirement, start with the builder.",
      "sidebarTip": "Read the missing requirement in the crafting menu before collecting another load of wood.",
      "related": [
        {
          "label": "Compare the Firefighter start",
          "href": "/occupations/fire-officer/"
        },
        {
          "label": "Plan a Carpenter start",
          "href": "/occupations/carpenter/"
        },
        {
          "label": "Check building skills",
          "href": "/skills/carpentry/"
        },
        {
          "label": "Compare trait costs",
          "href": "/traits/"
        }
      ],
      "sources": [
        {
          "label": "PinDrop · Character planner",
          "url": "https://pindrop.gg/project-zomboid/traits",
          "note": "Axe, Strength, Maintenance, woodland movement, tree strain and occupation balances."
        },
        {
          "label": "ProjectZom · Lumberjack",
          "url": "https://projectzom.com/occupations/lumberjack.html",
          "note": "Starting skills and the included Ax-pert trait."
        },
        {
          "label": "ProjectZom · Ax-pert",
          "url": "https://projectzom.com/traits/ax-pert.html",
          "note": "Trait availability, swings and tree cutting."
        },
        {
          "label": "PinDrop · Axe",
          "url": "https://pindrop.gg/project-zomboid/skills/axe",
          "note": "Build 42.23 starting Axe levels for both jobs."
        },
        {
          "label": "PinDrop · Carpentry",
          "url": "https://pindrop.gg/project-zomboid/skills/carpentry",
          "note": "Carpenter starts with four Carpentry levels."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Lumberjack in Project Zomboid | Ax-pert and building roles",
        "description": "Check Lumberjack’s free Ax-pert trait, compare its skill bonuses with Firefighter and decide who should build when two survivors share the work."
      }
    },
    {
      "id": "mechanic",
      "name": "Mechanic",
      "beginnerFriendly": "Medium",
      "cost": "-4",
      "tone": "Pick Mechanic if you expect to keep several different vehicles running. You start with the repair knowledge for all three vehicle classes, even before you find a manual.",
      "summary": "The occupation costs four points. It includes Vehicle Knowledge and the Basic, Intermediate and Advanced Mechanics recipes. You still need compatible parts and the tools for the job.",
      "bonuses": [
        "Mechanics +4",
        "Welding +1",
        "Vehicle Knowledge",
        "Basic, Intermediate and Advanced Mechanics recipes"
      ],
      "sections": [
        {
          "h": "Sort a mixed garage by vehicle class",
          "body": "<p>Suppose your group runs a Chevalier Nyala and a Step Van. The Nyala takes standard tires and the Step Van takes heavy-duty tires. If both spares at home are standard, you have two options for the Nyala and none for the van. Label the storage crates by class and make a heavy-duty spare the next pickup.</p><p>A sports tire belongs in a third pile. Learning the advanced recipe gives you knowledge for that class. It cannot make a sports tire fit the van.</p>"
        },
        {
          "h": "The right spare still will not go on",
          "body": "<p>Open Vehicle Mechanics and check the selected wheel. A tire change needs Mechanics 1, a jack and a lug wrench. Your occupation covers the skill requirement. If a friend brought only a regular wrench, check the trunk for the lug wrench before sending someone to find a magazine.</p><p>Once the replacement is fitted, check its pressure. Take a tire pump along so you can add air before the trip home.</p>"
        },
        {
          "h": "What if the van has no key?",
          "body": "<p>A starting Mechanic already meets the Mechanics 2 requirement for hotwiring. With no other bonuses you still need one level of Electrical. If that van is your only way home on day one, compare Burglar before committing to a repair build.</p>"
        }
      ],
      "verdict": "Mechanic is my choice for a group sharing a garage. If the only job on your list is changing one tire, another survivor with Mechanics 1 and the right tools can do it.",
      "sidebarTip": "Count usable spares by class. Two standard tires still leave a heavy-duty van without a spare.",
      "related": [
        {
          "label": "Check the rest of the vehicle",
          "href": "/vehicles/vehicle-maintenance/"
        },
        {
          "label": "Plan Mechanics training",
          "href": "/skills/mechanics/"
        },
        {
          "label": "Compare Burglar",
          "href": "/occupations/burglar/"
        },
        {
          "label": "Check the hotwiring requirements",
          "href": "/vehicles/how-to-hotwire-cars/"
        }
      ],
      "buildStatus": "PC Build 42.23 occupations. Tire and repair examples use unmodded Build 42.21–42.22 references.",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "PinDrop · Build 42.23 game data",
          "note": "Occupation cost, listed skill bonuses, Vehicle Knowledge and starting recipes."
        },
        {
          "url": "https://projectzom.com/occupations/mechanic.html",
          "label": "ProjectZom · Mechanic",
          "note": "Build 42.21 cross-check for the profession bonuses and three recipes."
        },
        {
          "url": "https://projectzom.com/mechanics.html",
          "label": "ProjectZom · Vehicle classes",
          "note": "Class-specific manuals, the Mechanic’s starting knowledge and the Vehicle Mechanics screen."
        },
        {
          "url": "https://projectzom.com/tires.html",
          "label": "ProjectZom · Tires and wheels",
          "note": "Build 42.22 vehicle examples, class restrictions, tools, tire skill requirement and pressure checks."
        },
        {
          "url": "https://projectzom.com/hotwiring.html",
          "label": "ProjectZom · Car checks",
          "note": "Build 42.22 driver menu, key and seat conditions, skill requirements and vehicle condition checks."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Mechanic in Project Zomboid 42.23 | Skills, recipes and spare tires",
        "description": "See what the four-point Mechanic occupation includes, sort spares for a car and van, and check the missing skill for hotwiring."
      }
    },
    {
      "id": "engineer",
      "name": "Engineer",
      "beginnerFriendly": "Medium",
      "cost": "-4",
      "tone": "Choose Engineer for a mix of Electrical, Carpentry and Masonry. If you mainly want to run a generator, Electrician can do that too and costs two fewer points.",
      "summary": "Engineer starts four points short. Before taking a drawback to cover the cost, check whether you want the starting recipes or a higher Electrical level.",
      "bonuses": [
        "Electrical +1",
        "Carpentry +1",
        "Masonry +1"
      ],
      "sections": [
        {
          "h": "Which job should handle the generator?",
          "body": "<p>Both jobs can operate generators and start with the Generator Maintenance recipe. If your group already has someone covering construction, Electrician starts at Electrical 5. Engineer starts at 1, a gap of four levels. Choose Engineer if you will also be taking on woodwork and masonry.</p>"
        },
        {
          "h": "Check the recipe you actually want",
          "body": "<p>Suppose your first side project is an improvised flashlight. Both jobs start with that recipe. Now change the project to an improvised gas mask. Engineer starts with that recipe and the one for making a gas mask filter. For a makeshift radio, Electrician has the starting recipe instead.</p><p>Once you have picked the job, check the crafting menu for required parts and skills. Knowing the recipe is only the first check.</p>"
        },
        {
          "h": "Keep the same food drawback and switch jobs",
          "body": "<p>Try Hearty Appetite as your only trait with no extra starting points. It gives back four points but makes you need food more often. Engineer finishes at zero. Electrician starts at −2 and finishes with two points left, enough for Dextrous to speed up inventory transfers. If regular meals will be difficult, look for a different way to cover the cost.</p>"
        }
      ],
      "verdict": "If your plan starts and ends with powering the base, take Electrician. Pick Engineer when the building skills or the gas mask recipes will earn their place in your first few projects.",
      "sidebarTip": "Both jobs know Generator Maintenance. Check the next project on your list before spending the extra two points on Engineer.",
      "related": [
        {
          "label": "Estimate generator runtime",
          "href": "/skills/electrical/"
        },
        {
          "label": "Compare Carpenter",
          "href": "/occupations/carpenter/"
        },
        {
          "label": "Plan meals for Hearty Appetite",
          "href": "/traits/hearty-appetite/"
        },
        {
          "label": "Check the Dextrous trade",
          "href": "/traits/dextrous/"
        }
      ],
      "buildStatus": "PC Build 42.23 · Unmodded starting skills and recipe knowledge",
      "lastUpdated": "2026-12-26",
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "PinDrop · Build 42.23 game data",
          "note": "Engineer and Electrician costs, generator operation, starting recipes, skill levels, Hearty Appetite and Dextrous."
        },
        {
          "url": "https://projectzom.com/occupations/engineer.html",
          "label": "ProjectZom · Engineer",
          "note": "Build 42.21 cross-check for the four-point cost, three skill bonuses, mask, flashlight and generator recipes."
        },
        {
          "url": "https://projectzom.com/occupations/electrician.html",
          "label": "ProjectZom · Electrician",
          "note": "Build 42.21 cross-check for the two-point cost, Electrical bonus and radio, flashlight and generator recipes."
        },
        {
          "url": "https://pindrop.gg/project-zomboid/skills/electrical",
          "label": "PinDrop · Electrical",
          "note": "Starting Electrical levels and the distinction between knowing a recipe and meeting its skill requirement."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Engineer vs Electrician in Project Zomboid 42.23 | Cost and recipes",
        "description": "Compare generator access, starting recipes and Electrical levels for Engineer and Electrician. See how a four-point drawback changes both builds."
      }
    },
    {
      "id": "unemployed",
      "name": "Custom Occupation (Unemployed)",
      "beginnerFriendly": "High",
      "cost": "+8 available",
      "tone": "Looking for Unemployed? Choose Custom Occupation in the English character creator.",
      "summary": "Start with eight points in Build 42.23. Compare two ways to spend them without taking a negative trait.",
      "lastUpdated": "2026-12-18",
      "buildStatus": "Stable 42.23, unmodded PC with zero extra points",
      "seo": {
        "title": "Custom Occupation (Unemployed) | Project Zomboid Build 42.23",
        "description": "Find Unemployed under Custom Occupation. Compare two eight-point builds and check why a trait combination leaves you short in Project Zomboid 42.23."
      },
      "bonuses": [
        "Custom Occupation adds eight points to your trait budget.",
        "The game uses unemployed as its internal occupation ID."
      ],
      "sections": [
        {
          "h": "Two ways to spend eight points",
          "body": "<p><strong>For a physical start</strong>, pick Fit for six points and Fast Reader for two. Fit adds two levels of Fitness. Fast Reader cuts the time you spend reading books. You finish with 8 − 6 − 2 = 0 points.</p><p><strong>For a learning start</strong>, swap Fit for Fast Learner. It also costs six points and increases experience gains. Keep Fast Reader if you want the shorter reading time too. You spend the same eight points and give up the extra Fitness.</p>"
        },
        {
          "h": "Why can’t I take both six-point traits?",
          "body": "<p>Remove Fast Reader and try Fit plus Fast Learner. The balance is now 8 − 6 − 6 = −4. You need at least zero to proceed. If you want to avoid drawbacks, remove one of the two and leave the remaining two points unspent, or use them on a cheaper trait.</p><p>If your starting total differs, clear your trait choices and check the balance with Custom Occupation selected. Use that number in place of eight. A trait conflict is a separate problem. For example, Fast Reader and Slow Reader exclude each other even if the numbers balance.</p>"
        }
      ],
      "verdict": "I’d start with Fit if you want a guaranteed Fitness bonus. Choose Fast Learner instead if your priority is gaining experience. Both examples leave the character creator at zero points.",
      "related": [
        {
          "href": "/traits",
          "label": "Compare trait costs"
        },
        {
          "href": "/contact",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://pindrop.gg/project-zomboid/traits",
          "label": "PinDrop character planner",
          "note": "Build 42.23 prices, selection rules and effects."
        },
        {
          "url": "https://pzwiki.net/wiki/Custom_Occupation",
          "label": "PZwiki · Custom Occupation",
          "note": "English name and internal ID in 42.20.4."
        },
        {
          "url": "https://justgameguides.com/game/project-zomboid/traits",
          "label": "Just Game Guides · Traits",
          "note": "Earlier Build 42 trait prices and reading conflict."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone",
          "note": "Build 42.23 release."
        }
      ]
    }
  ]
});})();
