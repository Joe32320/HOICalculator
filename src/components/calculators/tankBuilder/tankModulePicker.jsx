import React from "react";

import { Button, Dialog, Grid } from "@mui/material";
import { useCallback } from "react";
import { useState } from "react";
import { equipment } from "../../../data/equipment";
import { tankModules } from "../../../data/tankModules";
import SelectFieldWrapper from "../../fields/SelectFieldWrapper";
import TextFieldWrapper from "../../fields/TextFieldWrapper";
import TankStats from "./tankStats";
import { SaveDialog } from "../../dialogs/saveDialog";
import { tankUpgrades } from "../../../data/tankModules";
import { regiments } from "../../../data/units";




export function TankPicker({ globalState, setGlobalState, setCurrentTank, currentTank }) {

    // const [currentTank, setCurrentTank] = useState({});
    const [isSaveModalOpen, setSaveModalState] = useState(false);

    const setState = useCallback((n, v) => {

        const updatedTank = { ...currentTank };
        updatedTank[n] = tankModules.find(m => m.moduleName == v ? v : undefined);
        if (n === 'engineNum') {
            v = v ? v : 0;
            updatedTank[n] = {
                ...tankUpgrades.tank_nsb_engine_upgrade,
                maximum_speed: tankUpgrades.tank_nsb_engine_upgrade.maximum_speed * v,
                reliability: tankUpgrades.tank_nsb_engine_upgrade.reliability * v,
                add_stats: {
                    fuel_consumption: tankUpgrades.tank_nsb_engine_upgrade.add_stats.fuel_consumption * v,
                    build_cost_ic: tankUpgrades.tank_nsb_engine_upgrade.add_stats.build_cost_ic * v,
                }
            };
        }
        if (n === 'armourNum') {
            v = v ? v : 0;
            updatedTank[n] = {
                ...tankUpgrades.tank_nsb_armor_upgrade,
                maximum_speed: tankUpgrades.tank_nsb_armor_upgrade.maximum_speed * v,
                reliability: tankUpgrades.tank_nsb_armor_upgrade.reliability * v,
                armor_value: tankUpgrades.tank_nsb_armor_upgrade.armor_value * v,
                add_stats: {
                    breakthrough: tankUpgrades.tank_nsb_armor_upgrade.add_stats.breakthrough * v,
                    build_cost_ic: tankUpgrades.tank_nsb_armor_upgrade.add_stats.build_cost_ic * v,
                }
            };
        }
        if (n === 'tankChassis') {
            updatedTank[n] = equipment.find(e => e.equipmentName === v);
        }
        if (n === 'tankType') {
            updatedTank[n] = regiments.find(r => r.unitName === v)
        }
        setCurrentTank(updatedTank);
        //console.log(n,v,updatedTank)
    }, [currentTank, setCurrentTank, tankModules, equipment])

    const tankModulesByYear = tankModules.filter(x => x.year <= globalState.yearNum);

    const armourOptions = tankModulesByYear.filter(e => e.category === 'tank_armor_type').map(e => ({
        id: e.moduleName,
        name: e.moduleName
    }));
    const engineOptions = tankModulesByYear.filter(e => e.category === 'tank_engine_type').map(e => ({
        id: e.moduleName,
        name: e.moduleName
    }));
    const suspensionOptions = tankModulesByYear.filter(e => e.category === 'tank_suspension_type').map(e => ({
        id: e.moduleName,
        name: e.moduleName
    }));
    const weaponOptions = tankModulesByYear.filter(e => e.category.includes('main_armament')).map(e => ({
        id: e.moduleName,
        name: e.moduleName
    }));
    const turretOptions = tankModulesByYear.filter(e => e.category.includes('turret_type')).map(e => ({
        id: e.moduleName,
        name: e.moduleName
    }));

    const secondaryOptions = tankModulesByYear.filter(e => e.category.includes('tank_special_module') || e.category.includes('tank_secondary_turret') || e.category.includes('tank_radio_module')).map(e => ({
        id: e.moduleName,
        name: e.moduleName
    }));

    const tankChassis = equipment.filter(e => e.equipmentName.includes('chassis') && e.techYear <= globalState.yearNum).map(t => ({
        id: t.equipmentName,
        name: t.equipmentName,
        stats: t
    }));

    const tankTypes = regiments.filter(r => r?.need && Object.entries(r?.need).some(n => n[0].includes('chassis'))).map(t => ({
        id: t.unitName,
        name: t.unitName,
        stats: t
    })).sort((a, b) => -a.stats.ai_priority + b.stats.ai_priority);

    function saveTankDesign() {

    }


    return (
        <>
            <Grid container spacing={2}>
                
                <Grid item xs={2}>
                        <SelectFieldWrapper
                            id="tankChassis"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={tankChassis}
                            label="Tank Chassis"
                        />
                    </Grid>
            </Grid>
            <Grid container spacing={2}>
                <Grid container xs={2} item >
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="mainWeaponSlot"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={weaponOptions}
                            label="Main Weapon"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="suspensionSlot"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={suspensionOptions}
                            label="Suspension"
                        />
                    </Grid>
                </Grid>

                <Grid container xs={2} item>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="turretSlot"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={turretOptions}
                            label="Turret"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="armourSlot"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={armourOptions}
                            label="Armour"
                        />
                    </Grid>
                </Grid>

                <Grid container xs={2} item>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="secondarySlotOne"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={secondaryOptions}
                            label="Secondary Slot"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="engineTypeSlot"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={engineOptions}
                            label="Engine Type"
                        />
                    </Grid>
                </Grid>

                <Grid container xs={2} item>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="secondarySlotTwo"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={secondaryOptions}
                            label="Secondary Slot"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextFieldWrapper
                            id="engineNum"
                            callBack={(n, v) => setState(n, v)}
                            startValue={0}
                            label="Engine Number"
                        />
                    </Grid>
                </Grid>

                <Grid container xs={2} item>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="secondarySlotThree"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={secondaryOptions}
                            label="Secondary Slot"
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextFieldWrapper
                            id="armourNum"
                            callBack={(n, v) => setState(n, v)}
                            startValue={0}
                            label="Armour Number"
                        />
                    </Grid>
                </Grid>

                <Grid container xs={2} item>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id="secondarySlotFour"
                            callBack={(n, v) => setState(n, v)}
                            startValue=""
                            options={secondaryOptions}
                            label="Secondary Slot"
                        />
                    </Grid>
                    <Grid item xs={12}>
                    <SelectFieldWrapper
                        id="tankType"
                        callBack={(n, v) => setState(n, v)}
                        startValue=""
                        options={tankTypes}
                        label="Tank Type"
                    />
                </Grid>
                </Grid>
                <Grid xs={10} item />

                <Grid xs={2} item>
                    <Button variant={'contained'} fullWidth>
                        Save
                    </Button>
                </Grid>
            </Grid>
            <Dialog
                open={isSaveModalOpen}
                fullWidth={true}
                maxWidth={'sm'}>
                <SaveDialog
                    saveHandler={saveTankDesign}
                    closeHandler={() => setSaveModalState(false)}
                />

            </Dialog>
        </>

    );
}