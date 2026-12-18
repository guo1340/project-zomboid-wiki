/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "build42": [
    {
      "id": "build-42-overview",
      "name": "Build 42 Overview",
      "intro": "Build 42 is the largest update in Project Zomboid history — close to a small expansion. It reframes the game around long-term survival depth rather than short, combat-driven runs.",
      "sections": [
        {
          "h": "Crafting Overhaul",
          "body": "<p>Build 42 rebuilds crafting from the ground up, adding far more depth and many new recipes and material chains. Self-sufficiency — making what you need instead of looting it — becomes a central pillar of survival rather than a side activity.</p>"
        },
        {
          "h": "Animals",
          "body": "<p>Animals arrive as a major new system. Wildlife and the option of raising livestock add a renewable food and resource layer that did not exist before, and reshape what a sustainable base looks like.</p>"
        },
        {
          "h": "Hunting",
          "body": "<p>With animals comes hunting — tracking, trapping and shooting wildlife for meat. It is a genuine alternative food strategy, especially valuable in winter when farming stalls.</p>"
        },
        {
          "h": "Lighting Changes",
          "body": "<p>Build 42 overhauls lighting. Nights and dark interiors are handled more realistically, which raises the value of light sources and of night-vision traits like Cat’s Eyes.</p>"
        },
        {
          "h": "Animation Updates",
          "body": "<p>New and improved animation systems make movement and combat read more clearly and feel more grounded.</p>"
        },
        {
          "h": "Wilderness Systems",
          "body": "<p>Expanded wilderness survival mechanics make living off the land — foraging, hunting, basic processing — a complete and viable playstyle rather than a fallback.</p>"
        },
        {
          "h": "Multiplayer Changes",
          "body": "<p>Build 42.23 improves the multiplayer server browser and vehicle sounds for connected players. Before updating a shared world, save a backup and check mod compatibility with the host. See the <a href=\"/patches\">42.23 release summary</a> for branch changes.</p>"
        }
      ],
      "lastUpdated": "2026-12-17",
      "sources": [
        "build4223",
        "officialBlogB42"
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
      "intro": "Blacksmithing is one of Build 42’s flagship new crafting paths — the route to forging your own tools and weapons when looting is no longer an option.",
      "sections": [
        {
          "h": "Forge Setup",
          "body": "<p>Blacksmithing begins with a working forge and the right station equipment. Establishing that setup is an investment, but it unlocks genuine independence from looted metal tools.</p>"
        },
        {
          "h": "Material Gathering",
          "body": "<p>Forging consumes metal, fuel for the forge, and time. A blacksmithing operation needs a steady materials pipeline — scrap metal, fuel — feeding it, so plan the supply chain alongside the forge itself.</p>"
        },
        {
          "h": "Crafting Priorities",
          "body": "<p>Early on, prioritise forging tools and durable melee weapons that directly extend your survival. Decorative or marginal items can wait until the core toolkit is secure.</p>"
        },
        {
          "h": "Repair Economy",
          "body": "<p>The deeper value of blacksmithing is repair and renewal. A survivor who can forge and refurbish metal gear is no longer on a countdown timer toward broken tools — the run becomes genuinely self-sustaining.</p>"
        }
      ]
    },
    {
      "id": "crafting-overhaul",
      "name": "Crafting Overhaul",
      "intro": "Build 42’s crafting overhaul is the connective tissue of the whole update — the system that ties wilderness, animals, blacksmithing and base-building into one self-sufficiency loop.",
      "sections": [
        {
          "h": "What Changed",
          "body": "<p>Crafting is dramatically deeper and broader. There are more recipes, more material chains, and far more that you can produce yourself rather than scavenge. The intended arc of a run shifts from \"loot until it runs out\" to \"build something that does not run out.\"</p>"
        },
        {
          "h": "Why It Matters For Survival",
          "body": "<p>Old runs ended when supplies dried up. The overhaul makes long-term self-sufficiency a real, reachable goal — crafted food, tools, materials and repairs replace a dependence on finite loot.</p>"
        },
        {
          "h": "Learning The New System",
          "body": "<p>Because the overhaul is so extensive, older guides and old muscle memory will mislead you. Treat crafting as something to relearn in the current build — check recipes, stations and material requirements in-game rather than assuming.</p>"
        }
      ]
    }
  ]
});})();
