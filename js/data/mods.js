/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "modDirectory": {
    "lastUpdated": "2026-12-26",
    "buildStatus": "Steam PC · Build 42.23. The troubleshooting steps are suggested tests.",
    "sidebarTip": "Keep a copy of the last working selection. Compare the same action in both setups before replacing your save.",
    "prompts": {
      "overview": "Subscribed on Steam but nothing changed? Compare the mods selected for a new game with those on an existing save.",
      "best-essential-mods": "Want a cleaner view of equipment or fatigue? Compare two interface mods and decide whether to add a framework.",
      "best-multiplayer-mods": "Can the rest of the group see the right map notes? Choose a sharing setting and test it with another player.",
      "mod-load-order": "Missing a required mod? Check dependencies and try the smallest working set before adding optional extras.",
      "server-mods": "The server downloaded the Workshop item but nothing appeared in game. Check which IDs went into each list."
    },
    "sources": [
      {
        "label": "The Indie Stone · Build 42.23",
        "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
        "note": "Save migration tests, backups and mod compatibility limits."
      },
      {
        "label": "Prival · Server mods",
        "url": "https://prival.games/guides/mods-on-server",
        "note": "Workshop downloads, enabled IDs and optional modules."
      },
      {
        "label": "Steam Workshop · Share Map Notes",
        "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3676995511",
        "note": "Map annotation audiences in multiplayer."
      },
      {
        "label": "Steam Workshop · Modern Status",
        "url": "https://steamcommunity.com/sharedfiles/filedetails?id=3451167732",
        "note": "Interface options and required framework."
      },
      {
        "label": "PZwiki · Mods",
        "url": "https://pzwiki.net/wiki/Mods",
        "note": "Earlier Build 42 menus for new and existing saves."
      }
    ]
  },
  "mods": [
    {
      "id": "overview",
      "sections": [
        {
          "h": "Install a Workshop item for a new game",
          "body": "<p>In your Steam Library, open Project Zomboid, then Workshop. Read the item’s supported builds and required items before you subscribe. Wait for the download to finish. Restart the game if the item is missing from the list.</p><p>On the main menu, open <strong>Mods</strong>. Save your current selection as a preset so you can find it again. Enable the mod and any required items, confirm the selection and start a disposable world. Look for one specific change the author describes.</p>"
        },
        {
          "h": "Change a world you already play",
          "body": "<p>Back up the save first. Choose <strong>Load</strong>, select your world and open <strong>More</strong>, then <strong>Choose Mods</strong>. Compare that selection with your test world before changing anything. These are the menu names documented for earlier Build 42 versions.</p><p>Suppose a new cooking window appears in a fresh world but your old character still sees the usual controls. Check the old world’s enabled list before downloading everything again. If the lists agree, check the author’s notes about existing worlds before continuing.</p>"
        },
        {
          "h": "Decide whether to carry a save forward",
          "body": "<p>The Indie Stone tested the move from 42.22 to 42.23 with unmodded saves. If a mod you rely on has no compatibility information for the new build, keep the backup untouched and use a fresh test character. A successful first load tells you little about a feature you have yet to use.</p>"
        }
      ],
      "sidebarTip": "Write down the name of the save you checked alongside its preset. It is easy to compare two different worlds by accident.",
      "articleTip": "After a mod works once, close the test world and try the same action again after reloading.",
      "related": [
        {
          "label": "Check dependencies and load order",
          "href": "/mods/mod-load-order/"
        },
        {
          "label": "Compare mods for a co-op group",
          "href": "/mods/best-multiplayer-mods/"
        },
        {
          "label": "Browse essential mod ideas",
          "href": "/mods/best-essential-mods/"
        },
        {
          "label": "Plan server changes",
          "href": "/mods/server-mods/"
        }
      ],
      "sources": [
        {
          "label": "PZwiki · Mods",
          "url": "https://pzwiki.net/wiki/Mods",
          "note": "Earlier Build 42 menu paths for Workshop installation, enabled presets and individual saves."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Scope of save testing, backups and uncertainty about combinations of mods."
        }
      ],
      "buildStatus": "Steam PC · Build 42 single player. Menu names follow earlier Build 42 documentation. Save update guidance covers 42.23.",
      "seo": {
        "title": "How to enable Project Zomboid mods on new and existing saves",
        "description": "Find a missing Workshop mod, check a saved world’s own mod selection and decide when to test a new Build 42 setup on a fresh character."
      },
      "name": "Mods Overview",
      "intro": "If Steam says you subscribed but nothing changed in your world, check which save you opened. A new game uses the active mod list. An existing character has a separate selection you can inspect before loading.",
      "hideHero": true,
      "lastUpdated": "2026-12-26"
    },
    {
      "id": "best-essential-mods",
      "sections": [
        {
          "h": "Check equipment with Clean HotBar",
          "body": "<p>Clean HotBar shows whether a flashlight is on and how much charge is left. The indicators work on equipment held in your hands too. The mod runs without a separate framework.</p><p>Try a battery check at home before taking a night trip. Equip a flashlight with a battery, switch it on and off, then compare the display with a flashlight missing its battery. Can you tell which one is ready to take without opening another panel?</p>"
        },
        {
          "h": "Check your survivor with Modern Status",
          "body": "<p>Enable NeatUI Framework first and Modern Status second. Right-click the heart on the left side of the screen and open Modern Status. Choose a layout under <strong>Presets</strong>. Use <strong>All Indicators</strong> to decide which bars to keep.</p><p>For a long supply run, start with thirst, fatigue and endurance. Open your inventory and see whether you can still read each bar. Move any that get covered. If you enjoy judging your condition from the game’s usual warnings, the extra detail may take some of the suspense out of the trip.</p>"
        },
        {
          "h": "When a second mod takes away a feature",
          "body": "<p>Suppose Clean HotBar displays charge correctly but you cannot drag slots into a different order. Check for <strong>Reorder The Hotbar</strong>. When Clean HotBar detects it, Clean HotBar turns off its own slot reordering and hotbar dragging.</p><p>Back up your main save. Try Clean HotBar by itself in a new world and repeat the drag. If it works there, decide which mod you want to handle the slots before adding anything else.</p>"
        }
      ],
      "sidebarTip": "Pick one question to answer at a glance. If an extra bar only repeats what you already notice, hide it.",
      "articleTip": "Modern Status lets you save a layout as a preset. Save one you like before experimenting with larger bars.",
      "related": [
        {
          "label": "Enable a mod on an existing save",
          "href": "/mods/overview/"
        },
        {
          "label": "Check the dependency order",
          "href": "/mods/mod-load-order/"
        },
        {
          "label": "Set up Modern Status on a server",
          "href": "/mods/server-mods/"
        },
        {
          "label": "Compare co-op tools",
          "href": "/mods/best-multiplayer-mods/"
        }
      ],
      "sources": [
        {
          "label": "Clean HotBar · Steam Workshop",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3461263912",
          "note": "Build 42.23 equipment indicators, battery states, standalone setup and the Reorder The Hotbar interaction."
        },
        {
          "label": "Modern Status · Steam Workshop",
          "url": "https://steamcommunity.com/sharedfiles/filedetails?id=3451167732",
          "note": "Build 42.23 support, indicators, menu path, required framework, both sets of IDs and order."
        },
        {
          "label": "NeatUI Framework · Steam Workshop",
          "url": "https://steamcommunity.com/workshop/filedetails/?id=3508537032",
          "note": "Build 42.23 support, framework order, dedicated server entries and update troubleshooting."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release, save backups and limits of compatibility testing for mod combinations."
        }
      ],
      "buildStatus": "Steam PC · Build 42.23. The Workshop authors list support for this build. The checks are suggestions for your own save.",
      "seo": {
        "title": "Essential Project Zomboid mods | Clean HotBar or Modern Status?",
        "description": "Compare two Build 42.23 interface mods with a flashlight check, a supply run layout and a fix to try when hotbar dragging disappears."
      },
      "name": "Best Essential Mods",
      "intro": "If you keep opening your inventory to check a flashlight, try Clean HotBar. If you keep missing signs of thirst or fatigue, try Modern Status. If neither problem sounds familiar, keep your current interface.",
      "hideHero": true,
      "lastUpdated": "2026-12-26"
    },
    {
      "id": "best-multiplayer-mods",
      "sections": [
        {
          "h": "Share Map Notes for a convoy",
          "body": "<p>A scout can mark a blocked road while another player drives. Share Map Notes can send new annotations automatically. The author lists everyone as the default audience. On a server with rival groups, decide who should see your routes before anyone marks a stash.</p><p>Pick the faction or safehouse audience if that matches your group. Place a harmless test mark at a public junction. Ask a teammate and someone outside the group what they can see. If the audience is wrong, stop there and keep sensitive locations off the shared map.</p>"
        },
        {
          "h": "Project Cook for the base kitchen",
          "body": "<p>Project Cook lets the cook browse ingredients from nearby containers and return eligible leftovers to their original location. It requires NeatUI Framework. The author reports reviewing Build 42.23.0 in multiplayer host mode. Treat a dedicated server as a separate test.</p><p>Try a single meal on a private world. Have the cook take an ingredient from a shared container and return the remainder. Ask another player to check what is left. Repeat after reconnecting. If the two players disagree, keep the usual kitchen setup and record the steps.</p>"
        },
        {
          "h": "When to keep the server unmodded",
          "body": "<p>If you only call out one rendezvous at the start of a session, share that marker by hand. If everyone already finds the supplies they need, skip the cooking changes. Back up your server before changing a setup that the group depends on. The proposals above are tests you can run with your group.</p>"
        }
      ],
      "sidebarTip": "Use an ordinary crossroads to check map visibility. Keep the real supply cache off the map until the group agrees on who can see it.",
      "articleTip": "Let a guest check the result. The host seeing a marker or an ingredient is only half of the test.",
      "related": [
        {
          "label": "Order Project Cook and NeatUI",
          "href": "/mods/mod-load-order/"
        },
        {
          "label": "Choose co-op server settings",
          "href": "/multiplayer/best-server-settings/"
        },
        {
          "label": "Review server administration",
          "href": "/multiplayer/server-admin-tips/"
        },
        {
          "label": "Browse essential mod ideas",
          "href": "/mods/best-essential-mods/"
        }
      ],
      "sources": [
        {
          "label": "Share Map Notes · Steam Workshop",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3676995511",
          "note": "Author’s Build 42.23 multiplayer update, default audience and options for sharing annotations."
        },
        {
          "label": "Project Cook · Steam Workshop",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3490188370",
          "note": "Ingredient sources, return actions, required framework and the author’s 42.23.0 multiplayer host review."
        },
        {
          "label": "NeatUI Framework · Steam Workshop",
          "url": "https://steamcommunity.com/workshop/filedetails/?id=3508537032",
          "note": "Framework author’s Build 42.23 support and instructions for loading dependent mods."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Scope of save testing, backups and uncertainty about combinations of mods."
        }
      ],
      "buildStatus": "PC Build 42.23 · Steam Workshop. Compatibility information comes from the authors. No live server test was performed.",
      "seo": {
        "title": "Best Project Zomboid multiplayer mods for maps and cooking",
        "description": "Compare Share Map Notes and Project Cook for Build 42.23 co-op. Check who sees your routes and how two players see a shared kitchen."
      },
      "name": "Best Multiplayer Mods",
      "intro": "For a group that loses track of meeting points, try Share Map Notes. For a shared kitchen, consider Project Cook. If your group only needs to share an occasional marker, start with the game’s Share button.",
      "hideHero": true,
      "lastUpdated": "2026-12-26"
    },
    {
      "id": "mod-load-order",
      "sections": [
        {
          "h": "Read the relationship between two entries",
          "body": "<p>In the Mods menu, select the item and check its dependencies, incompatibilities and mod ID. If you are reading the author’s <code>mod.info</code> file, <code>require</code> identifies a dependency. An <code>incompatible</code> declaration means you should choose between the entries.</p><p>Look for <code>loadModAfter</code> or <code>loadModBefore</code> when checking the relative positions of two mods. Read the instruction from the perspective of the file you opened. If A says to load after B, put B first. Check the mod order in the manager before confirming your selection.</p>"
        },
        {
          "h": "Worked example with Project Cook",
          "body": "<p>The authors recommend <strong>NeatUI Framework first, Project Cook second</strong>. If you want the Project Cook Pixel Icon Pack, put it after Project Cook. Leave the icons out of the first trial. NeatUI alone supplies the shared interface code, so you should not expect a new cooking window from the framework by itself.</p><p>The Project Cook Workshop page lists both <code>Project_Cook</code> and <code>Project_Cook_Pixel_Icon_Pack</code>. The first is the cooking mod. The second is optional. The numeric Workshop ID <code>3490188370</code> identifies the download that lists those entries.</p>"
        },
        {
          "h": "Find the first failing combination",
          "body": "<p>Try the framework and cooking mod together in a fresh test world. Open the cooking interface and find an ingredient. If that succeeds, add the icon pack and repeat the same action. If the failure appears only with the icons, reproduce it once more without them before reporting it.</p><p>If the pair already fails, leave the icon pack out. Record the build, the actual enabled IDs, their order and the first error. This gives the author a smaller case to reproduce.</p>"
        }
      ],
      "sidebarTip": "Keep optional modules out of the first test. A smaller failing list is easier to explain to the author.",
      "articleTip": "A Workshop page can list more than one mod ID. Check the entry you enabled before blaming the order.",
      "related": [
        {
          "label": "Inspect a save’s enabled mods",
          "href": "/mods/overview/"
        },
        {
          "label": "Plan a multiplayer trial",
          "href": "/mods/best-multiplayer-mods/"
        },
        {
          "label": "Review server mods",
          "href": "/mods/server-mods/"
        }
      ],
      "sources": [
        {
          "label": "Project Cook · Steam Workshop",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3490188370",
          "note": "Author’s installation order, required framework, optional icons and module IDs."
        },
        {
          "label": "NeatUI Framework · Steam Workshop",
          "url": "https://steamcommunity.com/workshop/filedetails/?id=3508537032",
          "note": "Framework author’s Build 42.23 support and instructions for loading dependent mods."
        },
        {
          "label": "PZwiki · mod.info",
          "url": "https://pzwiki.net/wiki/Mod.info",
          "note": "Build 42 fields for required and incompatible mods and relative ordering."
        },
        {
          "label": "PZwiki · Mods",
          "url": "https://pzwiki.net/wiki/Mods",
          "note": "Earlier Build 42 mod manager information panel and mod order controls."
        }
      ],
      "buildStatus": "Steam PC · Build 42 mod metadata with a 42.23 example. The order shown applies to Project Cook.",
      "seo": {
        "title": "Project Zomboid mod load order with a Project Cook example",
        "description": "Read dependency and ordering rules in Build 42, identify Project Cook’s optional icon pack and test the smallest working mod list."
      },
      "name": "Mod Load Order",
      "intro": "Check what each mod needs before moving it up or down the list. If the required framework is missing, rearranging the remaining entries cannot supply it.",
      "hideHero": true,
      "lastUpdated": "2026-12-26"
    },
    {
      "id": "server-mods",
      "sections": [
        {
          "h": "Find the profile that starts your world",
          "body": "<p>Stop the dedicated server and back up its world and configuration. In <code>Zomboid/Server/</code>, open the <code>.ini</code> file named after your server profile. The default profile uses <code>servertest.ini</code>. If you run several worlds, verify the profile name before editing.</p><p>On the Workshop page, find the numeric Workshop ID. For the second list, use the Mod ID given by the author or the <code>id=</code> entry in the relevant <code>mod.info</code> file. One download can contain several optional modules. Enable only the ones you intend to use and their requirements.</p>"
        },
        {
          "h": "Add Modern Status with its required framework",
          "body": "<p>Modern Status needs NeatUI Framework. On a test profile with empty lists, use the following two entries. The framework comes first on each line.</p><p><code>WorkshopItems=<wbr>3508537032;<wbr>3451167732</code></p><p><code>Mods=<wbr>NeatUI_Framework;<wbr>ModernStatus</code></p><p>Each setting belongs on one line in the file. On an existing server, keep the entries you already use, separate items with semicolons and check whether NeatUI is present before adding it again. This example follows the framework author’s plain ID format. If your host manages the list through a panel, follow its format for entering IDs.</p>"
        },
        {
          "h": "Find where the setup failed",
          "body": "<p>Start the server and search the console for both Mod IDs. If the Workshop download succeeded but the framework never loads, check the underscore in <code>NeatUI_Framework</code> and the active profile. If only the framework loads, check that <code>ModernStatus</code> appears on the Mods line as a single name.</p><p>Once both load, ask a guest to join and right-click the heart icon. Look for the Modern Status menu. If the guest gets a file mismatch before joining, shut down the server and close the game on the affected clients. Check the build, branch and Workshop updates on both sides, let downloads finish and try again.</p>"
        }
      ],
      "sidebarTip": "The display name Modern Status has a space. Its Mod ID is ModernStatus. Copy the identifier exactly.",
      "articleTip": "Keep a copy of the two original settings next to your test notes so you can see which entries changed.",
      "related": [
        {
          "label": "Check the active server profile",
          "href": "/multiplayer/best-server-settings/"
        },
        {
          "label": "Compare the two interface mods",
          "href": "/mods/best-essential-mods/"
        },
        {
          "label": "Check additional dependencies",
          "href": "/mods/mod-load-order/"
        },
        {
          "label": "Plan a multiplayer trial",
          "href": "/mods/best-multiplayer-mods/"
        },
        {
          "label": "Review server administration",
          "href": "/multiplayer/server-admin-tips/"
        }
      ],
      "sources": [
        {
          "label": "NeatUI Framework · Steam Workshop",
          "url": "https://steamcommunity.com/workshop/filedetails/?id=3508537032",
          "note": "Build 42.23 support, framework order, dedicated server entries and update troubleshooting."
        },
        {
          "label": "Modern Status · Steam Workshop",
          "url": "https://steamcommunity.com/sharedfiles/filedetails?id=3451167732",
          "note": "Build 42.23 support, indicators, menu path, required framework, both sets of IDs and order."
        },
        {
          "label": "Prival · Dedicated server mods",
          "url": "https://prival.games/guides/mods-on-server",
          "note": "Profile filenames, ID fields, optional modules, dependencies and startup logs."
        },
        {
          "label": "Pine Hosting · Build 42 setup",
          "url": "https://pinehosting.com/blog/how-to-install-mods-on-a-project-zomboid-build-42-server-self-hosting-server-hosting-guide/",
          "note": "Stopping the server, semicolon separators, plain Mod IDs and panel-managed installation."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "PC release, save backups and limits of compatibility testing for mod combinations."
        }
      ],
      "buildStatus": "Steam PC · Build 42.23 dedicated server. The example uses author-published IDs for an interface mod. Map mods can require additional settings.",
      "seo": {
        "title": "Project Zomboid server mods | WorkshopItems and Mods in Build 42",
        "description": "Set up Modern Status and NeatUI on a dedicated Project Zomboid server. Match the two ID lists and check the log when a download fails to load."
      },
      "name": "Server Mods",
      "intro": "If a Workshop item downloads but its features never appear, check both lists in the active server profile. WorkshopItems tells the server what to fetch. Mods tells it which entries to load.",
      "hideHero": true,
      "lastUpdated": "2026-12-26"
    }
  ]
});})();
