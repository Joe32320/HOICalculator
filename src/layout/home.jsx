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
import { ArmyHomePage } from './armyHome';
import SelectFieldWrapper from '../components/fields/SelectFieldWrapper';
import { AirHomePage } from './airHome';
import { ProductionHomePage } from './productionHome';
import { SettingsPage } from './settings';
import { getBlankDivisionBrigadeFields } from '../components/calculators/divisionDesigner/divisionPicker';

const useStyles = makeStyles(() => ({
    padding: {
        paddingRight: '20px',
        paddingLeft: '20px',
        minHeight: '930px'

    },
}))

export function HomePage() {
    const classes = useStyles();
    const [area, setArea] = useState('settings');
    const [globalState, setGlobalState] = useState({
        year: 'thirtySix',
        landDoctrine: 'mwll',
        landDoctrineNum: 0,
        enemyLandDoctrine: 'mwll',
        enemyLandDoctrineNum: 0,
        yearNum: 1936,
        savedDivisionTemplates: {},
    })

    return <Card className={classes.padding}>
        <Typography variant='h4'>HOI IV Calculator</Typography>
        <SelectFieldWrapper 
            startValue={area}
            callBack={(f,v) => setArea(v)}
            id="HomePageSelectField"
            options={[
                {id: 'settings', name: 'Settings'},
                {id: 'army', name: 'Land'},
                {id: 'sea', name: 'Sea'},
                {id: 'air', name: 'Air'},
                {id: 'production', name: 'Production'},
                
            ]}
            noDefault={true}
        />
        {area === 'settings' && <SettingsPage globalState={globalState} setGlobalState={setGlobalState}  />}
        {area === 'army' && <ArmyHomePage globalState={globalState} setGlobalState={setGlobalState} />}
        {area === 'sea' && <ArmyHomePage />}
        {area === 'air' && <AirHomePage />}
        {area === 'production' && <ProductionHomePage />}
        
    </Card>

}