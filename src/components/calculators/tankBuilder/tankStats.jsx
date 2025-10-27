import React from "react";
import { memo, useEffect, useState } from "react";
import { ListTable } from "../../table/listTable";
import { GetArmour, GetHardAttack, GetPiercing, GetSoftAttack } from "./tankStatFunctions";

const headers = [
    { keyValue: 'statName', displayValue: 'Stat Name' },
    { keyValue: 'statValue', displayValue: 'Stat Value' },
]


const TankStats = ({ currentTank }) => {
    let newTank = [];
    if (currentTank?.tankChassis &&
        currentTank?.mainWeaponSlot &&
        currentTank?.turretSlot &&
        currentTank?.suspensionSlot &&
        currentTank?.armourSlot &&
        currentTank?.engineTypeSlot) {


        console.log(currentTank)


        newTank = [{
            statName: 'Soft Attack',
            statValue: GetSoftAttack(currentTank)
        },
        {
            statName: 'Hard Attack',
            statValue: GetHardAttack(currentTank)
        },
        {
            statName: 'Defence',
            statValue: Object.entries(currentTank).map(t => {
                return t[1]?.add_stats?.defense ? t[1]?.add_stats?.defense : 0;
            }).reduce((partialSum, a) => partialSum + a, 0)
        },
        {
            statName: 'Breakthrough',
            statValue: Object.entries(currentTank).map(t => {
                return t[1]?.add_stats?.breakthrough ? t[1]?.add_stats?.breakthrough : 0;
            }).reduce((partialSum, a) => partialSum + a, 0)
        },
        {
            statName: 'Armour',
            statValue: GetArmour(currentTank)
        },
        {
            statName: 'Piercing',
            statValue: GetPiercing(currentTank)
        },
        {
            statName: 'Hardness',
            statValue: Object.entries(currentTank).map(t => {
                return t[1]?.hardness ? t[1]?.hardness : (t[1]?.add_stats?.hardness ? t[1]?.add_stats?.hardness : 0);
            }).reduce((partialSum, a) => partialSum + a, 0)
        },
        {
            statName: 'Reliability',
            statValue: Object.entries(currentTank).map(t => {
                return t[1]?.reliability ? t[1]?.reliability : (t[1]?.add_stats?.reliability ? t[1]?.add_stats?.reliability : 0);
            }).reduce((partialSum, a) => partialSum + a, 0)
        },

        {
            statName: 'Air Attack',
            statValue: Object.entries(currentTank).map(t => {
                return t[1]?.air_attack ? t[1]?.air_attack : (t[1]?.add_stats?.air_attack ? t[1]?.add_stats?.air_attack : 0);
            }).reduce((partialSum, a) => partialSum + a, 0)
        },

        ]



        //Soft attack y
        //Hard Attack y
        //Defence y
        //Breakthrough y
        //Armour y
        //picring
        //hardness y
        //airAttack
        //reliability
        //speed
        //supplyUse
        //FuelUse
        // build cost

        





    }






    return <div key={JSON.stringify(currentTank)}>
        <ListTable
            data={newTank}
            headers={headers}
        />
    </div>
}

export default (TankStats);