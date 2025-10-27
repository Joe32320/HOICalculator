import React from 'react';
import { makeStyles } from '@mui/styles';
import Tabs from '../components/tabs/tabs';
import DivisionProductionCalculator from '../components/calculators/divisionProductionCalculator/divisionProductionCalculator';
import DivisionDesigner from '../components/calculators/divisionDesigner/divisionDesigner';
import { TankBuilder } from '../components/calculators/tankBuilder/tankBuilder';

const useStyles = makeStyles(() => ({
    padding: {
        paddingRight: '20px',
        paddingLeft: '20px',
        minHeight: '930px'

    },
}))

export function ArmyHomePage({globalState, setGlobalState}) {
    const classes = useStyles();

    const tabs = [
        {
            label: ' Division Designer',
            component: <DivisionDesigner globalState={globalState} setGlobalState={setGlobalState}/>
        },
        {
            label: 'Tank Builder',
            component: <TankBuilder globalState={globalState} />
        },

    ];

    return <Tabs tabsData={tabs} />

}