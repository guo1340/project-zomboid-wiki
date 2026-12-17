/* Auto-generated lightweight Project Zomboid data chunk. */
(function(){const root=typeof window!=='undefined'?window:globalThis;root.WikiData=root.WikiData||{};Object.assign(root.WikiData,{
  "vehicles": [
    {
      "id": "overview",
      "name": "Vehicles Overview",
      "intro": "A working car is not just transportation. It is escape, storage, scouting, generator-hauling, and a way to abandon a doomed neighbourhood before pride turns into a bite wound.",
      "heroAlt": "Abandoned car on a Project Zomboid road used for the vehicle survival guide",
      "seo": {
        "title": "Vehicles Guide | Project Zomboid Survival Wiki",
        "description": "Learn why vehicles matter in Project Zomboid, how to choose a car, manage fuel, avoid noise mistakes, and survive long-distance travel.",
        "keywords": [
          "project zomboid vehicles",
          "project zomboid cars",
          "project zomboid vehicle guide"
        ]
      },
      "sections": [
        {
          "h": "Why Vehicles Change The Whole Run",
          "body": "<p>New players treat cars as optional. Experienced survivors treat mobility as insurance. A working car lets you choose your fights, scout safely, haul a generator across the map, and walk away from a base that is no longer worth defending.</p><p>If the helicopter event, a migration wave, or a failed loot run ruins your area, a car lets you leave instead of trying to win a fight you never needed to have.</p>"
        },
        {
          "h": "What Makes A Good Vehicle",
          "list": [
            "Enough cargo space for real loot runs",
            "Decent engine condition",
            "Usable tyres",
            "Enough fuel to move immediately",
            "Windows and doors that are not already ruined",
            "Trunk capacity for a generator or base supplies"
          ],
          "body": "<p>Avoid cars boxed in by wrecks, cars surrounded by zombies, cars with terrible engine condition, and cars that would need loud repairs in an unsafe area before they will even move.</p>"
        },
        {
          "h": "Beginner Mistakes",
          "list": [
            "Starting the engine in a dense area with no planned exit",
            "Attracting a crowd with engine noise or an accidental horn",
            "Driving too fast through wreck-strewn roads",
            "Relying on a single vehicle with no spare parts",
            "Forgetting that bad tyres turn an escape into a crash"
          ],
          "body": "<p>Almost every early vehicle disaster is one of these. None of them are bad luck.</p>"
        },
        {
          "h": "Long-Term Survival Value",
          "body": "<p>Cars matter more as the run goes on. Long-distance loot runs, generator transport, spare-part hunting, fuel storage and safe map movement all depend on mobility. A survivor with a working vehicle network has options. A survivor stuck on foot has problems.</p>"
        }
      ],
      "related": [
        {
          "href": "/skills/mechanics",
          "label": "Mechanics Skill"
        },
        {
          "href": "/vehicles/how-to-hotwire-cars",
          "label": "How To Hotwire Cars"
        },
        {
          "href": "/vehicles/fuel-guide",
          "label": "Fuel Guide"
        },
        {
          "href": "/guides/first-week",
          "label": "Surviving The First Week"
        }
      ],
      "sources": [
        "steamStore",
        "pzwiki"
      ]
    },
    {
      "id": "how-to-hotwire-cars",
      "name": "How To Hotwire Cars",
      "intro": "Sit in the driver’s seat, press V and choose Hotwire Engine. The Build 42.22 menu requires Electrical 1 and Mechanics 2 together, or Burglar. On 42.23, check the requirement shown in your save.",
      "heroAlt": "Cars and vans outside shops at night in Project Zomboid",
      "seo": {
        "title": "How To Hotwire Cars | Project Zomboid Survival Wiki",
        "description": "Check hotwire requirements in Project Zomboid, reach the driver’s seat, use the vehicle menu and diagnose a car that still will not start.",
        "keywords": [
          "project zomboid hotwire",
          "project zomboid how to hotwire cars",
          "project zomboid burglar hotwire"
        ]
      },
      "sections": [
        {
          "h": "Can this character hotwire a car?",
          "body": "<p>In the unmodded Build 42.22 vehicle menu, the <a href=\"/occupations/burglar\">Burglar</a> trait lets you attempt this immediately. Otherwise, check both skills. <a href=\"/skills/electrical\">Electrical</a> needs to be at least level 1 and <a href=\"/skills/mechanics\">Mechanics</a> at least level 2.</p><p>For example, at Electrical 2 and Mechanics 1, spend your next training session on Mechanics. The extra Electrical level cannot replace the missing Mechanics level. At Electrical 1 and Mechanics 2 you can try, but the attempt can still fail.</p><p><strong>Playing on 42.23?</strong> The release notes give no skill thresholds. In a stopped car with the engine off and no matching key, check the ignition option in the driver’s radial menu before spending time training. Follow the requirement your game displays.</p>"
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
      "lastUpdated": "2026-12-17",
      "buildStatus": "42.23 stable · Hotwire requirements checked against 42.22",
      "survivorTip": "In multiplayer, other players can use a hotwired car without a key. Agree on a parking spot before leaving supplies inside."
    },
    {
      "id": "best-vehicles",
      "name": "Best Vehicles",
      "intro": "There is no single best car. The best vehicle depends on what you need today — and a flashy car with no fuel and ruined tyres is just a coffin with windows.",
      "heroAlt": "A row of parked Project Zomboid vehicles compared for survival use",
      "seo": {
        "title": "Best Vehicles | Project Zomboid Survival Wiki",
        "description": "Compare the best vehicle types in Project Zomboid for storage, speed, durability, fuel use, towing, and long-term survival.",
        "keywords": [
          "project zomboid best vehicles",
          "project zomboid best car",
          "project zomboid vehicle tier list"
        ]
      },
      "sections": [
        {
          "h": "There Is No Single Best Car",
          "body": "<p>A fast car is great until you need to haul a generator. A van is great until you try to thread it through wrecked Louisville streets. Pick the vehicle for the job in front of you, not the one that looks the coolest.</p>"
        },
        {
          "h": "Best For Loot Runs",
          "body": "<p>Use vans, trucks and vehicles with high trunk capacity. They carry tools, food, weapons, spare parts and heavy base supplies in one trip. The weakness: larger vehicles are harder to manoeuvre and dangerous on tight urban roads.</p>"
        },
        {
          "h": "Best For Scouting",
          "body": "<p>Use smaller cars with decent speed and handling. Scouting is about getting in, reading the danger and getting out — you do not need huge storage for an information run. The weakness: small cars survive fewer repeated zombie impacts.</p>"
        },
        {
          "h": "Best For Base Supply Runs",
          "body": "<p>Use cargo vans, pickup trucks, or anything with large storage and enough durability. Generators, planks, metalworking gear and water containers get heavy fast, and a single sturdy hauler beats three nervous trips.</p>"
        },
        {
          "h": "Best For City Driving",
          "body": "<p>Use smaller vehicles. Louisville and dense towns punish wide turns — a bulky vehicle gets trapped between wrecks and zombie clusters exactly when you most need to move.</p>"
        },
        {
          "h": "What To Prioritise",
          "list": [
            "Engine condition",
            "Fuel availability",
            "Tyre condition",
            "Storage capacity",
            "Handling",
            "Durability",
            "Noise"
          ],
          "body": "<p>Rank candidates in roughly that order. Engine and fuel decide whether the car moves at all; everything else decides how well.</p>"
        },
        {
          "h": "Beginner Mistake",
          "mistake": "Do not fall in love with a car because it looks cool. A flashy car with no fuel and ruined tyres will get you killed faster than no car at all."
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
        }
      ],
      "sources": [
        "steamStore",
        "pzwiki"
      ]
    },
    {
      "id": "vehicle-maintenance",
      "name": "Vehicle Maintenance",
      "intro": "Vehicle maintenance does not feel urgent until the car fails during a horde escape. By then, the lesson is usually permanent.",
      "heroAlt": "A Project Zomboid garage scene representing vehicle repair and maintenance",
      "seo": {
        "title": "Vehicle Maintenance Guide | Project Zomboid Survival Wiki",
        "description": "Learn how to maintain vehicles in Project Zomboid, what parts matter most, and how the Mechanics skill affects long-term survival.",
        "keywords": [
          "project zomboid mechanics",
          "project zomboid vehicle repair",
          "project zomboid car maintenance"
        ]
      },
      "sections": [
        {
          "h": "Maintenance Is Boring Until It Saves Your Life",
          "body": "<p>A neglected car is a countdown timer. The trip where it finally matters is rarely a calm one — it is the horde escape, the long supply run, the rainy night far from base. Maintenance is how you make sure the timer never runs out at the worst moment.</p>"
        },
        {
          "h": "Parts To Watch",
          "list": [
            "Engine condition",
            "Battery charge",
            "Tyre condition",
            "Brakes",
            "Suspension",
            "Windshield and windows",
            "Trunk condition"
          ],
          "body": "<p>Engine and tyres are the survival-critical pair. The rest degrade your control and protection, which still gets people killed — just more slowly.</p>"
        },
        {
          "h": "Mechanics XP Strategy",
          "body": "<p>Read <a href=\"/skills/mechanics\">Mechanics</a> skill books when you find them, inspect vehicles regularly, and remove and reinstall parts you can safely handle to build XP. Practise in a cleared area, never beside a horde — a failed part job under pressure is how a routine task becomes a death.</p>"
        },
        {
          "h": "Long-Term Vehicle Setup",
          "list": [
            "Spare gas cans",
            "A spare battery",
            "Spare tyres",
            "Tools",
            "Emergency food and water",
            "A backup weapon",
            "Medical supplies"
          ],
          "body": "<p>Keep this kit in the trunk of any vehicle you rely on. A car is also a mobile cache, and the day something goes wrong far from base you will be glad it was stocked.</p>"
        },
        {
          "h": "Survivor Tip",
          "tip": "A survivor with two decent cars is safer than a survivor with one perfect car."
        }
      ],
      "related": [
        {
          "href": "/skills/mechanics",
          "label": "Mechanics Skill"
        },
        {
          "href": "/skills/electrical",
          "label": "Electrical Skill"
        },
        {
          "href": "/vehicles/best-vehicles",
          "label": "Best Vehicles"
        },
        {
          "href": "/occupations/mechanic",
          "label": "Mechanic Occupation"
        }
      ],
      "sources": [
        "steamStore",
        "pzwiki"
      ]
    },
    {
      "id": "fuel-guide",
      "lastUpdated": "2026-12-17",
      "name": "Fuel Guide",
      "intro": "Fuel is not just for cars. It supports generators, loot runs, base relocation and long-term survival. Once the power shuts off, fuel access becomes one of the most important map-control problems you have.",
      "heroAlt": "An abandoned Project Zomboid gas station used for the fuel survival guide",
      "seo": {
        "title": "Fuel Guide | Project Zomboid Survival Wiki",
        "description": "Learn how fuel works in Project Zomboid, how to manage gas stations, generators, gas cans, and long-term vehicle survival.",
        "keywords": [
          "project zomboid fuel",
          "project zomboid gas station",
          "project zomboid generator fuel"
        ]
      },
      "sections": [
        {
          "h": "Fuel Is A Strategic Resource",
          "body": "<p>Treat fuel like ammunition: finite, valuable and worth planning around. Cars, generators, base relocation and far-flung loot runs all draw on the same shrinking pool once the pumps stop working.</p>"
        },
        {
          "h": "Early Fuel Priorities",
          "list": [
            "Find and keep gas cans",
            "Mark nearby gas stations on your mental map",
            "Find or move a generator",
            "Secure a safe route to a fuel source",
            "Avoid wasting fuel on unnecessary trips"
          ]
        },
        {
          "h": "Gas Station Strategy",
          "body": "<p>A gas station near your base is valuable, but it also concentrates risk. If zombies gather around the pumps, clearing the area safely matters more than rushing one more refill. After the grid fails you can power a pump with a generator. Bring enough fuel to start it and to get home if that station runs dry.</p>"
        },
        {
          "h": "Generator Connection",
          "body": "<p>Keep the generator outside and check the powered devices before heading out. The <a href=\"/skills/electrical#generator\">generator runtime calculator</a> uses two fuel readings to estimate the time you have before reaching your reserve. Allow extra time for the drive back, a blocked road or a night away.</p>"
        },
        {
          "h": "Beginner Mistake",
          "mistake": "Do not drive everywhere just because you can. Every trip spends fuel, creates noise, and risks vehicle damage. Walk the short trips; save the tank for the trips that matter."
        }
      ],
      "related": [
        {
          "href": "/skills/electrical",
          "label": "Electrical Skill"
        },
        {
          "href": "/vehicles/best-vehicles",
          "label": "Best Vehicles"
        },
        {
          "href": "/guides/surviving-winter",
          "label": "How To Survive Winter"
        },
        {
          "href": "/maps/best-base-locations",
          "label": "Best Base Locations"
        }
      ],
      "sources": [
        "generator",
        "power42",
        "pzwiki"
      ]
    },
    {
      "id": "towing-guide",
      "name": "Towing Guide",
      "intro": "Towing lets you move wrecks, rescue broken cars and bring useful vehicles back to base. It also makes driving slower, louder and harder to control.",
      "heroAlt": "A Project Zomboid vehicle towing another car along a rural road",
      "seo": {
        "title": "Towing Guide | Project Zomboid Survival Wiki",
        "description": "Learn when towing is worth it in Project Zomboid, how to move broken cars, and what mistakes make towing dangerous.",
        "keywords": [
          "project zomboid towing",
          "project zomboid tow car",
          "project zomboid move vehicles"
        ]
      },
      "sections": [
        {
          "h": "Towing Is Useful, But Not Always Safe",
          "body": "<p>Towing is a genuine tool — it clears roads, rescues stranded vehicles and lets you build a fleet. But a towed load turns every handling weakness into a bigger one. Plan towing trips; never improvise them under pressure.</p>"
        },
        {
          "h": "Good Uses For Towing",
          "list": [
            "Clearing a blocked road near your base",
            "Moving a good car that has no fuel or a dead battery",
            "Bringing a repair project home",
            "Removing wrecks from access points",
            "Moving storage vehicles into a fenced compound"
          ]
        },
        {
          "h": "Bad Uses For Towing",
          "list": [
            "Towing through dense urban streets",
            "Towing while tired or panicked",
            "Towing without scouting the route first",
            "Towing through unknown zombie density",
            "Towing during helicopter-event chaos"
          ]
        },
        {
          "h": "Survivor Tip",
          "tip": "Scout the route first. Towing turns every mistake into a slower mistake — and slow mistakes are the ones zombies catch up to."
        }
      ],
      "related": [
        {
          "href": "/vehicles/vehicle-maintenance",
          "label": "Vehicle Maintenance"
        },
        {
          "href": "/skills/mechanics",
          "label": "Mechanics Skill"
        },
        {
          "href": "/guides/helicopter-event",
          "label": "Helicopter Event Guide"
        },
        {
          "href": "/maps/best-base-locations",
          "label": "Best Base Locations"
        }
      ],
      "sources": [
        "steamStore",
        "pzwiki"
      ]
    }
  ]
});})();
