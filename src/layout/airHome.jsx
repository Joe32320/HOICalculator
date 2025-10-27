import React, { useState } from 'react';
import { Card, Typography } from '@mui/material';
import ListTable from '../components/table/listTable';
import { makeStyles } from '@mui/styles';
import Tabs from '../components/tabs/tabs';
import DivisionProductionCalculator from '../components/calculators/divisionProductionCalculator/divisionProductionCalculator';
import { InfantryIcon } from '../icons/regimentIcons';
import EquipmentProductionCalculator from '../components/calculators/equipmentPRoductionCalculator/equipmentProductionCalculator';
import DivisionDesigner from '../components/calculators/divisionDesigner/divisionDesigner';
import { AirBattleCalculator } from '../components/calculators/airBattleCalculator/airBattleCalculator';

const useStyles = makeStyles(() => ({
    padding: {
        paddingRight: '20px',
        paddingLeft: '20px',
        minHeight: '930px'

    },
}))

export function AirHomePage() {
    const classes = useStyles();

    const tabs = [
        // {
        //     label: ' Division Designer',
        //     component: <DivisionDesigner />
        // },
        // {
        //     label: ' Division Production Calculator',
        //     component: <DivisionProductionCalculator />
        // },
        // {
        //     label: 'Equipment Production Calculator',
        //     component: <EquipmentProductionCalculator />
        // },
        {
            label: 'Air Battle Calculator',
            component: <AirBattleCalculator />
        },

    ];

    return <Tabs tabsData={tabs} />

}