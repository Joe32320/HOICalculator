export function getEquipmentByYear(year){
    const equipmentBeforeYear = equipment.filter(e => e.techYear <= year);
    return equipmentBeforeYear.filter(n => equipmentBeforeYear.every(e => e.parent !== n.equipmentName));
}
//const latestLandEquipment = landEquipment.filter(n => landEquipment.every(e => e.parent !== n.equipmentName))
export const equipment = [
  {
    "equipmentName": "amphibious_mechanized_equipment_1",
    "year": 1940,
    "maximum_speed": 7,
    "reliability": 0.8,
    "defense": 26,
    "breakthrough": 4,
    "hardness": 0.6,
    "armor_value": 10,
    "ap_attack": 11,
    "air_attack": 0,
    "lend_lease_cost": 5,
    "build_cost_ic": 8,
    "resources": {
      "steel": 2,
      "rubber": 1
    },
    "fuel_consumption": 4,
    "archetype": "amphibious_mechanized_equipment",
    "types": [
      "mechanized"
    ],
    "techYear": 1941
  },
  {
    "equipmentName": "amphibious_mechanized_equipment_2",
    "year": 1942,
    "maximum_speed": 10,
    "reliability": 0.8,
    "defense": 30,
    "breakthrough": 5,
    "hardness": 0.7,
    "armor_value": 15,
    "ap_attack": 16,
    "air_attack": 0,
    "lend_lease_cost": 5,
    "build_cost_ic": 10,
    "resources": {
      "steel": 3,
      "rubber": 1
    },
    "fuel_consumption": 4,
    "archetype": "amphibious_mechanized_equipment",
    "parent": "amphibious_mechanized_equipment_1",
    "types": [
      "mechanized"
    ],
    "techYear": 1943
  },
  {
    "equipmentName": "anti_air_equipment_1",
    "year": 1936,
    "reliability": 0.8,
    "defense": 4,
    "breakthrough": 1,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 3,
    "hard_attack": 7,
    "ap_attack": 25,
    "air_attack": 19,
    "lend_lease_cost": 3,
    "build_cost_ic": 4,
    "resources": {
      "steel": 2
    },
    "archetype": "anti_air_equipment",
    "types": [
      "anti_air",
      "infantry"
    ],
    "techYear": 1936
  },
  {
    "equipmentName": "anti_air_equipment_2",
    "year": 1940,
    "reliability": 0.8,
    "defense": 4,
    "breakthrough": 1,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 3.5,
    "hard_attack": 11,
    "ap_attack": 60,
    "air_attack": 25,
    "lend_lease_cost": 3,
    "build_cost_ic": 5,
    "resources": {
      "steel": 2
    },
    "archetype": "anti_air_equipment",
    "parent": "anti_air_equipment_1",
    "types": [
      "anti_air",
      "infantry"
    ],
    "techYear": 1940
  },
  {
    "equipmentName": "anti_air_equipment_3",
    "year": 1943,
    "reliability": 0.8,
    "defense": 4,
    "breakthrough": 1,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 4,
    "hard_attack": 15,
    "ap_attack": 88,
    "air_attack": 32,
    "lend_lease_cost": 3,
    "build_cost_ic": 6,
    "resources": {
      "steel": 3
    },
    "archetype": "anti_air_equipment",
    "parent": "anti_air_equipment_2",
    "types": [
      "anti_air",
      "infantry"
    ],
    "techYear": 1943
  },
  {
    "equipmentName": "anti_tank_equipment_1",
    "year": 1936,
    "reliability": 0.8,
    "defense": 4,
    "breakthrough": 0,
    "hardness": 0.1,
    "armor_value": 0,
    "soft_attack": 4,
    "hard_attack": 20,
    "ap_attack": 60,
    "air_attack": 0,
    "lend_lease_cost": 3,
    "build_cost_ic": 4,
    "resources": {
      "tungsten": 2,
      "steel": 2
    },
    "archetype": "anti_tank_equipment",
    "types": [
      "anti_tank",
      "infantry"
    ],
    "techYear": 1936
  },
  {
    "equipmentName": "anti_tank_equipment_2",
    "year": 1940,
    "reliability": 0.8,
    "defense": 4,
    "breakthrough": 0,
    "hardness": 0.1,
    "armor_value": 0,
    "soft_attack": 4,
    "hard_attack": 22,
    "ap_attack": 90,
    "air_attack": 0,
    "lend_lease_cost": 3,
    "build_cost_ic": 5,
    "resources": {
      "tungsten": 2,
      "chromium": 1,
      "steel": 2
    },
    "archetype": "anti_tank_equipment",
    "parent": "anti_tank_equipment_1",
    "types": [
      "anti_tank",
      "infantry"
    ],
    "techYear": 1940
  },
  {
    "equipmentName": "anti_tank_equipment_3",
    "year": 1943,
    "reliability": 0.8,
    "defense": 4,
    "breakthrough": 0,
    "hardness": 0.1,
    "armor_value": 0,
    "soft_attack": 4,
    "hard_attack": 30,
    "ap_attack": 125,
    "air_attack": 0,
    "lend_lease_cost": 3,
    "build_cost_ic": 6,
    "resources": {
      "tungsten": 2,
      "chromium": 1,
      "steel": 3
    },
    "archetype": "anti_tank_equipment",
    "parent": "anti_tank_equipment_2",
    "types": [
      "anti_tank",
      "infantry"
    ],
    "techYear": 1943
  },
  {
    "equipmentName": "gw_armored_car_equipment",
    "year": 1914,
    "is_convertable": true,
    "upgrades": [
      "tank_reliability_upgrade",
      "ac_engine_upgrade",
      "tank_armor_upgrade",
      "tank_gun_upgrade"
    ],
    "maximum_speed": 9,
    "reliability": 0.8,
    "defense": 2,
    "breakthrough": 12,
    "hardness": 0.65,
    "armor_value": 3,
    "soft_attack": 6,
    "hard_attack": 2,
    "ap_attack": 6,
    "air_attack": 0,
    "lend_lease_cost": 10,
    "build_cost_ic": 4,
    "resources": {
      "steel": 2
    },
    "fuel_consumption": 0.8,
    "archetype": "armored_car_equipment",
    "types": [
      "motorized"
    ],
    "techYear": 1914
  },
  {
    "equipmentName": "armored_car_equipment_1",
    "year": 1934,
    "is_convertable": true,
    "upgrades": [
      "tank_reliability_upgrade",
      "ac_engine_upgrade",
      "tank_armor_upgrade",
      "tank_gun_upgrade"
    ],
    "maximum_speed": 12,
    "reliability": 0.8,
    "defense": 3,
    "breakthrough": 16,
    "hardness": 0.65,
    "armor_value": 10,
    "soft_attack": 13,
    "hard_attack": 4,
    "ap_attack": 8,
    "air_attack": 0,
    "lend_lease_cost": 10,
    "build_cost_ic": 6,
    "resources": {
      "steel": 2
    },
    "fuel_consumption": 1.8,
    "archetype": "armored_car_equipment",
    "parent": "gw_armored_car_equipment",
    "types": [
      "motorized"
    ],
    "techYear": 1940
  },
  {
    "equipmentName": "armored_car_equipment_2",
    "year": 1941,
    "is_convertable": true,
    "upgrades": [
      "tank_reliability_upgrade",
      "ac_engine_upgrade",
      "tank_armor_upgrade",
      "tank_gun_upgrade"
    ],
    "maximum_speed": 15,
    "reliability": 0.8,
    "defense": 5,
    "breakthrough": 28,
    "hardness": 0.7,
    "armor_value": 20,
    "soft_attack": 16,
    "hard_attack": 8,
    "ap_attack": 36,
    "air_attack": 0,
    "lend_lease_cost": 10,
    "build_cost_ic": 8,
    "resources": {
      "steel": 2,
      "tungsten": 1
    },
    "fuel_consumption": 1.8,
    "archetype": "armored_car_equipment",
    "parent": "armored_car_equipment_1",
    "types": [
      "motorized"
    ],
    "techYear": 1942
  },
  {
    "equipmentName": "armored_car_at_equipment",
    "year": 1941,
    "is_convertable": true,
    "upgrades": [
      "tank_reliability_upgrade",
      "ac_engine_upgrade",
      "tank_armor_upgrade",
      "tank_gun_upgrade"
    ],
    "maximum_speed": 16,
    "reliability": 0.8,
    "defense": 6,
    "breakthrough": 28,
    "hardness": 0.7,
    "armor_value": 20,
    "soft_attack": 12,
    "hard_attack": 14,
    "ap_attack": 62,
    "air_attack": 0,
    "lend_lease_cost": 10,
    "build_cost_ic": 9,
    "resources": {
      "steel": 2,
      "tungsten": 1
    },
    "fuel_consumption": 1.8,
    "archetype": "armored_car_equipment",
    "parent": "armored_car_equipment_2",
    "types": [
      "motorized"
    ],
    "techYear": 1942
  },
  {
    "equipmentName": "artillery_equipment_1",
    "year": 1934,
    "reliability": 0.8,
    "defense": 10,
    "breakthrough": 6,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 25,
    "hard_attack": 2,
    "ap_attack": 5,
    "air_attack": 0,
    "lend_lease_cost": 4,
    "build_cost_ic": 3.5,
    "resources": {
      "tungsten": 1,
      "steel": 2
    },
    "archetype": "artillery_equipment",
    "types": [
      "artillery",
      "infantry"
    ],
    "techYear": 1918
  },
  {
    "equipmentName": "artillery_equipment_2",
    "year": 1939,
    "reliability": 0.8,
    "defense": 15,
    "breakthrough": 7,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 30,
    "hard_attack": 2,
    "ap_attack": 5,
    "air_attack": 0,
    "lend_lease_cost": 4,
    "build_cost_ic": 4,
    "resources": {
      "tungsten": 1,
      "steel": 2
    },
    "archetype": "artillery_equipment",
    "parent": "artillery_equipment_1",
    "types": [
      "artillery",
      "infantry"
    ],
    "techYear": 1939
  },
  {
    "equipmentName": "artillery_equipment_3",
    "year": 1942,
    "reliability": 0.8,
    "defense": 18,
    "breakthrough": 8,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 34,
    "hard_attack": 2,
    "ap_attack": 5,
    "air_attack": 0,
    "lend_lease_cost": 4,
    "build_cost_ic": 4.5,
    "resources": {
      "tungsten": 1,
      "steel": 3
    },
    "archetype": "artillery_equipment",
    "parent": "artillery_equipment_2",
    "types": [
      "artillery",
      "infantry"
    ],
    "techYear": 1942
  },
  {
    "equipmentName": "rocket_artillery_equipment_1",
    "year": 1940,
    "reliability": 0.8,
    "defense": 12,
    "breakthrough": 9,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 30,
    "hard_attack": 1,
    "ap_attack": 2,
    "air_attack": 0,
    "build_cost_ic": 4,
    "resources": {
      "tungsten": 2,
      "steel": 1
    },
    "archetype": "rocket_artillery_equipment",
    "types": [
      "artillery",
      "motorized",
      "rocket"
    ],
    "techYear": 1940
  },
  {
    "equipmentName": "rocket_artillery_equipment_2",
    "year": 1943,
    "reliability": 0.8,
    "defense": 15,
    "breakthrough": 12,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 38,
    "hard_attack": 1,
    "ap_attack": 2,
    "air_attack": 0,
    "build_cost_ic": 5,
    "resources": {
      "tungsten": 2,
      "steel": 1
    },
    "archetype": "rocket_artillery_equipment",
    "parent": "rocket_artillery_equipment_1",
    "types": [
      "artillery",
      "motorized",
      "rocket"
    ],
    "techYear": 1943
  },
  {
    "equipmentName": "motorized_rocket_equipment_1",
    "year": 1939,
    "reliability": 0.8,
    "defense": 15,
    "breakthrough": 12,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 36,
    "hard_attack": 1,
    "ap_attack": 2,
    "air_attack": 0,
    "build_cost_ic": 12,
    "resources": {
      "rubber": 1,
      "tungsten": 2,
      "steel": 1
    },
    "fuel_consumption": 0.12,
    "archetype": "motorized_rocket_equipment",
    "types": [
      "artillery",
      "motorized",
      "rocket"
    ],
    "techYear": 1939
  },
  {
    "equipmentName": "infantry_equipment_0",
    "year": 1918,
    "active": true,
    "reliability": 0.9,
    "maximum_speed": 4,
    "defense": 20,
    "breakthrough": 2,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 3,
    "hard_attack": 0.5,
    "ap_attack": 1,
    "air_attack": 0,
    "lend_lease_cost": 1,
    "build_cost_ic": 0.43,
    "resources": {
      "steel": 2
    },
    "archetype": "infantry_equipment",
    "types": [
      "infantry"
    ],
    "techYear": 1918
  },
  {
    "equipmentName": "infantry_equipment_1",
    "year": 1936,
    "active": true,
    "reliability": 0.9,
    "maximum_speed": 4,
    "defense": 22,
    "breakthrough": 3,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 6,
    "hard_attack": 1,
    "ap_attack": 4,
    "air_attack": 0,
    "lend_lease_cost": 1,
    "build_cost_ic": 0.5,
    "resources": {
      "steel": 2
    },
    "archetype": "infantry_equipment",
    "parent": "infantry_equipment_0",
    "types": [
      "infantry"
    ],
    "techYear": 1936
  },
  {
    "equipmentName": "infantry_equipment_2",
    "year": 1939,
    "active": true,
    "reliability": 0.9,
    "maximum_speed": 4,
    "defense": 28,
    "breakthrough": 4,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 9,
    "hard_attack": 1.5,
    "ap_attack": 5,
    "air_attack": 0,
    "lend_lease_cost": 1,
    "build_cost_ic": 0.58,
    "resources": {
      "steel": 3
    },
    "archetype": "infantry_equipment",
    "parent": "infantry_equipment_1",
    "types": [
      "infantry"
    ],
    "techYear": 1939
  },
  {
    "equipmentName": "infantry_equipment_3",
    "year": 1942,
    "active": true,
    "reliability": 0.8,
    "maximum_speed": 4,
    "defense": 34,
    "breakthrough": 5,
    "hardness": 0,
    "armor_value": 0,
    "soft_attack": 12,
    "hard_attack": 2,
    "ap_attack": 10,
    "air_attack": 0,
    "lend_lease_cost": 1,
    "build_cost_ic": 0.69,
    "resources": {
      "steel": 4
    },
    "archetype": "infantry_equipment",
    "parent": "infantry_equipment_2",
    "types": [
      "infantry"
    ],
    "techYear": 1942
  },
  {
    "equipmentName": "mechanized_equipment_1",
    "year": 1940,
    "upgrades": [
      "tank_reliability_upgrade",
      "tank_engine_upgrade",
      "tank_armor_upgrade",
      "mech_cost_upgrade"
    ],
    "maximum_speed": 8,
    "reliability": 0.8,
    "defense": 26,
    "breakthrough": 6,
    "hardness": 0.6,
    "armor_value": 10,
    "ap_attack": 11,
    "air_attack": 0,
    "lend_lease_cost": 5,
    "build_cost_ic": 8,
    "resources": {
      "steel": 2,
      "rubber": 1
    },
    "fuel_consumption": 2.4,
    "supply_truck": false,
    "archetype": "mechanized_equipment",
    "types": [
      "mechanized"
    ],
    "techYear": 1940
  },
  {
    "equipmentName": "mechanized_equipment_2",
    "year": 1942,
    "upgrades": [
      "tank_reliability_upgrade",
      "tank_engine_upgrade",
      "tank_armor_upgrade",
      "mech_cost_upgrade"
    ],
    "maximum_speed": 10,
    "reliability": 0.8,
    "defense": 30,
    "breakthrough": 8,
    "hardness": 0.7,
    "armor_value": 15,
    "ap_attack": 16,
    "air_attack": 0,
    "lend_lease_cost": 5,
    "build_cost_ic": 10,
    "resources": {
      "steel": 3,
      "rubber": 1
    },
    "fuel_consumption": 2.4,
    "supply_truck": false,
    "archetype": "mechanized_equipment",
    "parent": "mechanized_equipment_1",
    "types": [
      "mechanized"
    ],
    "techYear": 1942
  },
  {
    "equipmentName": "mechanized_equipment_3",
    "year": 1944,
    "upgrades": [
      "tank_reliability_upgrade",
      "tank_engine_upgrade",
      "tank_armor_upgrade",
      "mech_cost_upgrade"
    ],
    "maximum_speed": 12,
    "reliability": 0.8,
    "defense": 34,
    "breakthrough": 10,
    "hardness": 0.75,
    "armor_value": 20,
    "ap_attack": 21,
    "air_attack": 0,
    "lend_lease_cost": 5,
    "build_cost_ic": 12,
    "resources": {
      "steel": 4,
      "rubber": 1
    },
    "fuel_consumption": 2.4,
    "supply_truck": false,
    "archetype": "mechanized_equipment",
    "parent": "mechanized_equipment_2",
    "types": [
      "mechanized"
    ],
    "techYear": 1944
  },
  {
    "equipmentName": "motorized_equipment_1",
    "year": 1936,
    "maximum_speed": 12,
    "reliability": 0.8,
    "hardness": 0.1,
    "breakthrough": 5,
    "lend_lease_cost": 5,
    "build_cost_ic": 2.5,
    "resources": {
      "rubber": 1,
      "steel": 1
    },
    "fuel_consumption": 1.2,
    "supply_truck": true,
    "archetype": "motorized_equipment",
    "types": [
      "motorized"
    ],
    "techYear": 1936
  },
  {
    "equipmentName": "railway_gun_equipment_1",
    "year": 1934,
    "active": false,
    "reliability": 0.8,
    "maximum_speed": 5,
    "railway_gun_attack": 25,
    "manpower": 1000,
    "archetype": "railway_gun_equipment",
    "build_cost_ic": 800,
    "resources": {
      "steel": 4,
      "tungsten": 2,
      "chromium": 2
    },
    "types": [
      "railway_gun"
    ],
    "techYear": 1936
  },
  {
    "equipmentName": "support_equipment_1",
    "year": 1918,
    "reliability": 0.8,
    "lend_lease_cost": 1,
    "build_cost_ic": 4,
    "resources": {
      "aluminium": 1,
      "steel": 2
    },
    "archetype": "support_equipment",
    "types": [
      "infantry",
      "motorized"
    ],
    "techYear": 1918
  },
  {
    "equipmentName": "light_tank_chassis_0",
    "year": 1922,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type",
          "tank_non_tracked_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 1,
    "reliability": 0.8,
    "hardness": 0.8,
    "armor_value": 5,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "lt0",
    "derived_variant_name": "light_tank_equipment_0",
    "archetype": "light_tank_chassis",
    "upgrades": [
      "tank_nsb_engine_upgrade",
      "tank_nsb_armor_upgrade"
    ],
    "types": [
      "armor"
    ],
    "techYear": 1918
  },
  {
    "equipmentName": "light_tank_chassis_1",
    "year": 1934,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type",
          "tank_non_tracked_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 1.25,
    "reliability": 0.95,
    "hardness": 0.8,
    "armor_value": 10,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "lt1",
    "derived_variant_name": "light_tank_equipment_1",
    "archetype": "light_tank_chassis",
    "parent": "light_tank_chassis_0",
    "types": [
      "armor"
    ],
    "techYear": 1934
  },
  {
    "equipmentName": "light_tank_chassis_2",
    "year": 1936,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type",
          "tank_non_tracked_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4.5,
    "build_cost_ic": 1.6,
    "reliability": 1.1,
    "hardness": 0.8,
    "armor_value": 15,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "lt2",
    "derived_variant_name": "light_tank_equipment_2",
    "archetype": "light_tank_chassis",
    "parent": "light_tank_chassis_1",
    "types": [
      "armor"
    ],
    "techYear": 1936
  },
  {
    "equipmentName": "light_tank_chassis_3",
    "year": 1942,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type",
          "tank_non_tracked_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 5,
    "build_cost_ic": 2,
    "reliability": 1.3,
    "hardness": 0.8,
    "armor_value": 20,
    "resources": {
      "steel": 2
    },
    "manpower": 2,
    "abbreviation": "lt3",
    "derived_variant_name": "light_tank_equipment_3",
    "archetype": "light_tank_chassis",
    "parent": "light_tank_chassis_2",
    "types": [
      "armor"
    ],
    "techYear": 1941
  },
  {
    "equipmentName": "medium_tank_chassis_0",
    "year": 1922,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_radio_module",
          "tank_special_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 3
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 2.5,
    "reliability": 0.75,
    "armor_value": 25,
    "hardness": 0.85,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "mt0",
    "derived_variant_name": "medium_tank_equipment_0",
    "archetype": "medium_tank_chassis",
    "upgrades": [
      "tank_nsb_engine_upgrade",
      "tank_nsb_armor_upgrade"
    ],
    "types": [
      "armor"
    ],
    "techYear": 1918
  },
  {
    "equipmentName": "medium_tank_chassis_1",
    "year": 1936,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_radio_module",
          "tank_special_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 3
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 2.5,
    "reliability": 1,
    "armor_value": 35,
    "hardness": 0.85,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "mt1",
    "derived_variant_name": "medium_tank_equipment_1",
    "archetype": "medium_tank_chassis",
    "parent": "medium_tank_chassis_0",
    "types": [
      "armor"
    ],
    "techYear": 1936
  },
  {
    "equipmentName": "medium_tank_chassis_2",
    "year": 1940,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_radio_module",
          "tank_special_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 3
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 3.2,
    "reliability": 1.3,
    "armor_value": 45,
    "hardness": 0.85,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "mt2",
    "derived_variant_name": "medium_tank_equipment_2",
    "parent": "medium_tank_chassis_1",
    "archetype": "medium_tank_chassis",
    "types": [
      "armor"
    ],
    "techYear": 1940
  },
  {
    "equipmentName": "medium_tank_chassis_3",
    "year": 1943,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_radio_module",
          "tank_special_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_secondary_turret",
        "count": {
          "LESS_THAN": 3
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4.5,
    "build_cost_ic": 4,
    "reliability": 1.6,
    "armor_value": 50,
    "hardness": 0.85,
    "resources": {
      "steel": 2
    },
    "manpower": 2,
    "abbreviation": "mt3",
    "derived_variant_name": "medium_tank_equipment_3",
    "parent": "medium_tank_chassis_2",
    "archetype": "medium_tank_chassis",
    "types": [
      "armor"
    ],
    "techYear": 1943
  },
  {
    "equipmentName": "heavy_tank_chassis_0",
    "year": 1922,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type",
          "tank_heavy_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 10,
    "reliability": 1,
    "armor_value": 30,
    "hardness": 0.95,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "hv0",
    "derived_variant_name": "heavy_tank_equipment_0",
    "archetype": "heavy_tank_chassis",
    "upgrades": [
      "tank_nsb_engine_upgrade",
      "tank_nsb_armor_upgrade"
    ],
    "types": [
      "armor"
    ],
    "techYear": 1918
  },
  {
    "equipmentName": "heavy_tank_chassis_1",
    "year": 1936,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type",
          "tank_heavy_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 3.5,
    "build_cost_ic": 10,
    "reliability": 1,
    "armor_value": 35,
    "hardness": 0.95,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "hv1",
    "derived_variant_name": "heavy_tank_equipment_1",
    "archetype": "heavy_tank_chassis",
    "parent": "heavy_tank_chassis_0",
    "types": [
      "armor"
    ],
    "techYear": 1934
  },
  {
    "equipmentName": "heavy_tank_chassis_2",
    "year": 1940,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type",
          "tank_heavy_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 10,
    "reliability": 1.15,
    "armor_value": 55,
    "hardness": 0.95,
    "resources": {
      "steel": 1,
      "chromium": 1
    },
    "manpower": 2,
    "abbreviation": "hv2",
    "derived_variant_name": "heavy_tank_equipment_2",
    "archetype": "heavy_tank_chassis",
    "parent": "heavy_tank_chassis_1",
    "types": [
      "armor"
    ],
    "techYear": 1940
  },
  {
    "equipmentName": "heavy_tank_chassis_3",
    "year": 1943,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament",
          "tank_flamethrower"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type",
          "tank_heavy_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 12,
    "reliability": 1.3,
    "armor_value": 75,
    "hardness": 0.95,
    "resources": {
      "steel": 2,
      "chromium": 1
    },
    "manpower": 2,
    "abbreviation": "hv3",
    "derived_variant_name": "heavy_tank_equipment_3",
    "archetype": "heavy_tank_chassis",
    "parent": "heavy_tank_chassis_2",
    "types": [
      "armor"
    ],
    "techYear": 1943
  },
  {
    "equipmentName": "modern_tank_chassis_1",
    "year": 1948,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type",
          "tank_heavy_turret_type",
          "tank_modern_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 1
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4.5,
    "build_cost_ic": 6,
    "reliability": 1.6,
    "armor_value": 75,
    "hardness": 0.95,
    "resources": {
      "steel": 2,
      "chromium": 1
    },
    "manpower": 2,
    "abbreviation": "mbt0",
    "derived_variant_name": "modern_tank_equipment_1",
    "archetype": "modern_tank_chassis",
    "upgrades": [
      "tank_nsb_engine_upgrade",
      "tank_nsb_armor_upgrade"
    ],
    "types": [
      "armor"
    ],
    "techYear": 1945
  },
  {
    "equipmentName": "super_heavy_tank_chassis_1",
    "year": 1943,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type",
          "tank_heavy_turret_type",
          "tank_super_heavy_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module",
          "tank_secondary_turret"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_secondary_turret",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 1
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 2.5,
    "build_cost_ic": 24,
    "reliability": 1.3,
    "armor_value": 85,
    "hardness": 1,
    "resources": {
      "steel": 3,
      "chromium": 2
    },
    "manpower": 2,
    "abbreviation": "sh0",
    "derived_variant_name": "super_heavy_tank_equipment_1",
    "archetype": "super_heavy_tank_chassis",
    "upgrades": [
      "tank_nsb_engine_upgrade",
      "tank_nsb_armor_upgrade"
    ],
    "types": [
      "armor"
    ],
    "techYear": 1943
  },
  {
    "equipmentName": "amphibious_tank_chassis_1",
    "year": 1940,
    "module_slots": {
      "main_armament_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_small_main_armament"
        ]
      },
      "turret_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_light_turret_type",
          "tank_medium_turret_type"
        ]
      },
      "suspension_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_suspension_type"
        ]
      },
      "armor_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_armor_type"
        ]
      },
      "engine_type_slot": {
        "required": true,
        "allowed_module_categories": [
          "tank_engine_type"
        ]
      },
      "special_type_slot_1": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      },
      "special_type_slot_2": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      },
      "special_type_slot_3": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      },
      "special_type_slot_4": {
        "required": false,
        "allowed_module_categories": [
          "tank_special_module",
          "tank_radio_module"
        ]
      }
    },
    "module_count_limit": [
      {
        "module": "sloped_armor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "category": "tank_radio_module",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "amphibious_drive",
        "count": {
          "LESS_THAN": 1
        }
      },
      {
        "module": "wet_ammo_storage",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "squeezebore_adaptor",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "armor_skirts",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "dozer_blade",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "easy_maintenance",
        "count": {
          "LESS_THAN": 2
        }
      },
      {
        "module": "auto_loader",
        "count": {
          "LESS_THAN": 2
        }
      }
    ],
    "fuel_consumption": 0,
    "maximum_speed": 4,
    "build_cost_ic": 4.5,
    "reliability": 1.1,
    "armor_value": 15,
    "hardness": 0.85,
    "resources": {
      "steel": 1
    },
    "manpower": 2,
    "abbreviation": "am0",
    "derived_variant_name": "amphibious_tank_equipment_1",
    "archetype": "amphibious_tank_chassis",
    "upgrades": [
      "tank_nsb_engine_upgrade",
      "tank_nsb_armor_upgrade"
    ],
    "types": [
      "armor"
    ],
    "techYear": 1938
  }
];