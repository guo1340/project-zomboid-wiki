/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "build42": [
    {
      "id": "build-42-overview",
      "name": "Build 42 Overview",
      "intro": "Build 41 saves cannot load in Build 42. For an unmodded 42.22 world, make a separate backup before opening it in 42.23. Check mods separately.",
      "sections": [
        {
          "h": "My Steam game updated but I was playing Build 41",
          "body": "<p>Keep the Build 41 world separate. The old legacy41 option was removed. To finish that run, open the <a href=\"https://projectzomboid.com/blog/news/2026/12/update-on-build-41-and-back-up-betas/\">developer's branch instructions</a>. In Steam's Game Versions &amp; Betas, use the published code under Private Versions, choose Check Code and look for <strong>legacy41backup</strong>. This temporary branch runs the previous Build 41 version.</p><p>If you want the new crafting systems instead, start a separate Build 42 game. Keep the older save for the character you were already playing.</p>"
        },
        {
          "h": "I have a 42.22 save and want to keep my base",
          "body": "<p>The developers tested unmodded 42.22 saves in 42.23. The game makes a backup on first load of an older save. Keep your own copy before that first load so you know which version it came from.</p><p>There is no 42.22 backup branch for this release. If your base uses a mod that still needs an update, a spare save file alone cannot give you the old game version. Check the mod author's compatibility notes first. On a shared world, have the host confirm the version and mod list before everyone switches.</p>"
        },
        {
          "h": "What should I check once I am back in the world?",
          "body": "<p>If you run a generator, disconnect unused fridges and freezers in 42.23 and keep the stocked ones connected. Take fresh readings after you change the load. If you were about to carve a spear, review the inputs again. This update removed the Rake from Carve Spear recipes.</p>"
        }
      ],
      "lastUpdated": "2026-12-21",
      "sources": [
        "build4223",
        {
          "label": "The Indie Stone · Build 41 and backup branches",
          "url": "https://projectzomboid.com/blog/news/2026/12/update-on-build-41-and-back-up-betas/",
          "note": "Steam branch access and the Build 41 save restriction."
        },
        {
          "label": "The Indie Stone · Build 42.20 features",
          "url": "https://projectzomboid.com/blog/features-overview-build-42-20/",
          "note": "Recipe search, input selection, workstations and weapon parts."
        }
      ],
      "seo": {
        "title": "Project Zomboid Build 42.23 | Can You Load an Older Save?",
        "description": "Build 41 saves cannot load in Build 42. For an unmodded 42.22 world, make a separate backup before opening it in 42.23. Check mods separately."
      },
      "fieldNote": "Write down the version of the world and the version of the game before you change branches. A copy of a save and a copy of the game solve different problems.",
      "sidebarTip": "If Steam updated while you were away, check the save version first.",
      "buildStatus": "PC, Build 42.23 stable on 14 December 2026. The Build 41 instructions apply to Steam.",
      "related": [
        {
          "label": "Check generator runtime",
          "href": "/skills/electrical/#generator"
        },
        {
          "label": "Find an alternative crafting input",
          "href": "/build42/crafting-overhaul/"
        },
        {
          "label": "Track deer and plan the return trip",
          "href": "/build42/animals-hunting/"
        }
      ]
    },
    {
      "id": "animals-hunting",
      "name": "Animals & Hunting",
      "intro": "Read deer tracks in Search mode, decide whether to carry a carcass back to a butcher hook and check freezer power before another trip.",
      "sections": [
        {
          "h": "Follow the direction of travel",
          "body": "<p>Look for large-animal paths in the countryside. If you play Custom Sandbox, check Animal Paths Chance before counting on a particular route. Turn on Search mode and look for footprints. They show the direction the group travelled. Droppings can confirm activity along the way.</p><p>In the Build 42.20.4 deer reference, a new tracker can see footprints and droppings. At Tracking 1, grazed vegetation suggests feeding and flattened plants suggest resting. Until Tracking 4, a deer clue only identifies a large animal. Follow a direction before assuming which animal left the sign.</p><p>Deer flee when they detect a person. If a mortally wounded deer runs, check for a blood trail before moving on. A trail can lead you to the carcass.</p>"
        },
        {
          "h": "Go straight home or process the carcass here?",
          "body": "<p>The Build 42.20.4 butchering reference reports that a carcass starts losing potential yield after 12 game hours. That concerns the number of parts you may get. It does not tell you when the meat will spoil.</p><p>Suppose the deer fell at 08:00. The 12-hour mark is 20:00. At 14:00 you have six hours left. A four-hour trip home and one hour set aside for processing put you at 19:00. Adding a two-hour stop pushes that to 21:00. These are example travel and work times.</p><p>For a carcass that fits the butcher hook, going straight home lets you use the hook for more parts and remove the hide separately. If the return route is blocked, consider ground butchering while the carcass is fresh. Animal size, skill and damage from roadkill can change the result.</p>"
        },
        {
          "h": "Check the stocked freezer before leaving again",
          "body": "<p>When the grid goes down, right-click your running generator and open Generator Info. Check that the freezer holding the meat appears among the loads. In Build 42.23 you can disconnect unused fridges and freezers. Leave the stocked one connected and check its contents.</p><p>Look for the frozen label on the item. The Build 42.20 food reference distinguishes fully frozen food, whose decay pauses, from refrigerated food, which still ages. Check again after a power interruption.</p><p>After changing the load, take two new fuel percentage readings with the same appliances running and note how many game hours passed. Use the <a href=\"/skills/electrical/#generator\">generator fuel calculator</a> to budget for the whole trip back. Check condition separately.</p>"
        }
      ],
      "lastUpdated": "2026-12-18",
      "buildStatus": "Build 42.23 stable. Unmodded single-player. Animal and food references cover earlier Build 42 versions.",
      "fieldNote": "Before taking another trail, check when the first carcass fell and how long it will take to get home.",
      "sidebarTip": "Check for the frozen label on the food itself. A freezer full of meat still needs power.",
      "related": [
        {
          "label": "Generator runtime",
          "href": "/skills/electrical/#generator"
        },
        {
          "label": "Winter travel",
          "href": "/guides/surviving-winter/"
        }
      ],
      "sources": [
        "build4223",
        "generator",
        {
          "label": "PZwiki · Deer",
          "url": "https://pzwiki.net/wiki/Deer",
          "note": "Tracking clues and deer behavior in 42.20.4."
        },
        {
          "label": "PZwiki · Butchering",
          "url": "https://pzwiki.net/wiki/Butchering",
          "note": "Ground processing, hooks and the 12-hour yield threshold in 42.20.4."
        },
        {
          "label": "PZwiki · Food",
          "url": "https://pzwiki.net/wiki/Food",
          "note": "Frozen food and refrigeration in 42.20.0."
        },
        {
          "label": "Zomboid Gang · Generator display",
          "url": "https://www.zomboidgang.com/help/power",
          "note": "Percentage display only. Server settings vary."
        }
      ]
    },
    {
      "id": "blacksmithing",
      "name": "Blacksmithing Guide",
      "intro": "If you already have an Iron Chunk, plan a Primitive Forge for your first Iron Bar Quarter. A Primitive Furnace handles a different job, recovering metal.",
      "sections": [
        {
          "h": "Choose the site from the materials you have",
          "body": "<p>If you are starting with ore, leave a place for a furnace as well as the forge. If your stock already includes chunks, try the quarter bar first. Put the forge near the charcoal and metal you expect to carry most often. This is a hauling suggestion, not a placement rule.</p>"
        },
        {
          "h": "Pack the construction materials",
          "body": "<p>The 42.20.4 workstation list gives a Primitive Forge a cost of <strong>10 Stone, one Stone Anvil and one unit of concrete or clay cement</strong>. The anvil goes into the forge when you build it. If making your own anvil, check Masonry 2, one Large Stone and a hammer or club hammer. Keep that Large Stone separate from the ordinary Stone count.</p><p>Adding a Primitive Furnace to the plan takes another four Stone, six Clay and one more binder unit in that list. For both stations, pack 14 ordinary Stone, six Clay, two binder units and the anvil. If the anvil is already made, leave the extra Large Stone off your shopping list.</p>"
        },
        {
          "h": "Try the quarter bar before a full bar",
          "body": "<p>At a Primitive Forge, look for <strong>Forge Bar Quarter from Chunk</strong>. In the 42.22 recipe, use one Iron Chunk and one charcoal. Take a hammer or club hammer and either crude tongs or regular tongs. Those tools stay with you. The output is an Iron Bar Quarter.</p><p>The full <strong>Forge Bar From Chunks</strong> recipe takes four Iron Chunks and four charcoal for an Iron Bar. It lists regular tongs. If you have enough metal but only crude tongs, decide whether a quarter bar actually fits the next recipe before spending any fuel.</p>"
        }
      ],
      "seo": {
        "title": "Project Zomboid Blacksmithing | Primitive Forge Setup and Tongs",
        "description": "If you already have an Iron Chunk, plan a Primitive Forge for your first Iron Bar Quarter. A Primitive Furnace handles a different job, recovering metal."
      },
      "fieldNote": "Check the tool line before committing your charcoal. A set of crude tongs can be useful even when the full bar recipe is unavailable.",
      "sidebarTip": "Bring the Stone Anvil to the build site. It is part of the forge recipe.",
      "buildStatus": "Unmodded Build 42. Construction example from 42.20.4 and November game data. Forging example from 42.22. Check the recipe in your build before hauling supplies.",
      "lastUpdated": "2026-12-21",
      "related": [
        {
          "label": "Look up a recipe by output",
          "href": "/build42/crafting-overhaul/"
        },
        {
          "label": "Check your Build 42 save",
          "href": "/build42/build-42-overview/"
        }
      ],
      "sources": [
        {
          "label": "pype.org · Starter workstation materials",
          "url": "https://pype.org/en/zomboid/skills/blacksmithing/getting-started/",
          "note": "Build 42.20.4 anvil, forge and furnace requirements."
        },
        {
          "label": "HydeCo · Build 42.22 blacksmithing recipes",
          "url": "https://hydecogames.com/tools/recipes/blacksmithing/",
          "note": "Compare Forge Bar From Chunks with Forge Bar Quarter from Chunk."
        },
        {
          "label": "ProjectZom · Blacksmithing and blade recipes",
          "url": "https://projectzom.com/recipes-blacksmithing.html",
          "note": "November 2026 game data on forge construction, charcoal and tongs."
        },
        "build4223"
      ]
    },
    {
      "id": "crafting-overhaul",
      "name": "Crafting Overhaul",
      "intro": "Search by the item you want to make, then by the ingredient you have. Compare both results before deciding whether to find another tool or move to a workstation.",
      "sections": [
        {
          "h": "The recipe I remember is missing",
          "body": "<p>Start with the output. Suppose an older guide tells you to use a Rake for a spear. Searching only for the Rake sends you in the wrong direction in 42.23. The developers removed it from Carve Spear recipes. Search for the spear instead and look at which inputs your game accepts now.</p>"
        },
        {
          "h": "I can see the recipe but cannot make it",
          "body": "<ol><li><strong>Read the result.</strong> An Iron Bar and an Iron Bar Quarter are different outputs. Match the wording of the next project.</li><li><strong>Check the station.</strong> Build 42 uses different work surfaces and devices. Compare the station on the selected recipe with the one you are using.</li><li><strong>Look for a tool mismatch.</strong> In the 42.22 blacksmithing list both bar recipes work at a Primitive Forge, but crude tongs are listed for the quarter bar and absent from Forge Bar From Chunks. Moving to another forge would leave that tool problem unresolved.</li></ol>"
        },
        {
          "h": "I want to save a scarce ingredient",
          "body": "<p>When a recipe lets you choose, check which input is selected before starting a batch. For example, if you have both Iron Chunks and Steel Chunks, the quarter bar recipe follows the material you choose. Pick iron for an Iron Bar Quarter and keep the steel for later. Make a single piece and check the result before repeating it.</p>"
        }
      ],
      "seo": {
        "title": "Project Zomboid Build 42 Crafting | Find Recipes and Missing Tools",
        "description": "Search by the item you want to make, then by the ingredient you have. Compare both results before deciding whether to find another tool or move to a workstation."
      },
      "fieldNote": "If the end product needs a full bar, check its exact name before turning chunks into smaller pieces.",
      "sidebarTip": "Read the selected ingredient before confirming a batch.",
      "buildStatus": "PC, unmodded Build 42. Search controls from 42.20, forging example from 42.22 and Rake change from 42.23.",
      "lastUpdated": "2026-12-21",
      "related": [
        {
          "label": "Plan the forge and fuel",
          "href": "/build42/blacksmithing/"
        },
        {
          "label": "Check older saves and branch changes",
          "href": "/build42/build-42-overview/"
        }
      ],
      "sources": [
        {
          "label": "The Indie Stone · Build 42.20 features",
          "url": "https://projectzomboid.com/blog/features-overview-build-42-20/",
          "note": "Recipe search, input selection, workstations and weapon parts."
        },
        "build4223",
        {
          "label": "HydeCo · Build 42.22 blacksmithing recipes",
          "url": "https://hydecogames.com/tools/recipes/blacksmithing/",
          "note": "Compare Forge Bar From Chunks with Forge Bar Quarter from Chunk."
        },
        {
          "label": "ProjectZom · Blacksmithing and blade recipes",
          "url": "https://projectzom.com/recipes-blacksmithing.html",
          "note": "November 2026 game data on forge construction, charcoal and tongs."
        }
      ]
    }
  ]
});})();
