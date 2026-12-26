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
      "cost": "0",
      "tone": "Carpenter is the base-builder pick — it makes the single most important survival skill cheaper to develop.",
      "summary": "Starts with a Carpentry bonus, accelerating barricades, walls and base construction.",
      "bonuses": [
        "Significant head start in Carpentry",
        "Faster, stronger early barricades and base building"
      ],
      "sections": [
        {
          "h": "Why Carpentry First",
          "body": "<p>Carpentry underpins base defence. Barricades, walls, stairs and rain collectors all run through it. Starting with the skill means your first base is genuinely defensible instead of theoretically defensible.</p>"
        },
        {
          "h": "Long-Term Outlook",
          "body": "<p>Carpentry never stops being useful — base expansion, repairs and furniture all draw on it. A Carpenter front-loads that value and keeps benefiting from it for the entire run.</p>"
        }
      ],
      "verdict": "A reliable, low-risk pick that experienced base-builders rate highly."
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
      "cost": "0",
      "tone": "Engineer is the explosives-and-electronics specialist — niche, but unmatched in its niche.",
      "summary": "Bonuses to Electrical and the knowledge to craft traps and explosive devices.",
      "bonuses": [
        "Bonus to Electrical skill",
        "Access to crafting traps and explosive devices",
        "Synergy with generators and hotwiring (with Mechanics)"
      ],
      "sections": [
        {
          "h": "Electrical As A Foundation",
          "body": "<p>Electrical underpins generators, hotwiring and advanced crafting. An Engineer gets a head start on the skill that keeps the lights and freezers on after the grid fails.</p>"
        },
        {
          "h": "Traps And Crowd Control",
          "body": "<p>The crafting knowledge lets an Engineer build noise traps and explosives to thin hordes without melee — a genuinely different way to handle large groups, and one that shines in base defence.</p>"
        }
      ],
      "verdict": "A specialist pick that rewards players who want generators, traps and a tech-heavy base."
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
