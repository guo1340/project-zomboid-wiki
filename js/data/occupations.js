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
      "id": "fire-officer",
      "name": "Fire Officer",
      "beginnerFriendly": "High",
      "cost": "0",
      "tone": "Fire Officer is one of the most forgiving combat occupations in the game. Faster movement and fitness bonuses cover up mistakes beginners do not even realise they are making.",
      "summary": "A combat-leaning occupation with movement and fitness bonuses that smooth over beginner errors.",
      "bonuses": [
        "Bonus to Axe skill",
        "Movement and fitness perks that improve combat survivability",
        "Strong synergy with the most common early-game weapons"
      ],
      "sections": [
        {
          "h": "Why It Works For Beginners",
          "body": "<p>The Fire Officer leans into the two things that actually keep new players alive: moving well and not running out of endurance. The Axe bonus aligns with the most accessible powerful melee weapons, so your damage output is high from the first fight.</p>"
        },
        {
          "h": "Long-Term Outlook",
          "body": "<p>Combat occupations like this one front-load their value. The bonuses matter most while you are still learning, then blend into the background as your own skills catch up. That is fine — surviving the learning curve is the whole point.</p>"
        }
      ],
      "verdict": "Repeatedly recommended by experienced players as a top-tier beginner occupation."
    },
    {
      "id": "burglar",
      "name": "Burglar",
      "beginnerFriendly": "High",
      "cost": "0",
      "tone": "Burglar is the cheat code for mobility. It lets you hotwire any car from the start without a single point in Electrical or Mechanics.",
      "summary": "The mobility occupation — hotwire vehicles immediately, with stealth and lock-handling perks on top.",
      "bonuses": [
        "Can hotwire vehicles without Electrical or Mechanical skill",
        "Bonus to Sneak and lightfoot-style stealth",
        "Better at dealing with locked doors and windows"
      ],
      "sections": [
        {
          "h": "The Hotwiring Advantage",
          "body": "<p>Normally, hotwiring a car requires investment in both Electrical and Mechanical skill. The Burglar skips that entirely. From the first minute of the run, every car with a healthy engine and fuel is potentially yours — and a working car changes the entire game.</p>"
        },
        {
          "h": "Stealth Viability",
          "body": "<p>The sneaking bonuses make Burglar a strong fit for a cautious, avoid-the-fight playstyle. Pair it with Keen Hearing and you route around hordes instead of grinding through them.</p>"
        },
        {
          "h": "Beginner Friendliness",
          "body": "<p>Because early mobility is one of the biggest survivability multipliers in the game, Burglar is extremely beginner-friendly. Get a car early, and escape stops being a gamble.</p>"
        }
      ],
      "verdict": "Considered one of the strongest occupations for mobility-focused and beginner runs precisely because it removes the hotwiring skill tax."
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
      "cost": "0",
      "tone": "Veteran trades raw skill bonuses for something rarer: a character who simply does not panic.",
      "summary": "A combat occupation built around panic immunity and firearm competence.",
      "bonuses": [
        "Greatly reduced or negated panic",
        "Bonuses to firearm-related skills",
        "Steady accuracy under pressure"
      ],
      "sections": [
        {
          "h": "The Panic Advantage",
          "body": "<p>Panic degrades accuracy and clutters the screen. A Veteran fights at full effectiveness while surrounded — which makes large fights, and firearm use specifically, far more reliable.</p>"
        },
        {
          "h": "Who It Suits",
          "body": "<p>Veteran rewards players who intend to use guns and face crowds deliberately. It is less beginner-oriented than Fire Officer or Burglar because it does not fix mobility or base-building — it fixes composure.</p>"
        }
      ],
      "verdict": "Strong for combat- and firearm-focused builds; less essential for cautious avoidance playstyles."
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
      "id": "lumberjack",
      "name": "Lumberjack",
      "beginnerFriendly": "Medium",
      "cost": "0",
      "tone": "Lumberjack is part combat occupation, part resource engine — the Axe bonus does double duty.",
      "summary": "Axe skill bonus plus carry-weight and outdoor benefits for a resource-gathering combat build.",
      "bonuses": [
        "Bonus to Axe skill",
        "Improved carry capacity and outdoor efficiency",
        "Strong at cutting wood for fuel and construction"
      ],
      "sections": [
        {
          "h": "Axes Do Everything",
          "body": "<p>The Axe is both a top-tier melee weapon and the tool for felling trees. A Lumberjack is therefore good at killing zombies <em>and</em> at producing the planks and firewood a long-term base needs.</p>"
        },
        {
          "h": "Wilderness Synergy",
          "body": "<p>With Build 42 pushing wilderness survival and crafting depth, a resource-oriented occupation like Lumberjack has aged well. Pair it with Outdoorsman for a self-sufficient rural build.</p>"
        }
      ],
      "verdict": "A solid hybrid pick for players who want combat capability and renewable resources in one package."
    },
    {
      "id": "mechanic",
      "name": "Mechanic",
      "beginnerFriendly": "Medium",
      "cost": "0",
      "tone": "Mechanic is the occupation that keeps your cars alive — and a dead car is a dead escape plan.",
      "summary": "Starts with a Mechanics bonus for repairing, maintaining and upgrading vehicles.",
      "bonuses": [
        "Head start in Mechanics",
        "Better vehicle repair, part swapping and maintenance"
      ],
      "sections": [
        {
          "h": "Why Vehicle Skill Matters",
          "body": "<p>Cars are storage, shelter and escape. Keeping one running means repairing engines, swapping parts and managing condition — all gated behind Mechanics. A Mechanic keeps the fleet healthy without a long grind.</p>"
        },
        {
          "h": "Pairing Note",
          "body": "<p>Mechanic does not let you hotwire on its own — that needs Electrical too, or the Burglar occupation. Plan your build accordingly if mobility from minute one is the goal.</p>"
        }
      ],
      "verdict": "Valuable for vehicle-centric runs; less impactful for players who barely drive."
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
