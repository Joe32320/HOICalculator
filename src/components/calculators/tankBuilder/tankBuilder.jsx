import React from "react";
import { Button, Grid } from "@mui/material";
import { useCallback } from "react";
import { useState } from "react";
import { TankPicker } from "./tankModulePicker";
import TankStats from "./tankStats";
import { tankUpgrades } from "../../../data/tankModules";




export function TankBuilder({ globalState, setGlobalState }) {

    const [currentTank, setCurrentTank] = useState({
        engineNum:  {
            ...tankUpgrades.tank_nsb_engine_upgrade,
            maximum_speed: tankUpgrades.tank_nsb_engine_upgrade.maximum_speed * 0,
            reliability: tankUpgrades.tank_nsb_engine_upgrade.reliability * 0,
            add_stats: {
                fuel_consumption: tankUpgrades.tank_nsb_engine_upgrade.add_stats.fuel_consumption * 0,
                build_cost_ic: tankUpgrades.tank_nsb_engine_upgrade.add_stats.build_cost_ic * 0,
            }
        },
        armourNum:  {
            ...tankUpgrades.tank_nsb_armor_upgrade,
            maximum_speed: tankUpgrades.tank_nsb_armor_upgrade.maximum_speed * 0,
            reliability: tankUpgrades.tank_nsb_armor_upgrade.reliability * 0,
            armor_value:  tankUpgrades.tank_nsb_armor_upgrade.armor_value * 0,
            add_stats: {
                breakthrough: tankUpgrades.tank_nsb_armor_upgrade.add_stats.breakthrough * 0,
                build_cost_ic: tankUpgrades.tank_nsb_armor_upgrade.add_stats.build_cost_ic * 0,
            }
        
    }});

    return (
        <Grid container >
            <Grid item xs={12}>
                <TankPicker  currentTank={currentTank} setCurrentTank={setCurrentTank} globalState={globalState} setGlobalState={setGlobalState}/>
            </Grid>
            <Grid item xs={12}>
                <TankStats currentTank={currentTank} />
            </Grid>
        </Grid>
    );
}