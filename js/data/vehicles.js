/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "vehicles": [
    {
      "id": "overview",
      "name": "Vehicles Overview",
      "intro": "Before moving supplies into a parked car, find out whether you can start it. Check the ignition from the driver’s seat, then look at the engine light, battery and fuel gauge.",
      "seo": {
        "title": "Project Zomboid Vehicles | Will this car start and get you home?",
        "description": "Check the ignition, matching key, battery and fuel before loading a car in Project Zomboid. Learn what a hotwired dashboard can tell you."
      },
      "sections": [
        {
          "h": "A key in your pocket and an empty ignition",
          "body": "<p>Each key belongs to a particular vehicle. If you can get inside, check the ignition and the glove box for this car’s key. A key from another car of the same model will not help.</p><p>If you see wires in the key slot, check the engine indicator. The wires mean someone has already hotwired the car. They stay visible with the engine off, so look for a green engine light before assuming it is running. With default PC controls, try <strong>W</strong> to start a car with its key available or the ignition already hotwired.</p>"
        },
        {
          "h": "The car still will not start",
          "body": "<p>Read the fuel gauge. If the tank is empty, plan a fuel run. If the gauge shows fuel, check whether a battery is installed and how much charge it holds in Vehicle Mechanics. A battery in good condition can still be flat.</p><p>If you bring a replacement, match the vehicle class. A sports battery will not fit a standard car. If fuel and battery checks pass, inspect the engine before spending time on another battery.</p>"
        },
        {
          "h": "Which car would you load?",
          "body": "<p>Imagine a van with the key in the glove box and a flat battery beside a smaller car that starts and has fuel. If you need to leave now, take the smaller car and pack the essentials first. Mark the van’s location and battery class so you can return with a matching charged battery.</p><p>Before committing to the trip, check that you can drive out of the parking space and turn around. If the only exit is blocked, keep your supplies with you until you have another way out.</p>"
        }
      ],
      "related": [
        {
          "label": "No matching key",
          "href": "/vehicles/how-to-hotwire-cars/"
        },
        {
          "label": "Check the battery",
          "href": "/vehicles/vehicle-maintenance/"
        },
        {
          "label": "Bring fuel to the car",
          "href": "/vehicles/fuel-guide/"
        },
        {
          "label": "Recover a stranded vehicle",
          "href": "/vehicles/towing-guide/"
        }
      ],
      "sources": [
        {
          "label": "PZwiki · Car Key",
          "url": "https://pzwiki.net/wiki/Car_Key",
          "note": "Vehicle-specific keys, ignition and glove box locations."
        },
        {
          "label": "PZwiki · Vehicle",
          "url": "https://pzwiki.net/wiki/Vehicle",
          "note": "Dashboard indicators, fuel gauge, hotwiring, pump position and towing menu."
        },
        {
          "label": "PZwiki · Car Battery",
          "url": "https://pzwiki.net/wiki/Car_Battery",
          "note": "Charge, condition, vehicle class and power use when parked."
        },
        {
          "label": "ProjectZom · Vehicles and Mechanics",
          "url": "https://projectzom.com/vehicles.html",
          "note": "Build 42 key locations, ignition, dashboard and parts inspection."
        }
      ],
      "hideHero": true,
      "survivorTip": "Switch off the headlights and radio when you park. They can drain the battery while the engine is off.",
      "sidebarTip": "If you leave a car for later, write down where it is and which part or supply you need to bring back.",
      "lastUpdated": "2026-12-28",
      "buildStatus": "PC Build 42, default controls. Dashboard and key references cover earlier Build 42 releases. Check your active controls if you have rebound the keys."
    },
    {
      "id": "how-to-hotwire-cars",
      "name": "How To Hotwire Cars",
      "intro": "Build 42.22 guide. In the driver’s seat, press V and select Hotwire Engine. You need Electrical 1 and Mechanics 2 together, or the Burglar trait. The steps below cover the unmodded 42.22 menu with default keyboard controls.",
      "heroAlt": "Cars and vans outside shops at night in Project Zomboid",
      "seo": {
        "title": "How to Hotwire Cars in Build 42.22 | Project Zomboid",
        "description": "Check hotwire requirements in Project Zomboid Build 42.22, reach the driver’s seat, use the vehicle menu and diagnose a car that still will not start.",
        "keywords": [
          "project zomboid hotwire",
          "project zomboid how to hotwire cars",
          "project zomboid burglar hotwire"
        ]
      },
      "sections": [
        {
          "h": "Can this character hotwire a car?",
          "body": "<p>In the unmodded Build 42.22 vehicle menu, the <a href=\"/occupations/burglar\">Burglar</a> trait lets you attempt this immediately. Otherwise, check both skills. <a href=\"/skills/electrical\">Electrical</a> needs to be at least level 1 and <a href=\"/skills/mechanics\">Mechanics</a> at least level 2.</p><p>For example, at Electrical 2 and Mechanics 1, spend your next training session on Mechanics. The extra Electrical level cannot replace the missing Mechanics level. At Electrical 1 and Mechanics 2 you can try, but the attempt can still fail.</p><p><strong>Using another build?</strong> The 42.23 release notes give no skill thresholds. Check your own menu before training. This guide does not establish the requirements for 42.23.</p>"
        },
        {
          "h": "Why do some instructions say Electrical 2 and Mechanics 3?",
          "body": "<p>The 42.22 vehicle menu file contains <strong>two different skill checks</strong>. The earlier condition checks for 2 and 3, but the lines that would add its hotwire choice and skill message are commented out. A separate check near line 116 adds the actual menu entries using the lower requirements above. If you are checking the script yourself, find <code>ContextMenu_VehicleHotwireSkill</code> and read the condition immediately above the two menu choices.</p><p>Try the distinction on paper with an eligible car and no Burglar trait. At Electrical 1 and Mechanics 1, train Mechanics. At Electrical 0 and Mechanics 2, train Electrical. At 1 and 2, stop training for this action. If the option is missing entirely, check your seat and keys before assuming you need another level.</p>"
        },
        {
          "h": "From the parking lot to the driver’s seat",
          "body": "<ol><li><strong>Check the area.</strong> Choose a car with a clear way out. Look on the ground nearby for a key. Once inside, check the ignition and glove box before starting a hotwire attempt.</li><li><strong>Take the wheel.</strong> With default keyboard controls, face an unlocked door and press <strong>E</strong>. If you entered on the passenger side, use <strong>Z</strong> to choose the front left seat. If a partition blocks the way, leave and try a front door.</li><li><strong>Open the vehicle menu.</strong> Press <strong>V</strong> from the driver’s seat. Choose <strong>Hotwire Engine</strong> and wait for the attempt to finish. Check the ignition icon on the dashboard for a change.</li><li><strong>Try to start the engine.</strong> After success, tap <strong>W</strong> with a clear path ahead. This is also the accelerator. Check the engine indicator before you set off.</li></ol>"
        },
        {
          "h": "What does the ignition option show?",
          "body": "<ul><li><strong>Seat options but no ignition action.</strong> Check you are in the driver’s seat. Standing beside the car or sitting in a passenger seat gives you different choices.</li><li><strong>A skill requirement.</strong> Read both levels. In 42.22 this appears in place of an active hotwire action when neither the skill combination nor the Burglar trait qualifies.</li><li><strong>Start Engine.</strong> Try starting normally. Look for the matching key in your inventory or in the ignition. Someone may already have hotwired the car. In 42.22 the <code>VehicleEasyUse</code> sandbox setting also hides the hotwire action.</li><li><strong>The attempt finished and Hotwire Engine is still available.</strong> Check your surroundings again before another attempt. Leave on foot if zombies are closing in.</li></ul>"
        },
        {
          "h": "The ignition changed but the car will not start",
          "body": "<p>A successful hotwire removes the need for a key. The ignition icon alone cannot tell you whether the engine is running. If the icon changed, check these three things before making another attempt.</p><ul><li><strong>Fuel.</strong> Look at the fuel gauge. For an empty tank, plan a <a href=\"/vehicles/fuel-guide\">fuel run</a> or choose another car.</li><li><strong>Battery.</strong> Check the remaining charge separately from the battery’s condition. A battery in good condition can still be flat.</li><li><strong>Engine.</strong> Check the engine status on the dashboard. If it indicates a broken or missing engine, switch cars or inspect the vehicle before planning repairs.</li></ul>"
        },
        {
          "h": "Before loading up",
          "list": [
            "Test the engine while you still have a clear retreat on foot.",
            "Check that your planned exit from the lot is clear of wrecks and zombies.",
            "Leave room to turn and keep a backup route in mind if the road is blocked."
          ]
        }
      ],
      "related": [
        {
          "href": "/vehicles/fuel-guide",
          "label": "Find fuel for an empty tank"
        },
        {
          "href": "/vehicles/vehicle-maintenance",
          "label": "Check the vehicle before a trip"
        },
        {
          "href": "/skills/mechanics",
          "label": "Mechanics skill"
        },
        {
          "href": "/skills/electrical",
          "label": "Electrical skill"
        },
        {
          "href": "/occupations/burglar",
          "label": "Burglar occupation"
        },
        {
          "href": "/patches",
          "label": "Build and save changes"
        }
      ],
      "sources": [
        {
          "label": "PZwiki · Controls",
          "url": "https://pzwiki.net/wiki/Controls",
          "note": "Default keyboard bindings for entering a vehicle, switching seats, opening the radial menu and accelerating."
        },
        {
          "label": "The Indie Stone · Build 42.23.0 patch notes",
          "url": "https://theindiestone.com/forums/topic/104075-42230-released-patch-notes/",
          "note": "Current release context. These notes do not specify hotwiring requirements."
        },
        {
          "label": "Project Zomboid Community Modding · 42.22 vehicle menu",
          "url": "https://github.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/blob/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/ISUI/ISVehicleMenu.lua#L109-L121",
          "note": "The active menu checks for skills, Burglar, seat, key, engine state and sandbox settings."
        },
        {
          "label": "PZwiki · Vehicle",
          "url": "https://pzwiki.net/wiki/Vehicle",
          "note": "Entry, seat controls, hotwiring, dashboard indicators and multiplayer access. Marked for 42.16."
        },
        {
          "label": "PZwiki · Burglar",
          "url": "https://pzwiki.net/wiki/Burglar",
          "note": "The occupation grants the trait that bypasses the two skill requirements. Marked for 42.21."
        },
        {
          "label": "PZwiki · Car Battery",
          "url": "https://pzwiki.net/wiki/Car_Battery",
          "note": "Charge and condition affect startup separately. Marked for 42.10."
        }
      ],
      "lastUpdated": "2026-12-18",
      "sidebarTip": "Read the ignition option before training. A missing action and a visible skill requirement call for different checks.",
      "buildStatus": "Archived guide · Build 42.22 vehicle menu",
      "survivorTip": "Test the engine before moving your supplies. Keep your escape route clear while checking the dashboard."
    },
    {
      "id": "best-vehicles",
      "name": "Best Vehicles",
      "intro": "For a two-person supply run with a big load, I’d take the Chevalier Step Van. For four people scouting a tight street, I’d take the Chevalier Dart. If you find a Franklin Valuline, count its seats before promising anyone a lift.",
      "seo": {
        "title": "Best Vehicles in Project Zomboid | Seats and Trunk Space",
        "description": "Compare the Dart, Step Van and two Valulines in Build 42.23. Work out which vehicle can bring your crew and supplies home in one trip.",
        "keywords": [
          "Project Zomboid best vehicles",
          "Step Van trunk capacity",
          "Franklin Valuline seats",
          "Chevalier Dart"
        ]
      },
      "sections": [
        {
          "h": "Can four people bring back 45 units of loot?",
          "body": "<p>Count the driver among the four. Assume all seats are usable, the trunk starts empty and the entire load must go in the trunk. Use the listed capacities for this first pass.</p><p>The Dart seats four but has only 40 units of trunk space. Five units would have to stay behind. A Step Van has 160 units of space but just two seats. It would leave two people without a ride.</p><p>Look inside the Valuline. The passenger version (VanSeats) has six seats and a 50-unit trunk. Everyone fits, with two seats and five units to spare. The cargo version (Van) has 130 units of space but only two seats.</p>"
        },
        {
          "h": "When the Step Van wins",
          "body": "<p>Now send just the driver and a helper to collect 140 units. The cargo Valuline falls ten short. The Step Van has 20 units to spare, so I’d use it for the pickup.</p><p>Check the actual trunk before loading. Damage can reduce its capacity. If the panel shows a limit of 150 and your tools already take up 15, only 135 remain. You need to clear five units of space or trim the pickup by five.</p>"
        },
        {
          "h": "When to take the Dart",
          "body": "<p>On a scouting trip, the Dart’s nimble handling matters more to me than a big trunk. I’d drive to the first open junction, check where I can turn around and mark the route for the return trip. If I can’t find a good turning spot for a van, I’d plan a pickup at the junction.</p><p>Suppose the same four people come back with just 35 units of supplies. The Dart now has five units to spare. Check the fuel gauge and try the engine before moving the bags.</p>"
        }
      ],
      "related": [
        {
          "href": "/vehicles/vehicle-maintenance",
          "label": "Vehicle Maintenance"
        },
        {
          "href": "/vehicles/fuel-guide",
          "label": "Fuel Guide"
        },
        {
          "href": "/skills/mechanics",
          "label": "Mechanics Skill"
        },
        {
          "href": "/maps/louisville",
          "label": "Louisville Guide"
        },
        {
          "label": "Report a correction",
          "href": "/contact/"
        }
      ],
      "sources": [
        {
          "label": "PinDrop · Build 42.23 vehicle data",
          "url": "https://pindrop.gg/project-zomboid/vehicles",
          "note": "Seats and trunk sizes from vehicle scripts. Compare Van and VanSeats under Franklin Valuline."
        },
        {
          "label": "PZwiki · Chevalier Dart",
          "url": "https://pzwiki.net/wiki/Chevalier_Dart",
          "note": "Four seats, handling and hatchback storage."
        },
        {
          "label": "PZwiki · Chevalier Step Van",
          "url": "https://pzwiki.net/wiki/Chevalier_Step_Van",
          "note": "Two seats and rear storage."
        },
        {
          "label": "PZwiki · Franklin Valuline",
          "url": "https://pzwiki.net/wiki/Franklin_Valuline",
          "note": "Standard cargo model."
        },
        {
          "label": "PZwiki · Trunk",
          "url": "https://pzwiki.net/wiki/Trunk",
          "note": "How damage reduces capacity."
        }
      ],
      "hideHero": true,
      "sidebarTip": "Count the seats you need on the way home. A friend you plan to collect also needs a place to sit.",
      "survivorTip": "Write down the free trunk space after packing your tools. Use that number when you decide what to bring home.",
      "lastUpdated": "2026-12-30",
      "buildStatus": "Project Zomboid on PC, Build 42.23. Standard vehicle scripts.",
      "modNote": "Storage figures are trunk capacity in encumbrance units. Examples exclude seat storage, glove boxes, trailers and capacity bonuses or penalties unless stated. PZwiki references cover earlier Build 42 releases."
    },
    {
      "id": "vehicle-maintenance",
      "name": "Vehicle Maintenance",
      "intro": "A battery can be in good condition and still be flat. Open Vehicle Mechanics and read the remaining charge before looking for a replacement.",
      "hideHero": true,
      "seo": {
        "title": "Project Zomboid Vehicle Maintenance | Batteries, Engines and Tires",
        "description": "Check why your car will not start, distinguish battery charge from condition and decide whether to pump or replace a worn tire.",
        "keywords": [
          "project zomboid mechanics",
          "car battery charger",
          "engine quality",
          "tire pressure"
        ]
      },
      "lastUpdated": "2026-12-31",
      "buildStatus": "Build 42.23 stable · PC single-player",
      "sections": [
        {
          "h": "Check a car that will not start",
          "body": "<p>Walk up to the hood and press <strong>E</strong> with default controls. In Vehicle Mechanics, check whether the battery is present and how much charge remains. Confirm the car also has <a href=\"/vehicles/fuel-guide/\">gasoline in the tank</a>.</p><p>A running engine recharges the battery. Lights and the radio can drain it with the engine off. Switch them off before leaving the car.</p><p>Leave room to stand beside the part you want to fix. Build 42.23 corrected hood and trunk repairs so your survivor walks up to the vehicle and faces it.</p>"
        },
        {
          "h": "Recharge or replace the battery",
          "body": "<p>For a flat battery, use a screwdriver to remove it. Put the battery in your main inventory, place a Car Battery Charger on a powered tile, then right-click the charger and choose the battery charging option.</p><p>Suppose the battery has 62% condition and 10% charge. Charging to 80% adds <strong>70 percentage points</strong> of charge. Condition stays at 62%. If you bring a replacement, match the vehicle class. A sport battery will not fit a standard car.</p>"
        },
        {
          "h": "Compare engine condition and quality",
          "body": "<p>Select the engine and check its quality separately from its condition. Spare Engine Parts can restore condition, but the engine keeps the quality it rolled when the vehicle spawned. Quality affects the chance of a successful start.</p><p>Check the repair requirements before you spend parts. The engine repair action checks for a wrench, engine parts and enough Mechanics skill for that vehicle. If the car needs a trip back to your garage, <a href=\"/vehicles/towing-guide/\">line up a tow</a>.</p>"
        },
        {
          "h": "Decide what to do with a low tire",
          "body": "<p>Check pressure and condition separately. For low pressure, have a Tire Pump ready and right-click the wheel in Vehicle Mechanics to inflate it. Watch the pressure reading as you work.</p><p>A worn tire loses grip. For a replacement, bring a tire of the same vehicle class, a jack and a lug wrench. If you also need to reach the brake or suspension on that wheel, do that work while the tire is off.</p>"
        }
      ],
      "survivorTip": "Before taking a spare from a donor car, compare the vehicle classes. A charged battery from the wrong class still leaves you stranded.",
      "sidebarTip": "Charging a battery increases its remaining charge. Check condition separately.",
      "related": [
        {
          "href": "/vehicles/fuel-guide/",
          "label": "Check the pump and siphoning kit"
        },
        {
          "href": "/vehicles/towing-guide/",
          "label": "Bring a stranded vehicle home"
        },
        {
          "href": "/skills/electrical/#generator",
          "label": "Estimate generator runtime"
        },
        {
          "href": "/contact/",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Stable release on December 14, 2026."
        },
        {
          "label": "The Indie Stone · 42.23 notes",
          "url": "https://theindiestone.com/forums/topic/104075-42230-released-patch-notes/",
          "note": "Hood and trunk repair interactions."
        },
        {
          "label": "PZwiki · Mechanics",
          "url": "https://pzwiki.net/wiki/Mechanics",
          "note": "Build 42.18 inspection and engine repairs."
        },
        {
          "label": "Vehicle Mechanics · Build 42.22",
          "url": "https://raw.githubusercontent.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/ISUI/ISVehicleMechanics.lua",
          "note": "Charge display, quality, tools and repair checks."
        },
        {
          "label": "PZwiki · Car Battery",
          "url": "https://pzwiki.net/wiki/Car_Battery",
          "note": "Starting, class matching and screwdriver removal."
        },
        {
          "label": "PZwiki · Car Battery Charger",
          "url": "https://pzwiki.net/wiki/Car_Battery_Charger",
          "note": "Powered tile and charge versus condition."
        },
        {
          "label": "PZwiki · Engine",
          "url": "https://pzwiki.net/wiki/Engine",
          "note": "Condition, quality and starting."
        },
        {
          "label": "PZwiki · Tire",
          "url": "https://pzwiki.net/wiki/Tire",
          "note": "Grip, part classes and replacement tools."
        },
        {
          "label": "PZwiki · Tire Pump",
          "url": "https://pzwiki.net/wiki/Tire_Pump",
          "note": "Inflating from the wheel menu."
        }
      ],
      "modNote": "Unmodded vehicles. The panel and tool checks use the 42.22 menu and earlier Build 42 part references. Check the requirements on the selected part in your save."
    },
    {
      "id": "fuel-guide",
      "name": "Fuel Guide",
      "intro": "If the pump will fill a gas can but your car has no refuel option, check the cap side and your parking distance first.",
      "heroImage": "/assets/images/build42/crafting-overhaul.jpg",
      "heroAlt": "A car on a dark road in Project Zomboid",
      "seo": {
        "title": "Project Zomboid Fuel Guide | Gas Pumps and Siphoning",
        "description": "Find the fuel cap, check power at a gas station, siphon gasoline with a hose and plan a fuel run around your generator reserve.",
        "keywords": [
          "project zomboid gas station",
          "siphon gasoline",
          "rubber hose",
          "generator fuel"
        ]
      },
      "lastUpdated": "2026-12-17",
      "buildStatus": "Build 42.23 stable · PC single-player",
      "sections": [
        {
          "h": "Line up the fuel cap",
          "body": "<p>Stop the engine and check that the tank has room. The arrow on the fuel gauge points to the cap side. Park with that side close to the pump and keep the path to the cap clear.</p><p>Stand beside the car, open the vehicle menu with <strong>V</strong> and look for the pump refuel action. If it is missing, try filling an empty gas can at the same pump. A successful fill points you back to the car. You can also pour that gasoline into the tank.</p>"
        },
        {
          "h": "Get a pump working after the power shuts off",
          "body": "<p>Check <strong>Generator Working in Exterior</strong> in the sandbox settings. A generator can power outdoor pump tiles when that setting is enabled. Pumps can also start empty, so try another pump before spending more fuel on a dry one.</p><p>Bring starting fuel and check that your survivor knows how to connect a generator. Place it outdoors near the pumps, connect it and add fuel while it is off. Start it and check Generator Info for the pump. Keep enough gasoline for the return drive separate.</p>"
        },
        {
          "h": "Siphon from a parked car",
          "body": "<p>Bring a <strong>rubber hose</strong> and an empty gas can. Leave room in your inventory. With the donor engine off, open the vehicle menu beside a car that still has gasoline and choose the siphon action.</p><p>Build 42.23 puts away a hose or fluid container after use if it was unequipped when you started. Check the can’s contents before repeating the action.</p><p>If your car has fuel but still refuses to start, <a href=\"/vehicles/vehicle-maintenance/\">check the battery charge</a>.</p>"
        },
        {
          "h": "How long can you leave the generator at home?",
          "body": "<p>Suppose the fuel reading drops from 52% to 46% over four in-game hours with the same appliances running. That is six percentage points in four hours, or 1.5 points per hour. Keeping a 16% reserve leaves 30 points to spend.</p><p>At that rate, <strong>30 ÷ 1.5 = 20</strong> in-game hours remain before the reserve. An 18-hour round trip leaves two hours for delays. Try your own readings in the <a href=\"/skills/electrical/#generator\">generator fuel calculator</a>. Measure again if the load changes.</p>"
        }
      ],
      "survivorTip": "Keep an empty can handy at the station. It lets you test the pump without moving the car again.",
      "sidebarTip": "Check which side of the car has the fuel cap before pulling up to the pump.",
      "related": [
        {
          "href": "/skills/electrical/#generator",
          "label": "Estimate generator runtime"
        },
        {
          "href": "/vehicles/vehicle-maintenance/",
          "label": "Check the battery and tires"
        },
        {
          "href": "/vehicles/towing-guide/",
          "label": "Bring a stranded vehicle home"
        },
        {
          "href": "/contact/",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Stable release on December 14, 2026."
        },
        {
          "label": "The Indie Stone · 42.23 notes",
          "url": "https://theindiestone.com/forums/topic/104075-42230-released-patch-notes/",
          "note": "Changes after siphoning or filling a container."
        },
        {
          "label": "PinDrop · Build 42.23 settings",
          "url": "https://pindrop.gg/project-zomboid/sandbox-settings",
          "note": "Exterior generators and the chance of an empty pump."
        },
        {
          "label": "PZwiki · Gas pump",
          "url": "https://pzwiki.net/wiki/Gas_pump",
          "note": "Pump power and fuel availability."
        },
        {
          "label": "PZwiki · Generator",
          "url": "https://pzwiki.net/wiki/Generator",
          "note": "Connection, outdoor use and the info panel."
        },
        {
          "label": "PZwiki · Vehicle",
          "url": "https://pzwiki.net/wiki/Vehicle",
          "note": "Build 42.16 vehicle controls, fuel gauge and towing."
        },
        {
          "label": "Vehicle menu · Build 42.22",
          "url": "https://raw.githubusercontent.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/ISUI/ISVehicleMenu.lua",
          "note": "Archived game script for fuel and towing options."
        },
        {
          "label": "PZwiki · Rubber Hose",
          "url": "https://pzwiki.net/wiki/Rubber_Hose",
          "note": "The siphoning tool."
        },
        {
          "label": "PZwiki · Gas Can",
          "url": "https://pzwiki.net/wiki/Gas_Can",
          "note": "Filling a can and adding gasoline to a vehicle."
        }
      ],
      "modNote": "The fuel menu steps use the 42.22 script and earlier Build 42 references. The equipment change is from 42.23. The runtime estimate assumes steady use and a working generator."
    },
    {
      "id": "towing-guide",
      "name": "Towing Guide",
      "intro": "Back your tow car toward the front of the stranded car. Get out, stand between them and open the vehicle menu with V. No tow rope is required.",
      "heroImage": "/assets/images/vehicles/towing-guide.jpg",
      "heroAlt": "A group of vehicles outside storefronts at night in Project Zomboid",
      "seo": {
        "title": "How to Tow a Car in Project Zomboid | Attach and Detach",
        "description": "Line up two cars, find the attach action in the vehicle menu, fix a blocked hitch and plan the return trips for multiple cars.",
        "keywords": [
          "project zomboid towing",
          "attach a car",
          "detach vehicle",
          "hitch access"
        ]
      },
      "lastUpdated": "2026-12-17",
      "buildStatus": "Build 42.23 stable · PC single-player",
      "sections": [
        {
          "h": "Connect the two cars",
          "body": "<p>Start with both cars facing the same way. Put the rear of the working car close to the front of the other one. Leave the survivor a way into the gap from the side.</p><p>Face the tow car and press <strong>V</strong>. Choose the attach option marked with a plus sign. Check the vehicle names before confirming, especially if another car is parked close by. Wait for the attachment action to finish before driving.</p>"
        },
        {
          "h": "Why is the plus sign missing?",
          "body": "<p>If the menu offers <strong>Detach</strong>, one of the cars is already linked. Disconnect the existing pair before trying another car.</p><p>If there is no attach option, line up the ends again and move closer in small steps. If you can select the action but your survivor cannot reach the connection, clear a path on either side of the hitch. The game checks both sides for a place to stand.</p>"
        },
        {
          "h": "Test the pull and disconnect",
          "body": "<p>Try a short, straight pull before taking the car across town. Low tire pressure on either car can slow the tow. <a href=\"/vehicles/vehicle-maintenance/\">Check both sets of tires</a> before changing tow cars.</p><p>Stop at the destination with space to walk between the vehicles. Get out, return to the connection and open the vehicle menu. Choose the detach action marked with a minus sign. Check that the cars are separate before parking.</p>"
        },
        {
          "h": "Count the return trips",
          "body": "<p>One tow car can pull one other car at a time. Suppose you start beside three stranded cars and want all three at the same garage. With one tow car you need three loaded trips and two solo returns to the pickup point.</p><p>That makes <strong>3 + 2 = 5</strong> one-way legs. The last trip ends at the garage. If you only have time for two legs, you can deliver the first car and return to the pickup point, but the second car still needs a trip.</p>"
        }
      ],
      "survivorTip": "Clear a walking route beside the hitch at the garage before you park the first car. You will need that space to disconnect it.",
      "sidebarTip": "An existing connection changes the vehicle menu. Look for Detach before trying a new tow.",
      "related": [
        {
          "href": "/vehicles/vehicle-maintenance/",
          "label": "Check the battery and tires"
        },
        {
          "href": "/vehicles/fuel-guide/",
          "label": "Check the pump and siphoning kit"
        },
        {
          "href": "/guides/helicopter-event/",
          "label": "Check the helicopter warning before leaving"
        },
        {
          "href": "/contact/",
          "label": "Report a correction"
        }
      ],
      "sources": [
        {
          "label": "The Indie Stone · Build 42.23",
          "url": "https://projectzomboid.com/blog/news/2026/12/build-42-23-released/",
          "note": "Stable release on December 14, 2026."
        },
        {
          "label": "PZwiki · Vehicle",
          "url": "https://pzwiki.net/wiki/Vehicle",
          "note": "Build 42.16 vehicle controls, fuel gauge and towing."
        },
        {
          "label": "Vehicle menu · Build 42.22",
          "url": "https://raw.githubusercontent.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/ISUI/ISVehicleMenu.lua",
          "note": "Archived game script for fuel and towing options."
        },
        {
          "label": "Hitch access · Build 42.22",
          "url": "https://raw.githubusercontent.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/ISVehicleTrailerUtils.lua",
          "note": "Nearby vehicles and access checks on both sides."
        },
        {
          "label": "Attachment action · Build 42.22",
          "url": "https://raw.githubusercontent.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/TimedActions/ISAttachTrailerToVehicle.lua",
          "note": "How the timed connection starts and finishes."
        }
      ],
      "modNote": "Two ordinary cars, single-player and default controls. Menu steps use the 42.22 game scripts and 42.16 vehicle reference. Server settings, wrecks and mods are outside this example."
    }
  ],
  "vehicleDirectory": {
    "lastUpdated": "2026-12-31",
    "buildStatus": "Project Zomboid on PC, Build 42. The menu reference is from 42.22. Check your own build for hotwiring requirements.",
    "sidebarTip": "Write down what you saw on the dashboard before walking back to base for parts.",
    "cards": {
      "overview": "You found a parked car. Read the dashboard and decide whether to load it or keep looking.",
      "how-to-hotwire-cars": "No key fits. Check the driver’s seat menu and skill requirements in Build 42.22.",
      "best-vehicles": "You have a choice of cars. Compare the space you need for a supply trip with the room you have to turn.",
      "vehicle-maintenance": "The car has fuel. Check battery charge, engine readings and tire pressure before collecting parts.",
      "fuel-guide": "A pump fills your can but the car has no refuel option. Find the cap side and check the distance.",
      "towing-guide": "You have a second car. Check where to stand to connect the vehicles and how to detach them."
    },
    "sources": [
      {
        "label": "PZwiki · Vehicle",
        "url": "https://pzwiki.net/wiki/Vehicle",
        "note": "Dashboard indicators, fuel gauge, hotwiring, pump position and towing menu."
      },
      {
        "label": "PZwiki · Car Battery",
        "url": "https://pzwiki.net/wiki/Car_Battery",
        "note": "Charge, condition, vehicle class and power use when parked."
      },
      {
        "label": "PZwiki · Mechanics",
        "url": "https://pzwiki.net/wiki/Mechanics",
        "note": "Opening the vehicle inspection panel."
      },
      {
        "label": "PZwiki · Engine",
        "url": "https://pzwiki.net/wiki/Engine",
        "note": "Engine condition, quality and starting."
      },
      {
        "label": "Vehicle Mechanics · Build 42.22",
        "url": "https://raw.githubusercontent.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/ISUI/ISVehicleMechanics.lua",
        "note": "Fuel and battery readings in the inspection panel."
      },
      {
        "label": "Vehicle menu · Build 42.22",
        "url": "https://raw.githubusercontent.com/Project-Zomboid-Community-Modding/ProjectZomboid-Vanilla-Lua/3b21e63fe4905a0a300a4021d05d01a9bb534729/client/Vehicles/ISUI/ISVehicleMenu.lua",
        "note": "Key, hotwire and fuel interactions."
      }
    ]
  }
});})();
