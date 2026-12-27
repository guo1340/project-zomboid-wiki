/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "weaponDirectory": {
    "lastUpdated": "2026-12-27",
    "buildStatus": "Project Zomboid on PC, Build 42.23. This is a selection of guides. Each firearm guide can cover more than one model.",
    "sidebarTip": "If you have a spare magazine in your bag, check which model it fits before counting it in your supplies.",
    "sources": [
      {
        "label": "PinDrop · Build 42.23 equipment",
        "url": "https://pindrop.gg/project-zomboid/weapons",
        "note": "Weapon groups, tool uses, spear variants, bat upgrades, melee weights and firearm models."
      },
      {
        "label": "ProjectZom · Hand Axe",
        "url": "https://projectzom.com/items/hand-axe.html",
        "note": "One-handed use and weight compared with the Firefighter Axe."
      },
      {
        "label": "ProjectZom · Firefighter Axe",
        "url": "https://projectzom.com/items/firefighter-axe.html",
        "note": "Two-handed use and base weight."
      },
      {
        "label": "ProjectZom · Weapon tables",
        "url": "https://projectzom.com/weapons.html",
        "note": "Build 42 comparison of ammunition, magazines and sound radius."
      },
      {
        "label": "The Indie Stone · Build 42.23",
        "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
        "note": "PC release and version."
      }
    ],
    "choices": {
      "spear": "Compare two-handed crafted spears, such as a spear with a hunting knife.",
      "hand-axe": "Carry a one-handed axe with a base weight of 2.",
      "machete": "Use Long Blade with a one-handed weapon.",
      "hunting-knife": "Carry a Short Blade with a base weight of 1.",
      "pistol": "Compare M9 and M1911 magazines and noise.",
      "shotgun": "Compare the Double Barrel, JS-2000 and JS-3T.",
      "hunting-rifle": "Check the MSR788 and its four-round internal capacity."
    }
  },
  "weapons": [
    {
      "id": "crowbar",
      "name": "Crowbar",
      "weaponType": "melee",
      "class": "Long Blunt",
      "tone": "Try a locked door before a window if you want to keep the glass intact. A failed crowbar attempt can break the window.",
      "seo": {
        "title": "Crowbar guide for locked doors and windows | Project Zomboid"
      },
      "bestSituations": "Removing planks and forcing ordinary locked doors",
      "fieldNote": "Keep a second way out in mind before you risk your only crowbar.",
      "lastUpdated": "2026-12-17",
      "buildStatus": "Stable 42.23 · Base game",
      "facts": [
        [
          "Base weight",
          "2"
        ],
        [
          "Base damage",
          "0.6–1.15"
        ],
        [
          "Max condition",
          "15"
        ],
        [
          "Weapon grip",
          "Two-handed"
        ]
      ],
      "sections": [
        {
          "heading": "How to get the Force option",
          "paragraphs": [
            "Carry a crowbar, move within reach and right-click the locked door or window. Choose Force when you’re ready. The character keeps trying until you cancel, the attempt succeeds or fails, or the entrance or tool breaks.",
            "If Force is missing, check the entrance before looking for another crowbar. Unlocked doors don’t need forcing. A barricade blocks the action, so pry off any planks first. Security doors and prison cell doors are excluded. Ordinary locked garage doors are eligible."
          ]
        },
        {
          "heading": "Which entrance would you try?",
          "paragraphs": [
            "Imagine a garage with a locked roll-up door, a boarded-up locked window and a security door. Only the garage door is a candidate right away. Removing the boards would give you a second option if the window is still locked.",
            "I’d try the garage door first. After a failed attempt you can retry an intact door. A failed window attempt breaks the glass. Check the crowbar before trying again because a failure can damage it and the base-game tool cannot be repaired."
          ]
        },
        {
          "heading": "Where to look for a spare",
          "paragraphs": [
            "Check tool-store shelves or a fire station garage if either is on your route. Both appear in the loot tables for Base.Crowbar. A listed location is a lead, never a guaranteed find.",
            "The item’s maximum condition is 15. Treat that as the upper limit on the condition bar. It gives you no fixed number of swings or forced entries."
          ]
        }
      ],
      "related": [
        {
          "href": "/weapons/axe/",
          "label": "Firefighter Axe"
        },
        {
          "href": "/weapons/baseball-bat/",
          "label": "Baseball Bat"
        },
        {
          "href": "/contact/",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://pzwiki.net/wiki/Crowbar",
          "label": "PZwiki · Crowbar",
          "note": "42.23.0 guide to Force, failed attempts, barricades, weapon class and repair limits."
        },
        {
          "url": "https://pzmodwiki.net/game/items/Base.Crowbar/",
          "label": "PZ Mod Wiki · Crowbar",
          "note": "42.23.0 base-game item values and loot tables."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/10/moving-on-up-42-22-pre-release/",
          "label": "The Indie Stone · 42.22 preview",
          "note": "Original announcement of the right-click action and excluded doors. The current guide above covers the detailed outcomes."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release announcement."
        }
      ]
    },
    {
      "id": "axe",
      "name": "Firefighter Axe",
      "weaponType": "melee",
      "class": "Axe",
      "tone": "Choose the Firefighter Axe for a trip that combines clearing trees and taking down barricades. For a lighter tree-cutting kit, take a Hatchet.",
      "seo": {
        "title": "Firefighter Axe, Hatchet or Wood Axe? | Project Zomboid"
      },
      "bestSituations": "Chopping trees and removing barricades on the same trip",
      "fieldNote": "Check your inventory for Firefighter Axe. Older guides may call the same item Axe.",
      "lastUpdated": "2026-12-17",
      "buildStatus": "Stable 42.23 · Base game",
      "facts": [
        [
          "Base weight",
          "3"
        ],
        [
          "Base damage",
          "0.8–2"
        ],
        [
          "Max condition",
          "13"
        ],
        [
          "Weapon grip",
          "Two-handed"
        ]
      ],
      "sections": [
        {
          "heading": "Which axe did you find?",
          "paragraphs": [
            "The item older guides call Axe is now the Firefighter Axe. Its item ID is still Base.Axe. Look for it in a fire station garage or on the equipment room shelves. Both appear in the loot tables, so check nearby stations without counting on a drop."
          ]
        },
        {
          "heading": "Pick a tool for the route",
          "paragraphs": [
            "Firefighter Axe (Base.Axe) weighs 3 in the item data. It can chop trees, cut plants and remove barricades. Pack it if you need one tool for an overgrown approach and a boarded entrance.",
            "Hatchet (Base.HandAxe) weighs 1.5 and also cuts plants and chops trees. For a supply run where clearing a tree is the only planned axe job, I’d leave the heavier tool at home.",
            "Wood Axe (Base.WoodAxe) weighs 3 and requires both hands. It can chop trees and cut plants. If you need a hand free, set the Wood Axe aside. All three tools can be sharpened."
          ]
        },
        {
          "heading": "A packing example",
          "paragraphs": [
            "Suppose you budget 4 units of base item weight for axes. A Firefighter Axe leaves 1 unit. Adding a Hatchet brings the pair to 4.5, half a unit over budget. Switching to the Hatchet alone leaves 2.5 units.",
            "That example adds the listed item weights before any equipment or container effects. Check your inventory after packing. The base damage range also describes the item alone, so don’t plan a fight around a guaranteed number of hits."
          ]
        }
      ],
      "related": [
        {
          "href": "/weapons/crowbar/",
          "label": "Crowbar"
        },
        {
          "href": "/weapons/baseball-bat/",
          "label": "Baseball Bat"
        },
        {
          "href": "/contact/",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://pzmodwiki.net/game/items/Base.Axe/",
          "label": "PZ Mod Wiki · Firefighter Axe",
          "note": "42.23.0 item values, uses, sharpening and fire station loot tables."
        },
        {
          "url": "https://pzmodwiki.net/game/items/Base.HandAxe/",
          "label": "PZ Mod Wiki · Hatchet",
          "note": "42.23.0 weight, item ID and cutting tasks."
        },
        {
          "url": "https://pzmodwiki.net/game/items/Base.WoodAxe/",
          "label": "PZ Mod Wiki · Wood Axe",
          "note": "42.23.0 weight, cutting tasks and requirement for both hands."
        },
        {
          "url": "https://pzwiki.net/wiki/Firefighter_Axe",
          "label": "PZwiki · Firefighter Axe",
          "note": "Older guide used for the Build 42 name change and Axe skill. Current values come from the item records above."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release announcement."
        }
      ]
    },
    {
      "id": "spear",
      "name": "Spear",
      "weaponType": "melee",
      "class": "Spear",
      "tone": "Spears are terrifyingly efficient once you understand spacing. They are also one of the easiest ways to get overconfident and die.",
      "overview": "A reach weapon capable of instant-kill attacks on properly positioned zombies. High skill ceiling, high reward.",
      "durability": "Poor to moderate — many spears, especially crafted ones, break quickly. Carry spares.",
      "damage": "Very high, with access to instant-kill attacks when a zombie is lined up correctly.",
      "noise": "Low as a melee weapon.",
      "endurance": "Reasonable for the damage output, though spamming attacks still tires you.",
      "multiTarget": "Weak. The spear is a precise single-target tool, not a crowd weapon.",
      "repairability": "Limited; the fragility is the trade-off for the kill power. Treat spears as semi-disposable.",
      "skillSynergies": [
        "strength",
        "fitness"
      ],
      "bestSituations": "Controlled fights with room to space zombies out; experienced players who respect the weapon.",
      "worstSituations": "Tight crowds and panic situations — the spacing requirement collapses and so does the spear."
    },
    {
      "id": "baseball-bat",
      "name": "Baseball Bat",
      "weaponType": "melee",
      "class": "Long Blunt",
      "tone": "Carpentry 2 meets the crafting requirement for a can-reinforced Baseball Bat. You also need to know the recipe and have the right materials.",
      "seo": {
        "title": "How to reinforce a Baseball Bat with cans | Project Zomboid"
      },
      "bestSituations": "A Long Blunt weapon you can reinforce with cans",
      "fieldNote": "If the can recipe is missing, check whether your character has learned it before collecting more screws.",
      "lastUpdated": "2026-12-17",
      "buildStatus": "Stable 42.23 · Base game",
      "facts": [
        [
          "Base weight",
          "2"
        ],
        [
          "Base damage",
          "0.8–1.1"
        ],
        [
          "Max condition",
          "15"
        ],
        [
          "Weapon grip",
          "Two-handed"
        ]
      ],
      "sections": [
        {
          "heading": "Is the upgrade worth a stop?",
          "paragraphs": [
            "For a plain Baseball Bat (Base.BaseballBat), try sporting goods stores or baseball equipment storage. These locations can roll a bat. Check what you have before making a second trip for parts.",
            "The can-reinforced version raises maximum condition from 15 to 20 and shifts base damage from 0.8–1.1 to 0.9–1.2. Both bats have a listed weight of 2 and maximum range of 1.25. I’d upgrade for the higher condition limit. The extra 5 points don’t guarantee five more swings."
          ]
        },
        {
          "heading": "Check the recipe before collecting parts",
          "paragraphs": [
            "Look for Can-Reinforce Long Weapon. You need Carpentry 2 to craft it. Automatic learning happens at Carpentry 4 or Long Blunt 5. A character who learns it through Long Blunt still needs Carpentry 2 to make the bat.",
            "For the plain bat route, set aside 1 Baseball Bat, 3 eligible tin cans and 3 screws. Add 3 rags, 3 denim strips or 3 leather strips. Bring a screwdriver. Check the crafting panel for accepted items and the work surface. The 42.23.0 recipe data lists a chopping block."
          ]
        },
        {
          "heading": "Enough for two bats?",
          "paragraphs": [
            "With 2 plain bats, 6 suitable cans, 6 rags and 5 screws, you have materials for one upgrade. The first uses 3 screws, leaving 2. Bring back 1 more screw for the second bat if you still have a working screwdriver and a suitable workstation."
          ]
        }
      ],
      "related": [
        {
          "href": "/weapons/crowbar/",
          "label": "Crowbar"
        },
        {
          "href": "/weapons/axe/",
          "label": "Firefighter Axe"
        },
        {
          "href": "/contact/",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "url": "https://pzmodwiki.net/game/recipes/Base.CanReinforceLongWeapon/",
          "label": "PZ Mod Wiki · Can-Reinforce Long Weapon",
          "note": "42.23.0 recipe inputs, learning thresholds, crafting skill and listed workstation."
        },
        {
          "url": "https://pzmodwiki.net/game/items/Base.BaseballBat/",
          "label": "PZ Mod Wiki · Baseball Bat",
          "note": "42.23.0 plain item values and loot tables."
        },
        {
          "url": "https://pzmodwiki.net/game/items/Base.BaseballBat_Can/",
          "label": "PZ Mod Wiki · Can-Reinforced Bat",
          "note": "42.23.0 upgraded item values."
        },
        {
          "url": "https://pzwiki.net/wiki/Baseball_Bat",
          "label": "PZwiki · Baseball Bat",
          "note": "42.22.2 guide used for the Long Blunt skill name. It uses the broader term “crafting surface”, so confirm the workstation in your build."
        },
        {
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release announcement."
        }
      ]
    },
    {
      "id": "hand-axe",
      "name": "Hand Axe",
      "weaponType": "melee",
      "class": "Axe",
      "tone": "The Hand Axe is the axe you can actually afford to swing all day.",
      "overview": "A short axe that delivers strong damage at a far lower endurance cost than a full-size axe.",
      "durability": "Good. It holds up well and is a dependable mid-term weapon.",
      "damage": "High for its weight class — not full-axe burst, but well above most short weapons.",
      "noise": "Low as a melee weapon.",
      "endurance": "Efficient. This is the headline feature — strong damage without the exhaustion tax of a long axe.",
      "multiTarget": "Modest. It is a single-target tool that happens to be very stamina-friendly.",
      "repairability": "Repairable and reasonably common.",
      "skillSynergies": [
        "strength",
        "fitness"
      ],
      "bestSituations": "Players who want axe-class damage without exhaustion deaths; sustained day-to-day clearing.",
      "worstSituations": "Large crowds where reach and knockback matter more than per-hit damage."
    },
    {
      "id": "machete",
      "name": "Machete",
      "weaponType": "melee",
      "class": "Blade",
      "tone": "The Machete is the all-rounder veterans reach for when they want one weapon that does everything well.",
      "overview": "A long blade with strong damage, good durability and solid handling — one of the best-balanced melee weapons in the game.",
      "durability": "Good. Better than most blades and dependable across a long run.",
      "damage": "High. It kills quickly without the extreme endurance cost of an axe.",
      "noise": "Low as a melee weapon.",
      "endurance": "Efficient relative to its damage — a key reason it is so highly rated.",
      "multiTarget": "Good with multi-hit; the long blade handles small groups capably.",
      "repairability": "Repairable, though machetes are rarer loot than crowbars or bats.",
      "skillSynergies": [
        "strength",
        "fitness"
      ],
      "bestSituations": "Players who want a single reliable weapon for nearly every situation.",
      "worstSituations": "There are few — its main weakness is simply that it is harder to find than common weapons."
    },
    {
      "id": "hunting-knife",
      "name": "Hunting Knife",
      "weaponType": "melee",
      "class": "Blade",
      "tone": "The Hunting Knife is a finisher, not a fighter — devastating from stealth, fragile in a brawl.",
      "overview": "A short blade with powerful instant-kill potential against unaware or downed zombies.",
      "durability": "Poor. Knives break quickly under sustained use — carry several.",
      "damage": "Low in a stand-up fight; extremely high as a stealth or finishing attack.",
      "noise": "Low as a melee weapon.",
      "endurance": "Very efficient — light and quick to swing.",
      "multiTarget": "Effectively none. This is a strict single-target tool.",
      "repairability": "Poor; treat hunting knives as consumables and keep spares.",
      "skillSynergies": [
        "strength"
      ],
      "bestSituations": "Stealth kills, finishing downed zombies, conserving endurance on isolated targets.",
      "worstSituations": "Open fights against multiple standing zombies — the knife will break and leave you exposed."
    },
    {
      "id": "pistol",
      "name": "M9 and M1911 Pistols",
      "weaponType": "ranged",
      "class": "Firearm",
      "tone": "Found a pistol in a locker and a box of ammo in the next room? Check the model before you carry both home. An M9 takes 9x19mm rounds. An M1911 takes .45 ACP.",
      "bestSituations": "Matching a pistol with its magazines and ammo",
      "sections": [
        {
          "heading": "Which magazine belongs in the bag?",
          "paragraphs": [
            "The M9 uses a 15-round magazine. The M1911 uses a seven-round magazine. If your survivor has an M9, a box of 9x19mm and only an M1911 magazine, the missing item is an M9 magazine. A second box of the same ammo leaves you with the same problem.",
            "At home, sort each model with its own magazines. Leave the loose rounds in a separate stack so you can count how much is already in magazines."
          ]
        },
        {
          "heading": "One box and three empty magazines",
          "paragraphs": [
            "Suppose you find one box of 50 rounds for each pistol. You also have three empty magazines for each model. Count just the magazines and the boxes, leaving the pistols out of the total.",
            "Three M9 magazines hold 45 rounds, leaving five loose. Three M1911 magazines hold 21 rounds, leaving 29 loose. If you are sharing the M1911 supplies with another survivor, those 29 rounds can fill four more magazines with one round left over.",
            "If you find a fourth empty M9 magazine, only five rounds remain for it. That leaves ten spaces. Check which item you need before making another trip."
          ]
        },
        {
          "heading": "Which pistol would you take?",
          "paragraphs": [
            "If you have both sets of supplies, the M9 gives you more rounds in the same number of magazines. If you want the lower noise value, the M1911 has a base sound radius of 70 tiles compared with 100 for the M9. Both pistols have the same listed weight of 1.5 before you count supplies.",
            "When a quiet return matters, I would leave both in the locker. A smaller sound radius still leaves room for nearby zombies to hear the shot."
          ]
        }
      ],
      "fieldNote": "If you are sharing a loot list, write down the model, the number of magazines and the number of loose rounds separately.",
      "facts": [
        [
          "M9",
          "9x19mm"
        ],
        [
          "M9 magazine",
          "15 rounds"
        ],
        [
          "M1911",
          ".45 ACP"
        ],
        [
          "M1911 magazine",
          "7 rounds"
        ]
      ],
      "related": [
        {
          "label": "Check your Aiming level",
          "href": "/skills/aiming/"
        },
        {
          "label": "Compare shotgun noise",
          "href": "/weapons/shotgun/"
        },
        {
          "label": "Browse the weapon list",
          "href": "/weapons/"
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "Unmodded Project Zomboid on PC, Build 42.23. Values use the base items and default firearm noise setting.",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 weapons",
          "url": "https://pindrop.gg/project-zomboid/weapons",
          "note": "Firearms table, ammunition, capacity, weight, pellet counts and noise values."
        },
        {
          "label": "ProjectZom · Weapon tables",
          "url": "https://projectzom.com/weapons.html",
          "note": "Build 42 comparison of ammunition, magazines and sound radius."
        },
        {
          "label": "ProjectZom · M9",
          "url": "https://projectzom.com/items/m9-pistol.html",
          "note": "M9 cartridge and magazine size."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid pistols | M9 and M1911 magazines",
        "description": "Sort M9 and M1911 magazines, count what fits from a box of ammo and compare noise values for two pistols in Project Zomboid Build 42.23."
      }
    },
    {
      "id": "shotgun",
      "name": "Shotguns",
      "weaponType": "ranged",
      "class": "Firearm",
      "tone": "If your survivor finds a JS-2000 and a JS-3T Tactical Shotgun, check the shell count before taking the heavier one. With five shells or fewer, either has room for the lot.",
      "bestSituations": "Comparing shell capacity, weight and noise",
      "sections": [
        {
          "heading": "Which one fits the shells you have?",
          "paragraphs": [
            "All three full-length models use 12 gauge shells and take both hands. They hold shells internally. The Double Barrel holds two, the JS-2000 five and the JS-3T seven. These are the listed capacities for the unmodified items.",
            "With six shells and an empty shotgun, the Double Barrel leaves four loose and the JS-2000 leaves one. The JS-3T fits all six with room for one more. With eight shells, even the JS-3T leaves one loose."
          ]
        },
        {
          "heading": "What the extra capacity costs",
          "paragraphs": [
            "The JS-2000 and Double Barrel each have a base weight of 4. The JS-3T weighs 4.5. If you count only the gun, moving from the JS-2000 to the JS-3T costs half a unit of weight for two more shell spaces.",
            "For a supply run with only five shells I would keep the JS-2000 and leave the extra weight for loot. With six or seven shells and plenty of free space I would consider the JS-3T. Check the load on your survivor after adding the shells and other gear."
          ]
        },
        {
          "heading": "Will a different shotgun make less noise?",
          "paragraphs": [
            "All three have a base sound radius of 200 tiles. Switching from the JS-3T to the Double Barrel changes the capacity while leaving this value alone. If your server uses different noise settings, check the Firearm Noise Multiplier.",
            "Each shell produces nine pellets in the game. That figure counts projectiles. It cannot tell you how many zombies will be hit. If your goal is to avoid drawing attention while you loot, compare the melee options before you leave."
          ]
        }
      ],
      "fieldNote": "Count the loose shells in your inventory separately from the ones already inside the shotgun.",
      "facts": [
        [
          "Double Barrel",
          "2 shells"
        ],
        [
          "JS-2000",
          "5 shells"
        ],
        [
          "JS-3T Tactical",
          "7 shells"
        ],
        [
          "Base sound radius",
          "200 tiles"
        ]
      ],
      "related": [
        {
          "label": "Compare pistol magazines",
          "href": "/weapons/pistol/"
        },
        {
          "label": "Look up Aiming books",
          "href": "/skills/aiming/"
        },
        {
          "label": "Compare melee options",
          "href": "/weapons/"
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "Unmodded Project Zomboid on PC, Build 42.23. Values use the base items and default firearm noise setting.",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 weapons",
          "url": "https://pindrop.gg/project-zomboid/weapons",
          "note": "Firearms table, ammunition, capacity, weight, pellet counts and noise values."
        },
        {
          "label": "ProjectZom · Shotguns",
          "url": "https://projectzom.com/shotguns.html",
          "note": "Full-length models, internal shell counts, two-handed use and the Firearm Noise Multiplier."
        },
        {
          "label": "ProjectZom · Weapon tables",
          "url": "https://projectzom.com/weapons.html",
          "note": "Build 42 comparison of ammunition, magazines and sound radius."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid shotguns | JS-2000, JS-3T and Double Barrel",
        "description": "Compare three full-length shotguns in Project Zomboid Build 42.23. See how many shells fit, what each weighs and why changing models will not lower the sound radius."
      }
    },
    {
      "id": "hunting-rifle",
      "name": "MSR788 Rifle (Hunting Rifle)",
      "weaponType": "ranged",
      "class": "Firearm",
      "tone": "Look for MSR788 Rifle in the inventory. HuntingRifle is part of the game’s internal item ID. A guide that sends you looking for a separate MSR788 magazine is using different game data.",
      "bestSituations": "Comparing hunting options and checking range",
      "facts": [
        [
          "Item ID",
          "Base.HuntingRifle"
        ],
        [
          "Capacity",
          "4 rounds"
        ],
        [
          "Maximum range",
          "40 squares"
        ],
        [
          "Sound radius",
          "170"
        ]
      ],
      "sections": [
        {
          "heading": "Why do older guides say three rounds?",
          "paragraphs": [
            "An older PZwiki entry describes a three-round magazine. The unmodded Build 42.23 item record lists a capacity of four and a reload type of boltactionnomag. You can cross the separate magazine off your shopping list for this version.",
            "Suppose you find a rifle in your stash and a friend offers to search another town for its magazine. Check the name and the save’s version before they leave. If your server changes the item through a mod, use its own description."
          ]
        },
        {
          "heading": "Which containers are worth checking?",
          "paragraphs": [
            "At a hunting supply store, check the display cases and lockers. At a pawn shop, try the display case in the shop and the shelves in the back office. The game lists the MSR788 in loot tables for those containers. Any particular store can come up empty.",
            "If you already searched the pawn shop counter, the back office is still worth a look. Its shelves draw from a different table. I’d check there before making a special trip to the next town."
          ]
        },
        {
          "heading": "What do 40 and 170 mean?",
          "paragraphs": [
            "The game gives the MSR788 a maximum range of 40 squares. Its sound radius is 170. Only the first figure describes the range of the weapon, and it gives no guarantee of a hit.",
            "If you already have an MSR700, its range is 30 squares. For a hunting trip, I’d spend the time learning to read tracks before making a detour for those ten extra squares. A wounded deer can run on, so look for a blood trail before abandoning the search."
          ]
        }
      ],
      "fieldNote": "If someone in your group asks for the hunting rifle, put MSR788 on the shared loot list. MSR700 is a different item.",
      "related": [
        {
          "label": "Read deer tracks and plan the return trip",
          "href": "/build42/animals-hunting/"
        },
        {
          "label": "Compare other weapons",
          "href": "/weapons/"
        },
        {
          "label": "Report a correction",
          "href": "/contact/"
        }
      ],
      "sources": [
        {
          "label": "PZ Mod Wiki · Vanilla 42.23.0",
          "url": "https://pzmodwiki.net/game/items/Base.HuntingRifle/",
          "note": "MSR788 display name, item ID, capacity, reload type, range, sound radius and container tables."
        },
        {
          "label": "PinDrop · Firearms",
          "url": "https://pindrop.gg/project-zomboid/guides/best-guns",
          "note": "Build 42.23 item scripts confirm the four-round capacity and maximum range of 40."
        },
        {
          "label": "PinDrop · Hunting",
          "url": "https://pindrop.gg/project-zomboid/guides/hunting",
          "note": "MSR700 and MSR788 range comparison, fleeing deer and blood trails."
        },
        {
          "label": "PZwiki · Earlier magazine advice",
          "url": "https://pzwiki.net/wiki/MSR788_Rifle",
          "note": "The older entry describes a separate three-round magazine. Use the 42.23 data above for this build."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Release and mod compatibility notes."
        }
      ],
      "lastUpdated": "2026-12-26",
      "buildStatus": "Unmodded PC Build 42.23 · English item names",
      "seo": {
        "title": "MSR788 Hunting Rifle in Project Zomboid 42.23 | Loot and capacity",
        "description": "Find the MSR788 Rifle in Project Zomboid, check whether you need a separate magazine and distinguish its range from its sound radius in Build 42.23."
      }
    }
  ]
});})();
