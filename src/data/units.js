import { AmtracIcon, BicycleIcon, CamelIcon, CavalryIcon, InfantryIcon, LineAntiAirIcon, LineAntiTankIcon, LineArmouredCarIcon, LineArtilleryIcon, LineRocketArtilleryIcon, MarineIcon, MechanisedInfantryIcon, MotorisedAntiAirIcon, MotorisedAntiTankIcon, MotorisedArtilleryIcon, MotorisedInfantryIcon, MotorisedRocketArtilleryIcon, MountaineerIcon, ParatroopIcon, PenalInfantryIcon, SupportAntiAirIcon, SupportAntiTankIcon, SupportArtilleryIcon, TruckMountedRocketArtilleryIcon } from "../icons/regimentIcons";

export const regiments = [
    {
        "unitName": "amphibious_armor",
        icon: null,
        "abbreviation": "ATK",
        "sprite": "amphibious_armor",
        "map_icon_category": "armored",
        "priority": 2501,
        "ai_priority": 2000,
        "active": true,
        "special_forces": true,
        "marines": true,
        "type": [
            "armor"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "amphibious_tank_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "training_time": 180,
        "max_strength": 2,
        "weight": 1,
        "supply_consumption": 0.2,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "plains": {
            "attack": -0.1,
            "movement": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "marsh": {
            "attack": 0.3
        },
        "river": {
            "attack": 0.4
        },
        "amphibious": {
            "attack": 0.6
        }
    },
    {
        "unitName": "amphibious_light_armor",
        icon: null,
        "abbreviation": "LAM",
        "sprite": "amphibious_armor",
        "map_icon_category": "armored",
        "priority": 2501,
        "ai_priority": 2000,
        "active": true,
        "special_forces": true,
        "marines": true,
        "type": [
            "armor",
            "amphibious"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "light_tank_amphibious_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "training_time": 180,
        "max_strength": 2,
        "weight": 1,
        "supply_consumption": 0.2,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "plains": {
            "attack": -0.1,
            "movement": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "marsh": {
            "attack": 0.3
        },
        "river": {
            "attack": 0.4
        },
        "amphibious": {
            "attack": 0.6
        }
    },
    {
        "unitName": "amphibious_medium_armor",
        icon: null,
        "abbreviation": "MAM",
        "sprite": "amphibious_armor",
        "map_icon_category": "armored",
        "priority": 2501,
        "ai_priority": 2000,
        "active": true,
        "special_forces": true,
        "marines": true,
        "type": [
            "armor",
            "amphibious"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "medium_tank_amphibious_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "training_time": 180,
        "max_strength": 2,
        "weight": 1,
        "supply_consumption": 0.2,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "plains": {
            "attack": -0.1,
            "movement": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "marsh": {
            "attack": 0.3
        },
        "river": {
            "attack": 0.4
        },
        "amphibious": {
            "attack": 0.6
        }
    },
    {
        "unitName": "amphibious_heavy_armor",
        icon: null,
        "abbreviation": "HAM",
        "sprite": "amphibious_armor",
        "map_icon_category": "armored",
        "priority": 2501,
        "ai_priority": 2000,
        "active": true,
        "special_forces": true,
        "marines": true,
        "type": [
            "armor",
            "amphibious"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "heavy_tank_amphibious_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "training_time": 180,
        "max_strength": 2,
        "weight": 1,
        "supply_consumption": 0.2,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "plains": {
            "attack": -0.1,
            "movement": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "marsh": {
            "attack": 0.3
        },
        "river": {
            "attack": 0.4
        },
        "amphibious": {
            "attack": 0.6
        }
    },
    {
        "unitName": "amphibious_mechanized",
        icon: AmtracIcon,
        "abbreviation": "AMT",
        "sprite": "amphibious_mechanized",
        "map_icon_category": "infantry",
        "priority": 610,
        "ai_priority": 200,
        "active": true,
        "special_forces": true,
        "marines": true,
        "type": [
            "mechanized"
        ],
        "group": "mobile",
        "categories": [
            "category_front_line",
            "category_all_infantry",
            "category_army",
            "category_special_forces"
        ],
        "combat_width": 2,
        "soft_attack": 0.1,
        "hard_attack": 0.5,
        "max_strength": 30,
        "max_organisation": 60,
        "default_morale": 0.3,
        "manpower": 1200,
        "training_time": 120,
        "suppression": 1,
        "weight": 1,
        "supply_consumption": 0.18,
        "essential": [
            "infantry_equipment",
            "amphibious_mechanized_equipment"
        ],
        "transport": "amphibious_mechanized_equipment",
        "need": {
            "amphibious_mechanized_equipment": 50,
            "infantry_equipment": 100
        },
        "forest": {
            "attack": -0.2
        },
        "mountain": {
            "attack": -0.05
        },
        "jungle": {
            "attack": -0.3
        },
        "urban": {
            "attack": -0.2,
            "defence": -0.05
        },
        "marsh": {
            "attack": 0.2
        },
        "river": {
            "attack": 0.3
        },
        "amphibious": {
            "attack": 0.5
        }
    },
    {
        "unitName": "anti_air",
        icon: SupportAntiAirIcon,
        "abbreviation": "AA",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": true,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "training_time": 120,
        "need": {
            "anti_air_equipment": 20
        },
        "can_be_parachuted": true,
        "max_strength": 0.2,
        "max_organisation": 0,
        "default_morale": 0.1,
        "manpower": 300,
        "weight": 0.1,
        "supply_consumption": 0.1,
        "defense": -0.4,
        "breakthrough": -0.4,
        "soft_attack": -0.4,
        "hard_attack": -0.4,
        "air_attack": -0.2
    },
    {
        "unitName": "anti_air_brigade",
        icon: LineAntiAirIcon,
        "abbreviation": "ANA",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 301,
        "ai_priority": 10,
        "active": true,
        "type": [
            "infantry",
            "anti_air"
        ],
        "group": "infantry",
        "categories": [
            "category_army",
            "category_line_artillery"
        ],
        "combat_width": 1,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.1,
        "need": {
            "anti_air_equipment": 30
        },
        "forest": {
            "attack": -0.1,
            "movement": -0.1
        },
        "jungle": {
            "attack": -0.2,
            "movement": -0.2
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.2
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "mot_anti_air_brigade",
        icon: MotorisedAntiAirIcon,
        "abbreviation": "MAA",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 301,
        "ai_priority": 10,
        "active": true,
        "type": [
            "motorized",
            "anti_air"
        ],
        "group": "mobile",
        "categories": [
            "category_army",
            "category_line_artillery"
        ],
        "combat_width": 1,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.15,
        "transport": "motorized_equipment",
        "need": {
            "anti_air_equipment": 30,
            "motorized_equipment": 50
        },
        "forest": {
            "attack": -0.1,
            "movement": -0.5
        },
        "jungle": {
            "attack": -0.2,
            "movement": -0.5
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.2
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "anti_tank",
        icon: SupportAntiTankIcon,
        "abbreviation": "AT",
        "sprite": "anti_tank",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": true,
        "affects_speed": false,
        "group": "support",
        "type": [
            "infantry",
            "support"
        ],
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "need": {
            "anti_tank_equipment": 24
        },
        "manpower": 300,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.2,
        "training_time": 120,
        "weight": 0.1,
        "can_be_parachuted": true,
        "supply_consumption": 0.08,
        "defense": -0.5,
        "breakthrough": -0.5,
        "soft_attack": -0.5,
        "hard_attack": -0.5,
        "ap_attack": -0.15
    },
    {
        "unitName": "anti_tank_brigade",
        icon: LineAntiTankIcon,
        "abbreviation": "ANT",
        "sprite": "anti_tank",
        "map_icon_category": "infantry",
        "priority": 1197,
        "ai_priority": 100,
        "active": true,
        "type": [
            "infantry",
            "anti_tank"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_army",
            "category_line_artillery"
        ],
        "combat_width": 1,
        "need": {
            "anti_tank_equipment": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0,
        "max_strength": 0.6,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.1,
        "forest": {
            "attack": -0.2,
            "movement": -0.2
        },
        "hills": {
            "movement": -0.05
        },
        "mountain": {
            "movement": -0.2
        },
        "jungle": {
            "attack": -0.25,
            "movement": -0.2
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.3
        },
        "fort": {
            "attack": 0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "mot_anti_tank_brigade",
        icon: MotorisedAntiTankIcon,
        "abbreviation": "MAT",
        "sprite": "anti_tank",
        "map_icon_category": "infantry",
        "priority": 1197,
        "ai_priority": 100,
        "active": true,
        "type": [
            "motorized",
            "anti_tank"
        ],
        "group": "mobile",
        "categories": [
            "category_front_line",
            "category_army",
            "category_line_artillery"
        ],
        "combat_width": 1,
        "transport": "motorized_equipment",
        "need": {
            "anti_tank_equipment": 36,
            "motorized_equipment": 50
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0,
        "max_strength": 0.6,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.15,
        "forest": {
            "attack": -0.2,
            "movement": -0.5
        },
        "hills": {
            "movement": -0.05
        },
        "mountain": {
            "movement": -0.2
        },
        "jungle": {
            "attack": -0.25,
            "movement": -0.5
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.3
        },
        "fort": {
            "attack": 0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "armored_car",
        icon: LineArmouredCarIcon,
        "abbreviation": "CAR",
        "sprite": "armored_car",
        "map_icon_category": "armored",
        "priority": 501,
        "ai_priority": 200,
        "active": true,
        "type": [
            "motorized"
        ],
        "group": "mobile",
        "categories": [
            "category_front_line",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "armored_car_equipment": 60
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "training_time": 180,
        "max_strength": 2,
        "weight": 0.8,
        "supply_consumption": 0.14,
        "suppression": 2.5,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1,
            "movement": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.5
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.2
        },
        "desert": {
            "movement": 0.15
        },
        "urban": {
            "attack": -0.3
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "artillery",
        icon: SupportArtilleryIcon,
        "abbreviation": "ART",
        "sprite": "artillery",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": true,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army",
            "category_artillery"
        ],
        "combat_width": 0,
        "need": {
            "artillery_equipment": 12
        },
        "manpower": 300,
        "training_time": 120,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.2,
        "weight": 0.1,
        "supply_consumption": 0.16,
        "defense": -0.4,
        "breakthrough": -0.4,
        "soft_attack": -0.4,
        "hard_attack": -0.4,
        "can_be_parachuted": true
    },
    {
        "unitName": "rocket_artillery",
        icon: null,
        "abbreviation": "RART",
        "sprite": "artillery",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": true,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army",
            "category_artillery"
        ],
        "combat_width": 0,
        "need": {
            "rocket_artillery_equipment": 12
        },
        "manpower": 300,
        "training_time": 120,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.2,
        "weight": 0.1,
        "supply_consumption": 0.16,
        "defense": -0.5,
        "breakthrough": -0.5,
        "soft_attack": -0.5,
        "hard_attack": -0.5,
        "can_be_parachuted": true
    },
    {
        "unitName": "artillery_brigade",
        icon: LineArtilleryIcon,
        "abbreviation": "ART",
        "sprite": "artillery",
        "map_icon_category": "infantry",
        "priority": 1198,
        "ai_priority": 100,
        "active": true,
        "type": [
            "infantry",
            "artillery"
        ],
        "group": "infantry",
        "categories": [
            "category_army",
            "category_line_artillery",
            "category_artillery"
        ],
        "combat_width": 3,
        "manpower": 500,
        "need": {
            "artillery_equipment": 36
        },
        "max_strength": 0.6,
        "max_organisation": 0,
        "default_morale": 0.1,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.21,
        "forest": {
            "attack": -0.2,
            "movement": -0.2
        },
        "hills": {
            "movement": -0.05
        },
        "mountain": {
            "movement": -0.2
        },
        "jungle": {
            "attack": -0.25,
            "movement": -0.2
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.3
        },
        "fort": {
            "attack": 0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "mot_artillery_brigade",
        icon: MotorisedArtilleryIcon,
        "abbreviation": "MRT",
        "sprite": "artillery",
        "map_icon_category": "infantry",
        "priority": 1198,
        "ai_priority": 100,
        "active": true,
        "type": [
            "motorized",
            "artillery"
        ],
        "group": "mobile",
        "categories": [
            "category_army",
            "category_line_artillery",
            "category_artillery"
        ],
        "combat_width": 3,
        "transport": "motorized_equipment",
        "manpower": 500,
        "need": {
            "artillery_equipment": 36,
            "motorized_equipment": 36
        },
        "max_strength": 0.6,
        "max_organisation": 0,
        "default_morale": 0.1,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.25,
        "forest": {
            "attack": -0.2,
            "movement": -0.5
        },
        "hills": {
            "movement": -0.05
        },
        "mountain": {
            "movement": -0.2
        },
        "jungle": {
            "attack": -0.25,
            "movement": -0.5
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.3
        },
        "fort": {
            "attack": 0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "rocket_artillery_brigade",
        icon: LineRocketArtilleryIcon,
        "abbreviation": "RRT",
        "sprite": "artillery",
        "map_icon_category": "infantry",
        "priority": 1199,
        "ai_priority": 100,
        "active": true,
        "type": [
            "infantry",
            "artillery"
        ],
        "group": "infantry",
        "categories": [
            "category_army",
            "category_line_artillery",
            "category_artillery"
        ],
        "combat_width": 3,
        "need": {
            "rocket_artillery_equipment": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.22,
        "forest": {
            "attack": -0.2,
            "movement": -0.2
        },
        "hills": {
            "movement": -0.05
        },
        "mountain": {
            "movement": -0.2
        },
        "jungle": {
            "attack": -0.25,
            "movement": -0.2
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.3
        },
        "fort": {
            "attack": 0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "mot_rocket_artillery_brigade",
        icon: MotorisedRocketArtilleryIcon,
        "abbreviation": "TRA",
        "sprite": "artillery",
        "map_icon_category": "infantry",
        "priority": 1199,
        "ai_priority": 100,
        "active": true,
        "type": [
            "motorized",
            "artillery"
        ],
        "group": "mobile",
        "categories": [
            "category_army",
            "category_line_artillery",
            "category_artillery"
        ],
        "combat_width": 3,
        "transport": "motorized_equipment",
        "need": {
            "rocket_artillery_equipment": 36,
            "motorized_equipment": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.25,
        "forest": {
            "attack": -0.2,
            "movement": -0.5
        },
        "hills": {
            "movement": -0.05
        },
        "mountain": {
            "movement": -0.2
        },
        "jungle": {
            "attack": -0.25,
            "movement": -0.5
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.3
        },
        "fort": {
            "attack": 0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "motorized_rocket_brigade",
        icon: TruckMountedRocketArtilleryIcon,
        "abbreviation": "MRA",
        "sprite": "motorized",
        "map_icon_category": "infantry",
        "priority": 1199,
        "ai_priority": 100,
        "active": false,
        "type": [
            "artillery",
            "motorized",
            "rocket"
        ],
        "group": "mobile",
        "categories": [
            "category_army",
            "category_line_artillery",
            "category_artillery"
        ],
        "combat_width": 3,
        "need": {
            "motorized_rocket_equipment": 20,
            "motorized_equipment": 15
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.25,
        "forest": {
            "attack": -0.1,
            "movement": -0.5
        },
        "hills": {
            "movement": -0.05
        },
        "mountain": {
            "movement": -0.2
        },
        "jungle": {
            "attack": -0.25,
            "movement": -0.5
        },
        "marsh": {
            "attack": -0.2,
            "movement": -0.5
        },
        "fort": {
            "attack": 0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "cavalry",
        icon: CavalryIcon,
        "abbreviation": "CAV",
        "sprite": "cavalry",
        "map_icon_category": "other",
        "priority": 599,
        "ai_priority": 200,
        "active": true,
        "cavalry": true,
        "type": [
            "infantry"
        ],
        "group": "mobile",
        "categories": [
            "category_front_line",
            "category_army"
        ],
        "combat_width": 2,
        "max_organisation": 70,
        "max_strength": 25,
        "default_morale": 0.3,
        "manpower": 1000,
        "maximum_speed": 0.6,
        "training_time": 120,
        "weight": 0.5,
        "supply_consumption": 0.12,
        "suppression": 2,
        "need": {
            "infantry_equipment": 120
        },
        "forest": {
            "attack": -0.05
        },
        "hills": {
            "attack": -0.05
        },
        "mountain": {
            "attack": -0.1,
            "movement": -0.05
        },
        "jungle": {
            "attack": -0.1
        },
        "urban": {
            "attack": -0.05
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "camelry",
        icon: CamelIcon,
        "abbreviation": "CAM",
        "sprite": "camelry",
        "map_icon_category": "other",
        "priority": 599,
        "ai_priority": 200,
        "active": false,
        "cavalry": true,
        "type": [
            "infantry"
        ],
        "group": "mobile",
        "categories": [
            "category_front_line",
            "category_army"
        ],
        "combat_width": 2,
        "max_organisation": 70,
        "max_strength": 30,
        "default_morale": 0.3,
        "manpower": 1000,
        "maximum_speed": 0.4,
        "training_time": 160,
        "weight": 0.6,
        "supply_consumption": 0.1,
        "suppression": 2,
        "need": {
            "infantry_equipment": 150
        },
        "forest": {
            "attack": -0.05
        },
        "hills": {
            "attack": -0.05,
            "movement": -0.05
        },
        "mountain": {
            "attack": -0.1,
            "movement": -0.05
        },
        "jungle": {
            "attack": -0.1
        },
        "marsh": {
            "movement": 0.05
        },
        "plains": {
            "movement": 0.15
        },
        "urban": {
            "attack": -0.05,
            "movement": -0.05
        },
        "desert": {
            "attack": 0.05,
            "defence": 0.05,
            "movement": 0.1
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "engineer",
        icon: null,
        "abbreviation": "ENG",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "affects_speed": false,
        "type": [
            "infantry",
            "support",
            "flame"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 300,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "entrenchment": 5,
        "defense": 0.1,
        "breakthrough": 0.5,
        "soft_attack": -0.5,
        "essential": [
            "support_equipment"
        ],
        "need": {
            "infantry_equipment": 10,
            "support_equipment": 30
        },
        "can_be_parachuted": true,
        "forest": {
            "defence": 0.25,
            "movement": 0.05
        },
        "hills": {
            "defence": 0.1
        },
        "jungle": {
            "defence": 0.25
        },
        "marsh": {
            "defence": 0.25,
            "movement": 0.2
        },
        "fort": {
            "attack": 0.1,
            "defence": 0.25
        },
        "river": {
            "defence": 0.25,
            "movement": 0.25
        },
        "amphibious": {
            "attack": 0.25
        }
    },
    {
        "unitName": "field_hospital",
        icon: null,
        "abbreviation": "HOS",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.05,
        "can_be_parachuted": true,
        "casualty_trickleback": 0.2,
        "experience_loss_factor": -0.1,
        "own_equipment_fuel_consumption_mult": 0,
        "essential": [
            "support_equipment",
            "motorized_equipment"
        ],
        "need": {
            "support_equipment": 30,
            "motorized_equipment": 20
        }
    },
    {
        "unitName": "light_flame_tank",
        icon: null,
        "abbreviation": "LFT",
        "sprite": "light_armor",
        "map_icon_category": "armored",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "armor",
            "flame",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_tanks",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 300,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "can_be_parachuted": true,
        "soft_attack": -0.75,
        "hard_attack": -0.75,
        "defense": -0.75,
        "breakthrough": -0.75,
        "armor_value": -0.75,
        "need": {
            "light_tank_flame_chassis": 15
        },
        "forest": {
            "attack": 0.15
        },
        "mountain": {
            "attack": 0.05
        },
        "hills": {
            "attack": 0.05
        },
        "jungle": {
            "attack": 0.2
        },
        "marsh": {
            "attack": 0.05
        },
        "urban": {
            "attack": 0.2
        },
        "fort": {
            "attack": 0.25,
            "movement": 0.1
        },
        "river": {
            "attack": 0.1
        },
        "amphibious": {
            "attack": 0.1
        },
        "same_support_type": "flame"
    },
    {
        "unitName": "medium_flame_tank",
        icon: null,
        "abbreviation": "MFT",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "armor",
            "flame",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_tanks",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 300,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.025,
        "can_be_parachuted": true,
        "soft_attack": -0.7,
        "hard_attack": -0.7,
        "defense": -0.7,
        "breakthrough": -0.7,
        "armor_value": -0.7,
        "need": {
            "medium_tank_flame_chassis": 15
        },
        "forest": {
            "attack": 0.15
        },
        "mountain": {
            "attack": 0.05
        },
        "hills": {
            "attack": 0.05
        },
        "jungle": {
            "attack": 0.2
        },
        "marsh": {
            "attack": 0.05
        },
        "urban": {
            "attack": 0.2
        },
        "fort": {
            "attack": 0.25,
            "movement": 0.1
        },
        "river": {
            "attack": 0.1
        },
        "amphibious": {
            "attack": 0.1
        },
        "same_support_type": "flame"
    },
    {
        "unitName": "heavy_flame_tank",
        icon: null,
        "abbreviation": "HFT",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "armor",
            "flame",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_tanks",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 300,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.03,
        "can_be_parachuted": true,
        "soft_attack": -0.625,
        "hard_attack": -0.625,
        "defense": -0.625,
        "breakthrough": -0.625,
        "armor_value": -0.625,
        "need": {
            "heavy_tank_flame_chassis": 15
        },
        "forest": {
            "attack": 0.15
        },
        "mountain": {
            "attack": 0.05
        },
        "hills": {
            "attack": 0.05
        },
        "jungle": {
            "attack": 0.2
        },
        "marsh": {
            "attack": 0.05
        },
        "urban": {
            "attack": 0.2
        },
        "fort": {
            "attack": 0.2,
            "movement": 0.1
        },
        "river": {
            "attack": 0.1
        },
        "amphibious": {
            "attack": 0.1
        },
        "same_support_type": "flame"
    },
    {
        "unitName": "heavy_armor",
        icon: null,
        "abbreviation": "HTK",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 2503,
        "ai_priority": 2503,
        "active": true,
        "training_time": 180,
        "type": [
            "armor"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "forest": {
            "attack": -0.4,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.2
        },
        "mountain": {
            "attack": -0.3
        },
        "jungle": {
            "attack": -0.6,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.4,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.5,
            "defence": -0.2
        },
        "river": {
            "attack": -0.4,
            "movement": -0.4
        },
        "amphibious": {
            "attack": -0.9
        },
        "fort": {
            "attack": 0.1
        },
        "combat_width": 2,
        "need": {
            "heavy_tank_chassis": 40
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "max_strength": 2,
        "weight": 1.5,
        "supply_consumption": 0.32,
        "breakthrough": 0.15,
        "suppression": 2.5
    },
    {
        "unitName": "infantry",
        icon: InfantryIcon,
        "abbreviation": "INF",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 600,
        "ai_priority": 200,
        "active": false,
        "type": [
            "infantry"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_light_infantry",
            "category_all_infantry",
            "category_army"
        ],
        "combat_width": 2,
        "max_strength": 25,
        "max_organisation": 60,
        "default_morale": 0.3,
        "manpower": 1000,
        "training_time": 90,
        "suppression": 1.5,
        "weight": 0.5,
        "supply_consumption": 0.06,
        "need": {
            "infantry_equipment": 100
        }
    },
    {
        "unitName": "bicycle_battalion",
        icon: BicycleIcon,
        "abbreviation": "BIC",
        "sprite": "bicycle",
        "map_icon_category": "infantry",
        "priority": 600,
        "ai_priority": 150,
        "active": false,
        "type": [
            "infantry"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_light_infantry",
            "category_all_infantry",
            "category_army"
        ],
        "combat_width": 2,
        "max_strength": 25,
        "max_organisation": 60,
        "default_morale": 0.3,
        "maximum_speed": 0.6,
        "manpower": 1000,
        "training_time": 90,
        "suppression": 2,
        "weight": 0.5,
        "supply_consumption": 0.06,
        "need": {
            "infantry_equipment": 100,
            "support_equipment": 10
        },
        "forest": {
            "movement": 0
        },
        "hills": {
            "movement": 0.1
        },
        "mountain": {
            "movement": 0.05
        },
        "marsh": {
            "movement": 0.05
        },
        "plains": {
            "movement": 0.2
        },
        "urban": {
            "movement": 0.2
        },
        "desert": {
            "movement": 0.05
        },
        "river": {
            "movement": -0.05
        },
        "amphibious": {
            "movement": -0.05
        }
    },
    {
        "unitName": "marine",
        icon: MarineIcon,
        "abbreviation": "MRN",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "special_forces": true,
        "marines": true,
        "priority": 601,
        "ai_priority": 200,
        "active": false,
        "type": [
            "infantry"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_light_infantry",
            "category_all_infantry",
            "category_army",
            "category_special_forces"
        ],
        "combat_width": 2,
        "max_strength": 20,
        "max_organisation": 70,
        "default_morale": 0.4,
        "manpower": 1000,
        "training_time": 120,
        "suppression": 1,
        "weight": 0.5,
        "supply_consumption": 0.05,
        "breakthrough": 0.3,
        "need": {
            "infantry_equipment": 150
        },
        "marsh": {
            "attack": 0.3
        },
        "river": {
            "attack": 0.3
        },
        "amphibious": {
            "attack": 0.5
        }
    },
    {
        "unitName": "mountaineers",
        icon: MountaineerIcon,
        "abbreviation": "MTN",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "special_forces": true,
        "mountaineers": true,
        "priority": 601,
        "ai_priority": 200,
        "active": false,
        "type": [
            "infantry"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_light_infantry",
            "category_all_infantry",
            "category_army",
            "category_special_forces"
        ],
        "combat_width": 2,
        "max_strength": 20,
        "max_organisation": 70,
        "default_morale": 0.4,
        "manpower": 1000,
        "training_time": 120,
        "suppression": 1,
        "weight": 0.5,
        "supply_consumption": 0.05,
        "breakthrough": 0.3,
        "need": {
            "infantry_equipment": 140
        },
        "hills": {
            "attack": 0.2,
            "defence": 0.05,
            "movement": 0.1
        },
        "mountain": {
            "attack": 0.35,
            "defence": 0.1,
            "movement": 0.2
        }
    },
    {
        "unitName": "paratrooper",
        icon: ParatroopIcon,
        "abbreviation": "PAR",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "special_forces": true,
        "priority": 2,
        "ai_priority": 2,
        "active": false,
        "type": [
            "infantry"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_light_infantry",
            "category_all_infantry",
            "category_army",
            "category_special_forces"
        ],
        "combat_width": 2,
        "max_strength": 22,
        "max_organisation": 70,
        "default_morale": 0.4,
        "manpower": 1000,
        "training_time": 150,
        "suppression": 1,
        "weight": 0.5,
        "supply_consumption": 0.05,
        "can_be_parachuted": true,
        "need": {
            "infantry_equipment": 130
        }
    },
    {
        "unitName": "motorized",
        icon: MotorisedInfantryIcon,
        "abbreviation": "MOT",
        "sprite": "motorized",
        "map_icon_category": "infantry",
        "priority": 599,
        "ai_priority": 200,
        "active": false,
        "type": [
            "motorized"
        ],
        "group": "mobile",
        "categories": [
            "category_front_line",
            "category_all_infantry",
            "category_army"
        ],
        "combat_width": 2,
        "max_strength": 25,
        "max_organisation": 60,
        "default_morale": 0.3,
        "manpower": 1200,
        "training_time": 90,
        "suppression": 2.2,
        "weight": 0.75,
        "supply_consumption": 0.065,
        "transport": "motorized_equipment",
        "need": {
            "infantry_equipment": 100,
            "motorized_equipment": 35
        },
        "forest": {
            "attack": -0.1,
            "movement": -0.5
        },
        "mountain": {
            "attack": -0.05
        },
        "jungle": {
            "attack": -0.2,
            "movement": -0.5
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.3
        },
        "urban": {
            "attack": -0.1
        },
        "river": {
            "attack": -0.1,
            "movement": -0.1
        },
        "amphibious": {
            "attack": -0.2
        }
    },
    {
        "unitName": "mechanized",
        icon: MechanisedInfantryIcon,
        "abbreviation": "MEC",
        "sprite": "mechanized",
        "map_icon_category": "infantry",
        "priority": 610,
        "ai_priority": 200,
        "active": true,
        "type": [
            "mechanized"
        ],
        "group": "mobile",
        "categories": [
            "category_front_line",
            "category_all_infantry",
            "category_army"
        ],
        "combat_width": 2,
        "soft_attack": 0.1,
        "hard_attack": 4,
        "max_strength": 30,
        "max_organisation": 60,
        "default_morale": 0.3,
        "manpower": 1200,
        "training_time": 120,
        "suppression": 2,
        "weight": 1,
        "supply_consumption": 0.14,
        "essential": [
            "infantry_equipment",
            "mechanized_equipment"
        ],
        "transport": "mechanized_equipment",
        "need": {
            "mechanized_equipment": 40,
            "infantry_equipment": 100
        },
        "forest": {
            "attack": -0.2
        },
        "mountain": {
            "attack": -0.05
        },
        "jungle": {
            "attack": -0.3
        },
        "marsh": {
            "attack": -0.1
        },
        "urban": {
            "attack": -0.2,
            "defence": -0.05
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "fake_intel_unit",
        icon: null,
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "infantry"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_light_infantry",
            "category_all_infantry",
            "category_army"
        ],
        "combat_width": 1,
        "max_strength": 1,
        "max_organisation": 100,
        "default_morale": 0.3,
        "manpower": 0,
        "training_time": 90,
        "suppression": 1,
        "weight": 0.5,
        "supply_consumption": 0,
        "need": {
            "infantry_equipment": 1
        }
    },
    {
        "unitName": "penal_battalion",
        icon: PenalInfantryIcon,
        "abbreviation": "PEN",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 400,
        "ai_priority": 150,
        "active": false,
        "type": [
            "infantry"
        ],
        "group": "infantry",
        "categories": [
            "category_front_line",
            "category_light_infantry",
            "category_all_infantry",
            "category_army"
        ],
        "combat_width": 2,
        "max_strength": 15,
        "max_organisation": 70,
        "default_morale": 0.4,
        "manpower": 850,
        "training_time": 50,
        "suppression": 0.5,
        "weight": 0.5,
        "supply_consumption": 0.05,
        "need": {
            "infantry_equipment": 85
        }
    },
    {
        "unitName": "light_armor",
        icon: null,
        "abbreviation": "LTK",
        "sprite": "light_armor",
        "map_icon_category": "armored",
        "priority": 2501,
        "ai_priority": 2000,
        "active": true,
        "type": [
            "armor"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "light_tank_chassis": 60
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "training_time": 180,
        "max_strength": 2,
        "weight": 1,
        "supply_consumption": 0.22,
        "breakthrough": 0.15,
        "suppression": 2.5,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.4
        }
    },
    {
        "unitName": "logistics_company",
        icon: null,
        "abbreviation": "LOG",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 1,
        "max_organisation": 10,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "can_be_parachuted": true,
        "supply_consumption_factor": -0.1,
        "fuel_consumption_factor": -0.05,
        "own_equipment_fuel_consumption_mult": 0,
        "essential": [
            "support_equipment",
            "motorized_equipment"
        ],
        "need": {
            "support_equipment": 20,
            "motorized_equipment": 10
        }
    },
    {
        "unitName": "maintenance_company",
        icon: null,
        "abbreviation": "MAIN",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 1,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.03,
        "can_be_parachuted": true,
        "reliability_factor": 0.05,
        "equipment_capture_factor": 0.05,
        "essential": [
            "support_equipment"
        ],
        "need": {
            "support_equipment": 25
        }
    },
    {
        "unitName": "medium_armor",
        icon: null,
        "abbreviation": "MTK",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 2502,
        "ai_priority": 3500,
        "active": true,
        "type": [
            "armor"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "medium_tank_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 10,
        "max_strength": 2,
        "default_morale": 0.3,
        "training_time": 180,
        "weight": 1.25,
        "supply_consumption": 0.25,
        "suppression": 2.5,
        "breakthrough": 0.15,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.8
        }
    },
    {
        "unitName": "military_police",
        icon: null,
        "abbreviation": "MP",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 1,
        "max_organisation": 0,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 180,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "can_be_parachuted": true,
        "suppression_factor": 0.2,
        "essential": [
            "infantry_equipment",
            "support_equipment"
        ],
        "need": {
            "support_equipment": 10,
            "infantry_equipment": 40
        }
    },
    {
        "unitName": "modern_armor",
        icon: null,
        "abbreviation": "OTK",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 2510,
        "ai_priority": 3510,
        "active": true,
        "type": [
            "armor"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "modern_tank_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 10,
        "max_strength": 2,
        "default_morale": 0.3,
        "training_time": 180,
        "weight": 1.5,
        "supply_consumption": 0.25,
        "breakthrough": 0.15,
        "suppression": 2.5,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.7
        }
    },
    {
        "unitName": "railway_gun",
        icon: null,
        "sprite": "railway_gun",
        "map_icon_category": "other",
        "priority": 1,
        "active": true,
        "type": [
            "railway_gun"
        ],
        "need": {
            "railway_gun_equipment": 1
        },
        "weight": 1,
        "supply_consumption": 0.2,
        "max_strength": 2000
    },
    {
        "unitName": "recon",
        icon: null,
        "abbreviation": "CREC",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_army",
            "category_recon"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "recon": 1,
        "can_be_parachuted": true,
        "defense": -0.5,
        "breakthrough": -0.5,
        "soft_attack": -0.9,
        "hard_attack": -0.9,
        "maximum_speed": 0.6,
        "essential": [
            "infantry_equipment",
            "support_equipment"
        ],
        "need": {
            "infantry_equipment": 40,
            "support_equipment": 10
        },
        "forest": {
            "movement": 0.05
        },
        "hills": {
            "movement": 0.1
        },
        "mountain": {
            "movement": 0.1
        },
        "jungle": {
            "movement": 0.1
        },
        "marsh": {
            "movement": 0.1
        },
        "plains": {
            "movement": 0.05
        },
        "desert": {
            "movement": 0.05
        },
        "river": {
            "movement": 0.1
        },
        "same_support_type": "recon"
    },
    {
        "unitName": "mot_recon",
        icon: null,
        "abbreviation": "MREC",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_army",
            "category_recon"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "recon": 1.5,
        "can_be_parachuted": true,
        "defense": -0.09,
        "breakthrough": -0.5,
        "soft_attack": -0.9,
        "hard_attack": -0.9,
        "essential": [
            "infantry_equipment",
            "support_equipment",
            "motorized_equipment"
        ],
        "transport": "motorized_equipment",
        "need": {
            "infantry_equipment": 40,
            "support_equipment": 10,
            "motorized_equipment": 20
        },
        "forest": {
            "movement": 0.05
        },
        "hills": {
            "movement": 0.1
        },
        "mountain": {
            "movement": 0.1
        },
        "jungle": {
            "movement": 0.05
        },
        "marsh": {
            "movement": 0.1
        },
        "plains": {
            "movement": 0.15
        },
        "desert": {
            "movement": 0.2
        },
        "river": {
            "movement": 0.1
        },
        "same_support_type": "recon"
    },
    {
        "unitName": "armored_car_recon",
        icon: null,
        "abbreviation": "AREC",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_army",
            "category_recon"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "recon": 2,
        "can_be_parachuted": true,
        "breakthrough": -0.2,
        "defense": -0.5,
        "soft_attack": -0.5,
        "hard_attack": -0.5,
        "essential": [
            "armored_car_equipment"
        ],
        "need": {
            "armored_car_equipment": 24
        },
        "forest": {
            "movement": 0.05
        },
        "hills": {
            "movement": 0.1
        },
        "mountain": {
            "movement": 0.05
        },
        "jungle": {
            "movement": 0.05
        },
        "plains": {
            "movement": 0.15
        },
        "desert": {
            "movement": 0.15
        },
        "river": {
            "movement": 0.1
        },
        "same_support_type": "recon"
    },
    {
        "unitName": "light_tank_recon",
        icon: null,
        "abbreviation": "TREC",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_front_line",
            "category_support_battalions",
            "category_army",
            "category_all_armor",
            "category_recon"
        ],
        "combat_width": 0,
        "max_strength": 2,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "recon": 1,
        "can_be_parachuted": true,
        "defense": -0.5,
        "breakthrough": -0.2,
        "soft_attack": -0.5,
        "hard_attack": -0.5,
        "essential": [
            "light_tank_chassis"
        ],
        "need": {
            "light_tank_chassis": 24
        },
        "forest": {
            "movement": 0.1
        },
        "hills": {
            "movement": 0.1
        },
        "mountain": {
            "movement": 0.1
        },
        "jungle": {
            "movement": 0.1
        },
        "marsh": {
            "movement": 0.1
        },
        "plains": {
            "movement": 0.1
        },
        "desert": {
            "movement": 0.1
        },
        "river": {
            "movement": 0.1
        },
        "same_support_type": "recon"
    },
    {
        "unitName": "signal_company",
        icon: null,
        "abbreviation": "SIG",
        "sprite": "infantry",
        "map_icon_category": "infantry",
        "priority": 0,
        "ai_priority": 0,
        "active": false,
        "affects_speed": false,
        "type": [
            "infantry",
            "support"
        ],
        "group": "support",
        "categories": [
            "category_support_battalions",
            "category_army"
        ],
        "combat_width": 0,
        "max_strength": 1,
        "max_organisation": 20,
        "default_morale": 0.3,
        "manpower": 500,
        "training_time": 120,
        "weight": 0.1,
        "supply_consumption": 0.02,
        "can_be_parachuted": true,
        "initiative": 0.2,
        "own_equipment_fuel_consumption_mult": 0,
        "essential": [
            "support_equipment",
            "motorized_equipment"
        ],
        "need": {
            "support_equipment": 20,
            "motorized_equipment": 10
        }
    },
    {
        "unitName": "light_sp_anti_air_brigade",
        icon: null,
        "abbreviation": "LAA",
        "sprite": "light_armor",
        "map_icon_category": "armored",
        "priority": 301,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "anti_air"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "light_tank_aa_chassis": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1,
        "supply_consumption": 0.1,
        "breakthrough": -0.55,
        "suppression": 0.75,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.6
        }
    },
    {
        "unitName": "medium_sp_anti_air_brigade",
        icon: null,
        "abbreviation": "MAA",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 301,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "anti_air"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "medium_tank_aa_chassis": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.25,
        "supply_consumption": 0.1,
        "breakthrough": -0.53,
        "suppression": 0.8,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.7
        }
    },
    {
        "unitName": "heavy_sp_anti_air_brigade",
        icon: null,
        "abbreviation": "HAA",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 301,
        "ai_priority": 100,
        "active": true,
        "training_time": 180,
        "type": [
            "armor",
            "anti_air"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "heavy_tank_aa_chassis": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "weight": 1.5,
        "supply_consumption": 0.1,
        "breakthrough": -0.35,
        "suppression": 0.75,
        "forest": {
            "attack": -0.4,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.2
        },
        "mountain": {
            "attack": -0.3
        },
        "jungle": {
            "attack": -0.6,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.4,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.5,
            "defence": -0.2
        },
        "river": {
            "attack": -0.4,
            "movement": -0.4
        },
        "amphibious": {
            "attack": -0.8
        }
    },
    {
        "unitName": "super_heavy_sp_anti_air_brigade",
        icon: null,
        "abbreviation": "SAA",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 301,
        "ai_priority": 100,
        "active": true,
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "group": "armor",
        "type": [
            "armor",
            "anti_air"
        ],
        "combat_width": 2,
        "need": {
            "super_heavy_tank_aa_chassis": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.75,
        "supply_consumption": 0.1,
        "breakthrough": -0.35,
        "suppression": 0.75,
        "forest": {
            "attack": -0.5,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.3
        },
        "mountain": {
            "attack": -0.4
        },
        "jungle": {
            "attack": -0.7,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.5,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.6,
            "defence": -0.2
        },
        "river": {
            "attack": -0.5,
            "movement": -0.4
        },
        "amphibious": {
            "attack": -1
        }
    },
    {
        "unitName": "modern_sp_anti_air_brigade",
        icon: null,
        "abbreviation": "OAA",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 301,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "anti_air"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "modern_tank_aa_chassis": 36
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.5,
        "supply_consumption": 0.1,
        "breakthrough": -0.53,
        "suppression": 2,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.7
        }
    },
    {
        "unitName": "light_sp_artillery_brigade",
        icon: null,
        "abbreviation": "LAR",
        "sprite": "light_armor",
        "map_icon_category": "armored",
        "priority": 1795,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "artillery"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 3,
        "need": {
            "light_tank_artillery_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1,
        "supply_consumption": 0.42,
        "breakthrough": -0.42,
        "suppression": 1.25,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.6
        }
    },
    {
        "unitName": "medium_sp_artillery_brigade",
        icon: null,
        "abbreviation": "MAR",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 1796,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "artillery"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 3,
        "need": {
            "medium_tank_artillery_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.25,
        "supply_consumption": 0.46,
        "breakthrough": -0.25,
        "suppression": 1.5,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.7
        }
    },
    {
        "unitName": "heavy_sp_artillery_brigade",
        icon: null,
        "abbreviation": "HAR",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 1797,
        "ai_priority": 100,
        "active": true,
        "training_time": 180,
        "type": [
            "armor",
            "artillery"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 3,
        "need": {
            "heavy_tank_artillery_chassis": 40
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "weight": 1.5,
        "supply_consumption": 0.6,
        "breakthrough": -0.25,
        "suppression": 1.5,
        "forest": {
            "attack": -0.4,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.2
        },
        "mountain": {
            "attack": -0.3
        },
        "jungle": {
            "attack": -0.6,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.4,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.5,
            "defence": -0.2
        },
        "river": {
            "attack": -0.4,
            "movement": -0.4
        },
        "amphibious": {
            "attack": -0.8
        }
    },
    {
        "unitName": "super_heavy_sp_artillery_brigade",
        icon: null,
        "abbreviation": "SAR",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 1798,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "artillery"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 3,
        "need": {
            "super_heavy_tank_artillery_chassis": 40
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.75,
        "supply_consumption": 0.8,
        "breakthrough": -0.25,
        "suppression": 1.25,
        "forest": {
            "attack": -0.5,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.3
        },
        "mountain": {
            "attack": -0.4
        },
        "jungle": {
            "attack": -0.7,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.5,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.6,
            "defence": -0.2
        },
        "river": {
            "attack": -0.5,
            "movement": -0.5
        },
        "amphibious": {
            "attack": -1
        }
    },
    {
        "unitName": "modern_sp_artillery_brigade",
        icon: null,
        "abbreviation": "OAR",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 1796,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "artillery"
        ],
        "group": "armor",
        "categories": [
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 3,
        "need": {
            "modern_tank_artillery_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.1,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.5,
        "supply_consumption": 0.5,
        "breakthrough": -0.25,
        "suppression": 1.5,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.7
        }
    },
    {
        "unitName": "super_heavy_armor",
        icon: null,
        "abbreviation": "STK",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 2520,
        "ai_priority": 2520,
        "active": true,
        "type": [
            "armor"
        ],
        "group": "armor",
        "categories": [
            "category_tanks",
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "super_heavy_tank_chassis": 40
        },
        "manpower": 500,
        "max_organisation": 10,
        "default_morale": 0.3,
        "max_strength": 2,
        "training_time": 180,
        "weight": 1.75,
        "supply_consumption": 0.4,
        "suppression": 2.5,
        "breakthrough": 0.15,
        "forest": {
            "attack": -0.5,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.3
        },
        "mountain": {
            "attack": -0.4
        },
        "jungle": {
            "attack": -0.7,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.5,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.6,
            "defence": -0.2
        },
        "river": {
            "attack": -0.5,
            "movement": -0.5
        },
        "amphibious": {
            "attack": -1
        },
        "fort": {
            "attack": 0.5
        }
    },
    {
        "unitName": "light_tank_destroyer_brigade",
        icon: null,
        "abbreviation": "LTD",
        "sprite": "light_armor",
        "map_icon_category": "armored",
        "priority": 1795,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "anti_tank"
        ],
        "group": "armor",
        "categories": [
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "light_tank_destroyer_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.3,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1,
        "supply_consumption": 0.2,
        "breakthrough": -0.42,
        "suppression": 1,
        "forest": {
            "attack": -0.2,
            "movement": -0.4
        },
        "mountain": {
            "attack": -0.1
        },
        "jungle": {
            "attack": -0.3,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.6
        }
    },
    {
        "unitName": "medium_tank_destroyer_brigade",
        icon: null,
        "abbreviation": "MTD",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 1796,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "anti_tank"
        ],
        "group": "armor",
        "categories": [
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "medium_tank_destroyer_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.3,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.25,
        "supply_consumption": 0.22,
        "breakthrough": -0.25,
        "suppression": 1.25,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.7
        }
    },
    {
        "unitName": "heavy_tank_destroyer_brigade",
        icon: null,
        "abbreviation": "HTD",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 1797,
        "ai_priority": 100,
        "active": true,
        "training_time": 180,
        "type": [
            "armor",
            "anti_tank"
        ],
        "group": "armor",
        "categories": [
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "heavy_tank_destroyer_chassis": 40
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.3,
        "max_strength": 0.6,
        "weight": 1.5,
        "supply_consumption": 0.3,
        "breakthrough": -0.25,
        "suppression": 1.25,
        "forest": {
            "attack": -0.4,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.2
        },
        "mountain": {
            "attack": -0.3
        },
        "jungle": {
            "attack": -0.6,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.4,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.5,
            "defence": -0.2
        },
        "river": {
            "attack": -0.4,
            "movement": -0.4
        },
        "amphibious": {
            "attack": -0.8
        },
        "fort": {
            "attack": 0.05
        }
    },
    {
        "unitName": "super_heavy_tank_destroyer_brigade",
        icon: null,
        "abbreviation": "STD",
        "sprite": "heavy_armor",
        "map_icon_category": "armored",
        "priority": 1798,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "anti_tank"
        ],
        "group": "armor",
        "categories": [
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "super_heavy_tank_destroyer_chassis": 40
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.3,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.75,
        "supply_consumption": 0.4,
        "breakthrough": -0.25,
        "suppression": 1.25,
        "forest": {
            "attack": -0.5,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.3
        },
        "mountain": {
            "attack": -0.4
        },
        "jungle": {
            "attack": -0.7,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.5,
            "movement": -0.2
        },
        "urban": {
            "attack": -0.6,
            "defence": -0.2
        },
        "river": {
            "attack": -0.5,
            "movement": -0.5
        },
        "amphibious": {
            "attack": -1
        },
        "fort": {
            "attack": 0.3
        }
    },
    {
        "unitName": "modern_tank_destroyer_brigade",
        icon: null,
        "abbreviation": "OTD",
        "sprite": "medium_armor",
        "map_icon_category": "armored",
        "priority": 1796,
        "ai_priority": 100,
        "active": true,
        "type": [
            "armor",
            "anti_tank"
        ],
        "group": "armor",
        "categories": [
            "category_front_line",
            "category_all_armor",
            "category_army"
        ],
        "combat_width": 2,
        "need": {
            "modern_tank_destroyer_chassis": 50
        },
        "manpower": 500,
        "max_organisation": 0,
        "default_morale": 0.3,
        "max_strength": 0.6,
        "training_time": 180,
        "weight": 1.5,
        "supply_consumption": 0.25,
        "breakthrough": -0.25,
        "suppression": 1.25,
        "forest": {
            "attack": -0.3,
            "movement": -0.4
        },
        "hills": {
            "attack": -0.1
        },
        "mountain": {
            "attack": -0.2
        },
        "jungle": {
            "attack": -0.4,
            "movement": -0.4
        },
        "marsh": {
            "attack": -0.1,
            "movement": -0.1
        },
        "urban": {
            "attack": -0.4,
            "defence": -0.1
        },
        "river": {
            "attack": -0.2,
            "movement": -0.2
        },
        "amphibious": {
            "attack": -0.7
        }
    }
]