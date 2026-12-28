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
      "tone": "Before you carve your last Long Stick, decide which spear you want. A Wooden Spear and a Spear with Hunting Knife start with different recipes.",
      "seo": {
        "title": "Project Zomboid Spear | Carve a shaft or bind a knife?",
        "description": "Compare the Wooden Spear and Spear with Hunting Knife in Project Zomboid Build 42.23. Check recipes, reach, condition and the weight of a spare."
      },
      "sections": [
        {
          "heading": "Choose a recipe before using the stick",
          "paragraphs": [
            "For a Wooden Spear, look for Carve Spear. A Long Stick or Sapling supplies the wood and a sharp knife serves as the tool. Keep the knife for the next job.",
            "For a Spear with Hunting Knife, keep the shaft uncarved. Search the crafting menu for Bind Spear Head With Duct Tape and check that you can select the Hunting Knife as the head. If you already carved the stick into a Wooden Spear, set that weapon aside and look for another shaft."
          ]
        },
        {
          "heading": "What does the heavier spear buy you?",
          "paragraphs": [
            "Both use the Spear skill and take two hands. The Wooden Spear has a maximum attack range of 1.40 and the knife version reaches 1.48 in the game data. That gain of 0.08 gives you little extra room. Keep an open path behind you in case the first thrust leaves a zombie standing.",
            "The bigger difference is maximum condition. A Wooden Spear tops out at 5 and the knife version at 9. A used weapon can have less left. Check the actual bar before setting out and avoid treating those numbers as a count of attacks."
          ]
        },
        {
          "heading": "Packing a spare for the walk home",
          "paragraphs": [
            "Suppose you set aside 4 base weight units for spare weapons. Two Wooden Spears use all 4. One spear with a knife uses 3, leaving 1. Taking one of each costs 5, so you would go over by 1.",
            "I would take two wooden spares if I wanted a separate replacement for a friend. For a solo trip with a nearly full supply bag, I would take one sound knife spear. This comparison uses base weights before any equipment or container reductions."
          ]
        }
      ],
      "facts": [
        [
          "Grip",
          "Two-handed"
        ],
        [
          "Wooden Spear weight",
          "2"
        ],
        [
          "Knife spear weight",
          "3"
        ]
      ],
      "fieldNote": "Check the name of the finished item in the recipe preview before spending your last shaft.",
      "related": [
        {
          "label": "Keep a loose Hunting Knife?",
          "href": "/weapons/hunting-knife/"
        },
        {
          "label": "Compare melee weapons",
          "href": "/weapons/"
        },
        {
          "label": "Pack a Hand Axe",
          "href": "/weapons/hand-axe/"
        }
      ],
      "lastUpdated": "2026-12-28",
      "buildStatus": "Unmodded PC Build 42.23 item data. Recipe steps follow the Build 42.22 crafting reference.",
      "sources": [
        {
          "label": "PZ Mod Wiki · Wooden Spear",
          "url": "https://pzmodwiki.net/game/items/Base.SpearCrafted/",
          "note": "Vanilla 42.23.0 grip, reach, weight, condition and Carve Spear recipe."
        },
        {
          "label": "PZ Mod Wiki · Spear with Hunting Knife",
          "url": "https://pzmodwiki.net/game/items/Base.SpearHuntingKnife/",
          "note": "Vanilla 42.23.0 weapon properties and binding recipes."
        },
        {
          "label": "ProjectZom · Spears",
          "url": "https://projectzom.com/spears.html",
          "note": "Carving inputs, binding an uncarved shaft and limits of single-hit attacks."
        },
        {
          "label": "ProjectZom · Spear comparison",
          "url": "https://projectzom.com/items/spear-with-hunting-knife.html",
          "note": "Spear skill and both weapon rows."
        }
      ]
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
      "tone": "If you need to keep a bag in your other hand, take the Hand Axe or the Hatchet. Both use one hand. The Hatchet is lighter, so check the full item name before picking up a spare.",
      "bestSituations": "Keeping a hand free on a supply run",
      "sections": [
        {
          "heading": "Two small axes on a shelf",
          "paragraphs": [
            "The Hand Axe and Hatchet both use the Axe skill. They share a listed reach of 1.1 and a base damage range of 0.7 to 1.5. The Hand Axe weighs 2 and the Hatchet weighs 1.5.",
            "If both are in similar condition, I would pack the Hatchet. If the Hatchet is nearly broken, the extra half unit for a fresh Hand Axe may be worth it."
          ]
        },
        {
          "heading": "What fits on the return trip?",
          "paragraphs": [
            "Suppose your bag has 3.5 units of free capacity and you need to carry tools back to base. A Hand Axe and a Hatchet together fill the space exactly. A pair of Hand Axes weighs 4, which puts you half a unit over.",
            "If you have only 3 units free, two Hatchets fit. So does one Firefighter Axe. Check the bag’s own capacity before looking at the load on your survivor."
          ]
        },
        {
          "heading": "When to take the Firefighter Axe",
          "paragraphs": [
            "For a woodcutting trip with both hands available, I would take the Firefighter Axe. It is a two-handed tool with a tree damage value of 35, compared with 15 for the Hand Axe. Those are the game’s tree values. Use the separate weapon damage figures when comparing combat stats.",
            "If you are going to split up and both survivors need a tool, the pair of Hatchets gives you one each for the same total base weight as the Firefighter Axe."
          ]
        }
      ],
      "fieldNote": "Look at the full name and the condition bar. A spare Hand Axe needs half a unit more bag space than a Hatchet.",
      "facts": [
        [
          "Skill",
          "Axe"
        ],
        [
          "Hands",
          "One"
        ],
        [
          "Base weight",
          "2"
        ],
        [
          "Maximum condition",
          "10"
        ]
      ],
      "related": [
        {
          "label": "Check the Firefighter Axe",
          "href": "/weapons/axe/"
        },
        {
          "label": "Work out your carrying load",
          "href": "/skills/strength/"
        },
        {
          "label": "Compare all melee options",
          "href": "/weapons/"
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "Unmodded Project Zomboid on PC, Build 42.23. Comparisons use base item values.",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 weapons",
          "url": "https://pindrop.gg/project-zomboid/weapons",
          "note": "Axe table with weights, damage, reach, maximum condition and tree damage."
        },
        {
          "label": "ProjectZom · Hand Axe",
          "url": "https://projectzom.com/items/hand-axe.html",
          "note": "One-handed use, Axe skill and item values."
        },
        {
          "label": "ProjectZom · Hatchet",
          "url": "https://projectzom.com/items/hatchet.html",
          "note": "One-handed use and lighter weight."
        },
        {
          "label": "ProjectZom · Firefighter Axe",
          "url": "https://projectzom.com/items/firefighter-axe.html",
          "note": "Two-handed use, woodcutting and base weight."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Hand Axe | Hatchet or Firefighter Axe?",
        "description": "Compare three Project Zomboid axes for a supply run. See which leaves a hand free, what fits in your bag and when to bring the Firefighter Axe for wood."
      }
    },
    {
      "id": "machete",
      "name": "Machete",
      "weaponType": "melee",
      "class": "Blade",
      "tone": "For Long Blade, look for the item named Machete. The Machete Blade Knife belongs to Short Blade. Check the last word before you make room in your bag.",
      "bestSituations": "Choosing a one-handed Long Blade and checking its condition",
      "sections": [
        {
          "heading": "Read the full name",
          "paragraphs": [
            "The Machete takes one hand, weighs 2 and has a listed reach of 1.23. The smaller Machete Blade Knife weighs 1 and reaches 0.9. Choosing the full Machete adds 0.33 to the reach value and one unit to the base weight.",
            "A full-condition Machete has 13 condition points. The knife has 10. If you see a bar below the maximum, check the item name before you judge how much wear it has taken."
          ]
        },
        {
          "heading": "Why is sharpening unavailable?",
          "paragraphs": [
            "Check the sharpness and condition readings separately. The Machete can be sharpened with a Whetstone or an Improvised Whetstone. The recipe requires sharpness to be lower than condition. If they are equal, finding another stone will not solve the problem.",
            "A low condition reading needs a different decision. The standard tape and glue fixes available to a Hand Axe do not apply to the Machete. If yours is close to breaking, I would keep it at home until I had a spare."
          ]
        },
        {
          "heading": "Where to check for a spare",
          "paragraphs": [
            "If you are near a pawn shop, look in the cupboards. At an army surplus store, check the shelves. These are possible Machete locations in the game’s loot tables. You may need to search more than one shop.",
            "If you find two, compare their remaining condition before choosing one. With only 2 units of bag space left, you have room for a single Machete."
          ]
        }
      ],
      "fieldNote": "If you see “Blade Knife” at the end of the name, check Short Blade in the skills panel before comparing it with your Long Blade progress.",
      "facts": [
        [
          "Skill",
          "Long Blade"
        ],
        [
          "Hands",
          "One"
        ],
        [
          "Base weight",
          "2"
        ],
        [
          "Maximum condition",
          "13"
        ]
      ],
      "related": [
        {
          "label": "Compare another Short Blade",
          "href": "/weapons/hunting-knife/"
        },
        {
          "label": "Look up the Hand Axe",
          "href": "/weapons/hand-axe/"
        },
        {
          "label": "Browse all weapons",
          "href": "/weapons/"
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "Unmodded Project Zomboid on PC, Build 42.23. Comparisons use base item values.",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 weapons",
          "url": "https://pindrop.gg/project-zomboid/weapons",
          "note": "Long Blade and Short Blade categories, sharpness check, stone types and repair groups."
        },
        {
          "label": "ProjectZom · Machete",
          "url": "https://projectzom.com/items/machete.html",
          "note": "One-handed use, skill and condition."
        },
        {
          "label": "ProjectZom · Machete Blade Knife",
          "url": "https://projectzom.com/items/machete-blade-knife.html",
          "note": "Weight, condition and reach for the smaller item."
        },
        {
          "label": "PZ Mod Wiki · Machete",
          "url": "https://pzmodwiki.net/game/items/Base.Machete/",
          "note": "Build 42.23 sharpening flag and loot containers."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Machete | Check the blade before packing",
        "description": "Compare the Machete with the Machete Blade Knife in Project Zomboid, check why sharpening is unavailable and find a replacement in the loot tables."
      }
    },
    {
      "id": "hunting-knife",
      "name": "Hunting Knife",
      "weaponType": "melee",
      "class": "Blade",
      "tone": "A Hunting Knife uses Short Blade. A Spear with Hunting Knife uses Spear. If your survivor has been training Short Blade, read the entire item name before swapping weapons.",
      "bestSituations": "Saving space for loot and keeping one hand available",
      "sections": [
        {
          "heading": "Which one would you carry?",
          "paragraphs": [
            "Take the knife when you want one hand free. It weighs 1 and has a listed reach of 0.9. The spear takes both hands, weighs 3 and reaches 1.48. That buys 0.58 more listed reach at a cost of two extra units of base weight.",
            "For a survivor who already uses spears and has room for one, I would take the longer option. On a trip to collect supplies, the knife leaves more space for the return journey."
          ]
        },
        {
          "heading": "A spare for a teammate",
          "paragraphs": [
            "Say two survivors each want a knife and one person has to bring both back. With 3 units of free bag capacity, two knives use 2 and leave 1 free. A single spear fills all 3. If you need both a spear and a loose knife, clear one more unit first.",
            "Check the condition of each knife while you are sorting them. A new Hunting Knife has a maximum condition of 10. A spear with that knife has a maximum of 9. Those numbers alone cannot tell you how many attacks each will last."
          ]
        },
        {
          "heading": "Where to look for another knife",
          "paragraphs": [
            "Try shelves in a camping gear store or the display cases at a bait and tackle shop. Both appear in the Hunting Knife loot tables. A listed container can still be empty.",
            "If you find a knife on the shelves, check it before spending the rest of the day searching display cases. A usable spare may be all you came for."
          ]
        }
      ],
      "fieldNote": "If a teammate asks for a Hunting Knife, check whether they want a loose knife or the spear that includes its name.",
      "facts": [
        [
          "Skill",
          "Short Blade"
        ],
        [
          "Hands",
          "One"
        ],
        [
          "Base weight",
          "1"
        ],
        [
          "Maximum condition",
          "10"
        ]
      ],
      "related": [
        {
          "label": "Compare the Machete",
          "href": "/weapons/machete/"
        },
        {
          "label": "Check your load",
          "href": "/skills/strength/"
        },
        {
          "label": "Look up melee skills by weapon",
          "href": "/weapons/"
        }
      ],
      "lastUpdated": "2026-12-27",
      "buildStatus": "Unmodded Project Zomboid on PC, Build 42.23. Comparisons use base item values.",
      "sources": [
        {
          "label": "PinDrop · Build 42.23 weapons",
          "url": "https://pindrop.gg/project-zomboid/weapons",
          "note": "Short Blade and Spear tables, including reach, weight and maximum condition."
        },
        {
          "label": "ProjectZom · Hunting Knife",
          "url": "https://projectzom.com/items/hunting-knife.html",
          "note": "One-handed use and Short Blade values."
        },
        {
          "label": "ProjectZom · Spear with Hunting Knife",
          "url": "https://projectzom.com/items/spear-with-hunting-knife.html",
          "note": "Two-handed use, Spear skill and item values."
        },
        {
          "label": "PZ Mod Wiki · Hunting Knife",
          "url": "https://pzmodwiki.net/game/items/Base.HuntingKnife/",
          "note": "Vanilla 42.23 camping store shelves and fishing shop display cases."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release and version."
        }
      ],
      "seo": {
        "title": "Project Zomboid Hunting Knife | Knife or spear?",
        "description": "Compare the Hunting Knife and Spear with Hunting Knife in Project Zomboid. Check skill, reach and spare weight, then find places to look for a second knife."
      }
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
