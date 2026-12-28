/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "multiplayer": [
    {
      "id": "overview",
      "name": "Multiplayer Overview",
      "intro": "Solo Project Zomboid is about discipline. Multiplayer is about coordination. The zombies are still dangerous, but other players create the real complexity: shared loot, noisy plans, base trust, vehicles and different risk tolerance.",
      "heroAlt": "A car and several figures outside a large warehouse.",
      "seo": {
        "title": "Project Zomboid Multiplayer | Hosting, joining and access checks",
        "description": "Choose split screen, a Steam invitation or an existing Project Zomboid server. Diagnose a missing listing, account rejection or mismatched build.",
        "keywords": [
          "Project Zomboid multiplayer",
          "Multiplayer Overview"
        ]
      },
      "sections": [
        {
          "h": "Two friends starting a private game",
          "body": "<p>Choose <strong>Host</strong> from the main menu. Once the host is in the game, open the Escape menu and choose <strong>Invite Friends</strong>. Ask the other player to accept the Steam invitation and confirm they can enter before the group starts adding mods.</p><p>If your group already has a dedicated server, use its browser entry or the address and port supplied by the operator. Starting another hosted game would put your friends in a different session.</p>"
        },
        {
          "h": "Identify where the join failed",
          "body": "<p><strong>Missing from the list.</strong> Ask whether the host lists the server publicly. With <code>Public=false</code>, get the connection details privately. A blank browser alone tells you little about that particular world.</p><p><strong>Password accepted but account rejected.</strong> A join password and an approved account are separate checks. If the operator uses <code>Open=false</code>, ask them to confirm your server username is on the approved roster. Keep your password to yourself.</p><p><strong>Version mismatch.</strong> Compare the complete game build shown by each player with the server build. Two players saying “Build 42” may still be on different updates.</p>"
        },
        {
          "h": "When only the modded group gets stuck",
          "body": "<p>Suppose a fresh, unmodded game works for both friends but their usual world fails to load after an update. Save a backup and compare the enabled mods and their versions on a separate test copy. A successful clean join gives you a starting point. It cannot identify a particular mod as the cause.</p><p>The Indie Stone tested 42.23 with unmodded 42.22 saves. If you are bringing a modded world forward, check the authors’ update notes before asking the host to replace the live save.</p>"
        }
      ],
      "related": [
        {
          "label": "Meet a teammate in the world",
          "href": "/multiplayer/co-op-survival/"
        },
        {
          "label": "Configure a private server",
          "href": "/multiplayer/best-server-settings/"
        },
        {
          "label": "Back up an existing world",
          "href": "/multiplayer/server-admin-tips/"
        }
      ],
      "sources": [
        {
          "label": "Steam · Project Zomboid",
          "url": "https://store.steampowered.com/app/108600/Project_Zomboid/",
          "note": "Online and split-screen co-op."
        },
        {
          "label": "ProjectZom · Build 42.21 multiplayer",
          "url": "https://projectzom.com/multiplayer.html",
          "note": "Steam invitations, server address, port and matching builds."
        },
        {
          "label": "HytHost · Build 42 settings",
          "url": "https://hythost.com/guides/project-zomboid-server-settings",
          "note": "Public listings, join passwords and approved accounts."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Server browser changes and the limits of save testing."
        }
      ],
      "opening": "Sharing a PC? Try split screen. Playing on separate PCs for one evening? Have one friend host and send a Steam invitation. Joining an existing community? Get its server details and access rules first.",
      "survivorTip": "Ask a friend who joined successfully to read out the server name and full game version before changing your installation.",
      "sidebarTip": "For a useful help request, include the exact error and whether it appeared before or after the account prompt.",
      "buildStatus": "PC Build 42. Steam invitations follow the 42.21 guide. The save example covers 42.22 to 42.23.",
      "lastUpdated": "2026-12-28"
    },
    {
      "id": "best-server-settings",
      "name": "Best Server Settings for Co-op",
      "intro": "Set up a private four-player game, decide when time should stop and diagnose a server that ignores your changes.",
      "opening": "For four friends on a dedicated server, start with PvP off, four player slots and the clock paused when everyone leaves. Decide whether one person should be able to advance the world while the rest are away.",
      "sections": [
        {
          "h": "Set the rules for a four-player weekend",
          "body": "<p>Stop the server and back up the world and its settings. In <code>Zomboid/Server/</code>, open the active profile’s <code>.ini</code> file. For the default profile this is <code>servertest.ini</code>. Edit the matching lines, save and start the server again.</p>",
          "list": [
            "PVP=false turns off player-versus-player combat.",
            "MaxPlayers=4 allows four players at once. If all four friends are online, a fifth guest needs another slot.",
            "PauseEmpty=true stops game time when the last player leaves.",
            "Public=false keeps the server out of the public list. Set a separate join password under Password."
          ]
        },
        {
          "h": "Why did the clock advance overnight?",
          "body": "<p>Imagine three players log out at the base and the fourth stays to sort supplies. The server is still occupied. If you want everyone to resume at the same time, agree on a last departure and ask the sorter to leave too.</p><p>Test this in a spare world. Note the in-game time just before the last person leaves. Leave the server running and compare the clock on rejoining. Allow for time spent connected. If the clock moved much further than expected, check the active profile and whether anyone rejoined.</p>"
        },
        {
          "h": "Separate a missing invitation from a missing account",
          "body": "<p>If your friend cannot see the server in the public list, give them the connection details privately. If they reach the server but cannot join, check the password, occupied slots and <code>Open</code>. With <code>Open=false</code>, an administrator has to create their account first. Keep that setting if you want an approved roster.</p>"
        },
        {
          "h": "When edits seem to disappear",
          "body": "<p>Check the profile name used at startup. A server running a profile called <code>weekend</code> reads <code>weekend.ini</code>. Its loot and population rules live in <code>weekend_SandboxVars.lua</code>. If the player limit changes but the loot still feels wrong, check the sandbox file and compare a fresh world before changing the live save again.</p>"
        }
      ],
      "survivorTip": "For an always-running world where time should pass even with nobody connected, try PauseEmpty=false on a copy first.",
      "sidebarTip": "Ask the last person to leave to record the game clock. A screenshot from the first person to log off can make a working pause look broken.",
      "related": [
        {
          "label": "Meet up after joining",
          "href": "/multiplayer/co-op-survival/"
        },
        {
          "label": "Compare co-op mods",
          "href": "/mods/best-multiplayer-mods/"
        },
        {
          "label": "Server administration",
          "href": "/multiplayer/server-admin-tips/"
        }
      ],
      "sources": [
        {
          "label": "NolimitHost · Server profiles",
          "url": "https://nolimit.host/docs/zomboid/configure-your-server",
          "note": "Profile names, listing, password, player slots, approved accounts and the empty-server pause."
        },
        {
          "label": "HytHost · Server and sandbox settings",
          "url": "https://hythost.com/guides/project-zomboid-server-settings",
          "note": "Build 42 server options, file locations, sandbox rules, backups and restarts."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Version and save compatibility."
        }
      ],
      "buildStatus": "PC Build 42 dedicated server. The four-player setup is a suggestion for friends.",
      "seo": {
        "title": "Project Zomboid co-op server settings | Pause time and control access",
        "description": "Set up a four-player Project Zomboid server, check PauseEmpty and PVP, and find the correct profile when edits seem to disappear."
      },
      "hideHero": true,
      "lastUpdated": "2026-12-26"
    },
    {
      "id": "co-op-survival",
      "name": "Co-op Survival Guide",
      "intro": "If your friend disappears from the map, check the server’s player visibility setting. Agree on a meeting point you can both find without a marker.",
      "heroAlt": "Zombies crossing a white fence toward a survivor working in a vegetable garden.",
      "seo": {
        "title": "Project Zomboid Co-op Survival Guide | Find friends and share a safehouse",
        "description": "Find a missing teammate, check map visibility and test safehouse access in Project Zomboid Build 42. Plan a two-player supply run with a fallback meeting point.",
        "keywords": [
          "Project Zomboid co-op survival",
          "multiplayer map visibility",
          "safehouse permissions"
        ]
      },
      "sections": [
        {
          "h": "Why can’t I see my teammate?",
          "body": "<p>First, confirm that you joined the same server. If your friend cannot join at all, compare game versions with the host. For a private Steam game, the host can use <strong>Invite Friends</strong> from the Escape menu.</p><p>If you are both playing, ask the host to check <strong>Players on the map</strong> (MapRemotePlayerVisibility). Build 42 offers Hidden, Friends, Friends and nearby players, and Everyone. When the setting is Hidden, turning on the minimap alone will not show your partner. The host controls those options separately.</p>"
        },
        {
          "h": "Try a supply run without map markers",
          "body": "<p>Suppose you want tools from a shop. One of you offers to drive and the other to search the shelves. These are jobs you can swap during the trip. Here is one way to agree on the handoff.</p><ol><li><strong>Before you split up,</strong> point out the shop entrance and a fallback such as the last crossroads you passed. Pick a side of the road so you can find each other after dark.</li><li><strong>At the shop,</strong> the driver watches the road while the shopper looks for the tool. If the entrance gets crowded, call off the pickup and meet at the crossroads.</li><li><strong>If contact breaks,</strong> follow the fallback plan. Avoid having the driver circle the shop while the shopper walks farther away looking for the car.</li></ol>"
        },
        {
          "h": "Can your partner use the base?",
          "body": "<p>A safehouse claim depends on the server rules. Ask whether players can claim a building, whether an admin must do it and whether you need to survive a certain number of days first. Once you have a claim, check the safehouse member list and add your partner through the safehouse panel.</p><p>Walking through the door does not prove membership. A server can let outsiders enter while preventing them from taking items. Respawning at a safehouse is another separate setting.</p>"
        },
        {
          "h": "Test the handoff before moving your stock",
          "body": "<p>Leave a spare tool in a container. Ask your partner to take it out and put it back. If they can enter but cannot take it, check membership and the server’s looting rule before moving the rest of your gear.</p><p>Even a successful test only tells you what your teammate can do. Ask the host about outsider access before leaving valuables. Pick a separate container for supplies anyone in the group can take on a trip.</p>"
        }
      ],
      "related": [
        {
          "href": "/multiplayer/overview",
          "label": "Multiplayer Overview"
        },
        {
          "href": "/multiplayer/multiplayer-etiquette",
          "label": "Multiplayer Etiquette"
        },
        {
          "href": "/guides/first-week",
          "label": "Surviving The First Week"
        },
        {
          "href": "/maps/best-base-locations",
          "label": "Best Base Locations"
        }
      ],
      "sources": [
        {
          "label": "PZwiki · Server settings",
          "url": "https://pzwiki.net/wiki/Server_settings",
          "note": "Map visibility, claim restrictions, visitor access, loot and respawn options."
        },
        {
          "label": "PZwiki · Multiplayer",
          "url": "https://pzwiki.net/wiki/Multiplayer",
          "note": "Connecting to an online server."
        },
        {
          "label": "ProjectZom · Multiplayer",
          "url": "https://projectzom.com/multiplayer.html",
          "note": "Matching builds, Steam invitations and safehouse membership."
        },
        {
          "label": "Play Your Way · Map settings",
          "url": "https://playyourway.com.au/help/how-to-turn-on-the-minimap-and-player-dots-in-project-zomboid",
          "note": "Build 42 visibility choices and the separate minimap option."
        },
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Stable release and server browser changes."
        }
      ],
      "survivorTip": "Ask your partner to describe the meeting point from the direction they will approach it. A turn on your left can be on their right.",
      "sidebarTip": "Agree on a second meeting point in case the first is crowded. Say which side of the building you mean.",
      "lastUpdated": "2026-12-21",
      "buildStatus": "PC online co-op, Build 42.23. The settings references cover earlier Build 42 releases. Check your host’s options. The supply run and storage test are team suggestions."
    },
    {
      "id": "pvp-guide",
      "name": "PvP Guide",
      "intro": "Project Zomboid PvP is less about clean duels and more about information, positioning, sound and preparation. The person who sees first usually controls the fight.",
      "heroAlt": "Several characters gathered in a wooden room with furniture and scattered objects.",
      "seo": {
        "title": "Project Zomboid PvP Guide | Safety toggles and server rules",
        "description": "Check server PvP, individual safety, skull visibility and the controller shortcut in Project Zomboid. Work through a duel request before taking a shot.",
        "keywords": [
          "Project Zomboid multiplayer",
          "PvP Guide"
        ]
      },
      "sections": [
        {
          "h": "Read the server settings in order",
          "body": "<p><strong>PVP</strong> controls player combat at the server level. If the host set <code>PVP=false</code>, changing your personal safety setting is no way to start a duel.</p><p><strong>SafetySystem</strong> lets players switch their own safety when the server allows PvP. Ask the host whether that system is enabled before relying on a toggle.</p><p><strong>ShowSafety</strong> controls whether players can see a skull marking someone with safety off. If the host hides that indicator, an unmarked stranger could still have safety off.</p>"
        },
        {
          "h": "Why a switch can feel unresponsive",
          "body": "<p>Build 42.23 added a PvP toggle to the controller’s Back button menu. If the setting seems slow to change, ask about two different timers. <code>SafetyToggleTimer</code> governs the transition. <code>SafetyCooldownTimer</code> governs the wait before another switch.</p><p>Check the actual configuration before planning a practice session. Ask the host to help verify the indicator with a willing partner somewhere approved for testing. Keep weapons lowered while checking.</p>"
        },
        {
          "h": "A duel request outside a trading post",
          "body": "<p>Imagine a server that permits combat only at an arena. Another player challenges you at the trading post and their skull is visible. The indicator describes a setting. It tells you nothing about whether the trading post is inside the arena.</p><p>Decline until you have confirmed the boundary and agreed on a stopping signal. If a fight crosses it, stop and report the location, approximate time and rule in question to the moderator.</p>"
        }
      ],
      "related": [
        {
          "label": "Check multiplayer etiquette",
          "href": "/multiplayer/multiplayer-etiquette/"
        },
        {
          "label": "Set up a co-op server",
          "href": "/multiplayer/best-server-settings/"
        },
        {
          "label": "Troubleshoot a server",
          "href": "/multiplayer/server-admin-tips/"
        }
      ],
      "sources": [
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Controller Back menu change."
        },
        {
          "label": "PZwiki · Server settings",
          "url": "https://pzwiki.net/wiki/Server_settings",
          "note": "Earlier configuration reference for safety, skull visibility and the two timer names."
        },
        {
          "label": "ProjectZom · Build 42.21 multiplayer",
          "url": "https://projectzom.com/multiplayer.html",
          "note": "Personal safety and cooldown behavior in Build 42.21."
        },
        {
          "label": "HytHost · Build 42 settings",
          "url": "https://hythost.com/guides/project-zomboid-server-settings",
          "note": "Build 42 server PvP option."
        }
      ],
      "opening": "Before accepting a duel, check whether the server allows player combat, whether its safety system is active and whether the local rules allow fighting at that location.",
      "survivorTip": "Before a practice fight, agree on what happens to dropped gear and who will call a stop.",
      "sidebarTip": "When reporting a missing toggle, include the game build, input device and what the host said about the safety system.",
      "buildStatus": "PC Build 42.23 controller change. Check the active server for safety settings. The arena rule is hypothetical.",
      "lastUpdated": "2026-12-28"
    },
    {
      "id": "server-admin-tips",
      "name": "Server Admin Tips",
      "intro": "A good admin does not just ban griefers. A good admin prevents confusion before it becomes drama.",
      "heroAlt": "A survivor outside a farming supply store in the rain with a parked car and approaching zombies",
      "seo": {
        "title": "Server Admin Tips for Backups and Mod Updates | Project Zomboid",
        "description": "Check a Project Zomboid server backup, diagnose a world that looks reset and decide when to reopen a modded server after an update."
      },
      "sections": [
        {
          "h": "What to record before shutdown",
          "body": "<p>Pick a quiet window. Tell players when to log out and ask them to note their location and one distinctive item. Record the running build, active server profile, enabled mods and load order. Arrange a clean save and shutdown using your host’s controls. Take a full backup and keep an untouched copy apart from the test installation.</p>"
        },
        {
          "h": "The map looks new. Is the save gone?",
          "body": "<p>First check the profile name. In PZwiki’s Windows dedicated server example, the default profile is <code>servertest</code>. Under the server account’s Zomboid folder, look for the matching names below. Hosted panels and custom installations can use other locations.</p><ul><li><strong>Server</strong> holds <code>servertest.ini</code> and <code>servertest_<wbr>SandboxVars.lua</code> for settings.</li><li><strong>Saves/Multiplayer</strong> holds the <code>servertest</code> world folder.</li></ul><p>If your normal profile is called Riverside and the test copy loads servertest, pause there. A different profile can generate a fresh world. Check the selected name and the restored folders before declaring a wipe. These names help identify the world. Keep the complete backup for recovery.</p>"
        },
        {
          "h": "Test the restore before the update",
          "body": "<p>On an isolated copy, check the old world first if your host supports the existing version. Then try the proposed change on another copy. For each test, have the same player reconnect and compare their character, the base and the chosen crate. If only the updated copy fails, keep it closed and check the mod authors’ compatibility notes.</p><p>For example, The Indie Stone tested unmodded 42.22 saves with 42.23. The studio could not guarantee that every combination of mods would work. It also withheld the 42.22 backup branch for security reasons. A save archive alone cannot supply a missing game version.</p>"
        },
        {
          "h": "How much play would a rollback erase?",
          "body": "<p>Suppose your last usable snapshot was at 19:40 and play stopped at 20:15 on the same evening. That leaves 20 minutes before the hour plus 15 after it, or 35 minutes of progress at risk. Tell the group which snapshot you can restore and what might be lost before deciding whether to reopen.</p>"
        },
        {
          "h": "A rule players can actually apply",
          "body": "<p>For a shared garage, try this house rule. Anyone may borrow the marked supply car, but ask its driver before taking another vehicle. Record the destination and return time in group chat. If the car disappears after maintenance, check the last trip against the snapshot time before treating it as theft.</p>"
        }
      ],
      "related": [
        {
          "href": "/multiplayer/best-server-settings",
          "label": "Best Server Settings"
        },
        {
          "href": "/mods/server-mods",
          "label": "Server Mods"
        },
        {
          "href": "/mods/mod-load-order",
          "label": "Mod Load Order"
        }
      ],
      "sources": [
        {
          "label": "The Indie Stone · Build 42.23",
          "note": "Stable release and save compatibility notes.",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/"
        },
        {
          "label": "PZwiki · Dedicated server",
          "url": "https://pzwiki.net/wiki/Dedicated_server",
          "note": "42.13.0 documentation for profile names, Windows settings and world folders."
        },
        {
          "label": "PZwiki · Server settings",
          "url": "https://pzwiki.net/wiki/Server_settings",
          "note": "Configuration and sandbox filenames in earlier Build 42 documentation."
        },
        {
          "label": "The Indie Stone · Preparing for 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/prepping-for-42-23-stable/",
          "note": "Mod storage changes and compatibility cautions ahead of release."
        }
      ],
      "opening": "Before updating a live server, prove you can load a separate copy of the right world. Ask a regular player to check something only your group would recognise, like the contents of a particular crate.",
      "lastUpdated": "2026-12-24",
      "buildStatus": "PC dedicated servers. The update example covers 42.22 to 42.23. The Windows file example comes from 42.13.0 documentation.",
      "survivorTip": "Write down one thing a test player should find in the world and one thing they should have in their inventory.",
      "sidebarTip": "Keep the last known working backup separate from the copy you are testing."
    },
    {
      "id": "multiplayer-etiquette",
      "name": "Multiplayer Etiquette",
      "intro": "Most multiplayer problems start with expectations, not malice. Players fight because nobody agreed on loot, vehicles, guns or base rules.",
      "heroAlt": "Zombies climbing a white fence beside garden plots and a house.",
      "seo": {
        "title": "Project Zomboid Multiplayer Etiquette | Shared gear and chat",
        "description": "Decide who can take safehouse supplies, agree on a car handoff and choose a chat channel before giving directions in Project Zomboid.",
        "keywords": [
          "Project Zomboid multiplayer",
          "Multiplayer Etiquette"
        ]
      },
      "sections": [
        {
          "h": "A visitor can reach the medical crate",
          "body": "<p>A safehouse can have separate rules for entry and taking items. A host might let visitors through the door while restricting what they can remove. Even if both actions work, ask the residents which shelves guests can use.</p><p>Try a specific request. “May I take the bandages by the sink, or are those for the clinic?” If nobody answers, leave the crate alone. For a group base, agree on one shelf for visitors and a separate place for supplies reserved for the next trip.</p>"
        },
        {
          "h": "Choose who hears the directions",
          "body": "<p>Check the chat destination before sending a location. Where enabled, <code>/all</code> reaches the server, <code>/f</code> reaches your faction and <code>/sh</code> reaches people who share your safehouse. A guest waiting outside may miss a message sent to the household.</p><p>For one visitor, try <code>/w</code> followed by their username and a short message. Ask them to confirm a public landmark before giving further directions. If the server disables that channel, use an agreed alternative.</p>"
        },
        {
          "h": "Leave a handoff for the next driver",
          "body": "<p>Suppose the group truck is due back for a supply run. Before leaving, name the driver, the pickup point and the return time. Say whether you mean the game clock or a real time zone.</p><p>On return, report where you parked, where you left the key and whether the next driver needs fuel. If the road home is blocked, send the new pickup point to the waiting driver before logging off.</p>"
        }
      ],
      "related": [
        {
          "label": "Check safehouse membership",
          "href": "/multiplayer/co-op-survival/"
        },
        {
          "label": "Agree on combat rules",
          "href": "/multiplayer/pvp-guide/"
        },
        {
          "label": "Check host settings",
          "href": "/multiplayer/best-server-settings/"
        }
      ],
      "sources": [
        {
          "label": "PZwiki · Server settings",
          "url": "https://pzwiki.net/wiki/Server_settings",
          "note": "Earlier configuration reference for chat streams, safehouse entry and loot permissions."
        },
        {
          "label": "ProjectZom · Build 42.21 multiplayer",
          "url": "https://projectzom.com/multiplayer.html",
          "note": "Build 42 channel audiences and separate access settings."
        },
        {
          "label": "HytHost · Build 42 settings",
          "url": "https://hythost.com/guides/project-zomboid-server-settings",
          "note": "Build 42 safehouse entry and server-wide chat options."
        }
      ],
      "opening": "Ask which supplies are communal before you empty a crate or borrow a vehicle. A server may let you take something the group has set aside for a specific job.",
      "survivorTip": "If you took an item by mistake, name the item and the shelf when you return it. Someone may already be looking for it.",
      "sidebarTip": "Ask the owner before moving a parked car, even if you have access to its key.",
      "buildStatus": "PC Build 42. Channel examples follow the 42.21 reference. The shelf and vehicle agreements are suggested house rules.",
      "lastUpdated": "2026-12-28"
    }
  ]
});})();
