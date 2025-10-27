import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { makeStyles } from '@mui/styles';
import SelectFieldWrapper from '../components/fields/SelectFieldWrapper';
import TextFieldWrapper from '../components/fields/TextFieldWrapper';

const useStyles = makeStyles(() => ({
    padding: {
        paddingRight: '20px',
        paddingLeft: '20px',
        minHeight: '930px'

    },
}))

export function SettingsPage({ globalState, setGlobalState }) {
    const classes = useStyles();
    const [year, setYear] = useState(globalState.year);
    const [landDoctrine, setLandDoctrine] = useState(globalState.landDoctrine);
    const [landDoctrineNum, setLandDoctrineNum] = useState(globalState.landDoctrineNum);

    const [enemyLandDoctrine, setEnemyLandDoctrine] = useState(globalState.enemyLandDoctrine);
    const [enemyLandDoctrineNum, setEnemyLandDoctrineNum] = useState(globalState.enemyLandDoctrineNum);

    const setState = (n, v) => {
        switch (n) {
            case 'year':
                setYear(v);
                console.log('v',v)
                switch (v) {
                    case 'thirtySix':
                        setGlobalState({ ...globalState, year: v, yearNum: 1936 });
                        break;
                    case 'thirtySeven':
                        setGlobalState({ ...globalState, year: v, yearNum: 1937 });
                        break;
                    case 'thirtyEight':
                        setGlobalState({ ...globalState, year: v, yearNum: 1938 });
                        break;
                    case 'thirtyNine':
                        setGlobalState({ ...globalState, year: v, yearNum: 1939 });
                        break;
                    case 'forty':
                        setGlobalState({ ...globalState, year: v, yearNum: 1940 });
                        break;
                    case 'fortyOne':
                        setGlobalState({ ...globalState, year: v, yearNum: 1941 });
                        break;
                    case 'fortyTwo':
                        setGlobalState({ ...globalState, year: v, yearNum: 1942 });
                        break;
                    case 'fortyThree':
                        setGlobalState({ ...globalState, year: v, yearNum: 1943 });
                        break;
                    case 'fortyFour':
                        setGlobalState({ ...globalState, year: v, yearNum: 1944 });
                        break;
                    case 'fortyFive':
                        setGlobalState({ ...globalState, year: v, yearNum: 1945 });
                        break;
                    case 'end':
                        setGlobalState({ ...globalState, year: v, yearNum: 1950 });
                        break;
                }




                break;
            case 'landDoctrineSelect':
                setLandDoctrine(v);
                setGlobalState({ ...globalState, landDoctrine: v });
                break;
            case 'landDoctrineNum':
                setLandDoctrineNum(v);
                setGlobalState({ ...globalState, landDoctrineNum: v });
                break;
            case 'enemyLandDoctrineSelect':
                setEnemyLandDoctrine(v);
                setGlobalState({ ...globalState, enemyLandDoctrine: v });
                break;
            case 'enemyLandDoctrineNum':
                setEnemyLandDoctrineNum(v);
                setGlobalState({ ...globalState, enemyLandDoctrineNum: v });
                break;
        }
    }

    return <>
        <Grid container spacing={2} paddingTop={2}>
            <Grid item xs={3}>
                <SelectFieldWrapper
                    label="Start year"
                    startValue={year}
                    callBack={(f, v) => setState(f, v)}
                    id="year"
                    options={[
                        { id: 'thirtySix', name: '1936' },
                        { id: 'thirtySeven', name: '1937' },
                        { id: 'thirtyEight', name: '1938' },
                        { id: 'thirtyNine', name: '1939' },
                        { id: 'forty', name: '1940' },
                        { id: 'fortyOne', name: '1941' },
                        { id: 'fortyTwo', name: '1942' },
                        { id: 'fortyThree', name: '1943' },
                        { id: 'fortyFour', name: '1944' },
                        { id: 'fortyFive', name: '1945' },
                        { id: 'end', name: '1950' },
                    ]}
                    noDefault={true}
                />
            </Grid>
            <Grid item xs={3} container>
                <Grid item xs={12}>
                    <SelectFieldWrapper
                        label="Land doctrine"
                        startValue={landDoctrine}
                        callBack={(f, v) => setState(f, v)}
                        id="landDoctrineSelect"
                        options={[
                            { id: 'mwll', name: 'Mobile Warfare L + L' },
                            { id: 'mwlr', name: 'Mobile Warfare L + R' },
                            { id: 'mwrl', name: 'Mobile Warfare R + L' },
                            { id: 'mwrr', name: 'Mobile Warfare R + R' },
                            { id: 'sfll', name: 'Superior Firepower L + L' },
                            { id: 'sflr', name: 'Superior Firepower L + R' },
                            { id: 'sfrl', name: 'Superior Firepower R + L' },
                            { id: 'sfrr', name: 'Superior Firepower R + R' },
                            { id: 'gbl', name: 'Grand Battleplan L' },
                            { id: 'gbr', name: 'Grand Battleplan R' },
                            { id: 'mal', name: 'Mass Assualt L' },
                            { id: 'mar', name: 'Mass Assualt R' },
                        ]}
                        noDefault={true}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        label="Land doctrine number"
                        startValue={landDoctrineNum}
                        callBack={(f, v) => setState(f, v)}
                        id="landDoctrineNum"
                    />
                </Grid>
                <Grid item xs={12}>
                    <SelectFieldWrapper
                        label=" Emeny Land doctrine"
                        startValue={enemyLandDoctrine}
                        callBack={(f, v) => setState(f, v)}
                        id="enemyLandDoctrineSelect"
                        options={[
                            { id: 'mwll', name: 'Mobile Warfare L + L' },
                            { id: 'mwlr', name: 'Mobile Warfare L + R' },
                            { id: 'mwrl', name: 'Mobile Warfare R + L' },
                            { id: 'mwrr', name: 'Mobile Warfare R + R' },
                            { id: 'sfll', name: 'Superior Firepower L + L' },
                            { id: 'sflr', name: 'Superior Firepower L + R' },
                            { id: 'sfrl', name: 'Superior Firepower R + L' },
                            { id: 'sfrr', name: 'Superior Firepower R + R' },
                            { id: 'gbl', name: 'Grand Battleplan L' },
                            { id: 'gbr', name: 'Grand Battleplan R' },
                            { id: 'mal', name: 'Mass Assualt L' },
                            { id: 'mar', name: 'Mass Assualt R' },
                        ]}
                        noDefault={true}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        label="Enemy Land doctrine number"
                        startValue={enemyLandDoctrineNum}
                        callBack={(f, v) => setState(f, v)}
                        id="enemyLandDoctrineNum"
                    />
                </Grid>
            </Grid>
        </Grid>


    </>

}