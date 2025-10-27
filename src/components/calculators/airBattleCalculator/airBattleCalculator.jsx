import React, { memo, useCallback, useState } from "react";
import SelectFieldWrapper from "../../fields/SelectFieldWrapper";
import { Grid } from '@mui/material'
import { regiments } from "../../../data/units";
import TextFieldWrapper from "../../fields/TextFieldWrapper";



export function AirBattleCalculator({ }) {

    const [fieldValues, setFieldValues] = useState({});
    const [outputFieldValues, setOutputValues] = useState({})

    const onChangeValue = (name, value) => {
        let newFieldValues = {...fieldValues};
        newFieldValues[name] = value;
        calculateValues(newFieldValues)
        setFieldValues(newFieldValues);
    };

    const calculateValues = (newFieldValues) => {
        if(
            !Number.isNaN(newFieldValues.attackersAttack) &&
            !Number.isNaN(newFieldValues.attackersDefence) &&
            !Number.isNaN(newFieldValues.attackersAgility) &&
            !Number.isNaN(newFieldValues.attackersSpeed) &&
            !Number.isNaN(newFieldValues.defendersAttack) &&
            !Number.isNaN(newFieldValues.defendersDefence) &&
            !Number.isNaN(newFieldValues.defendersAgility) &&
            !Number.isNaN(newFieldValues.defendersSpeed) &&
            newFieldValues.attackersAttack &&
            newFieldValues.attackersDefence &&
            newFieldValues.attackersAgility &&
            newFieldValues.attackersSpeed &&
            newFieldValues.defendersAttack &&
            newFieldValues.defendersDefence &&
            newFieldValues.defendersAgility &&
            newFieldValues.defendersSpeed 
            )
            {
                const aATT = newFieldValues.attackersAttack;
                const aDEF = newFieldValues.attackersDefence;
                const aAG = newFieldValues.attackersAgility;
                const aSP = newFieldValues.attackersSpeed;
                
                const dATT = newFieldValues.defendersAttack;
                const dDEF = newFieldValues.defendersDefence;
                const dAG = newFieldValues.defendersAgility;
                const dSP = newFieldValues.defendersSpeed;

                const aMOD = Math.max(Math.min(((aSP - dSP)/800 + (aAG - dAG)/100),1),-1);
                const aAGMOD = aAG >= dAG ? 0 : dAG/aAG >= 2.5 ? -0.675 : -0.45*((dAG/aAG)-1)

                const aDAM = 0.01 * 1000 * aATT/dDEF * (1+aMOD) * (1+ aAGMOD);

                const dMOD = Math.max(Math.min(((dSP - aSP)/1500 + (dAG - aAG)/100),1),-1);
                const dAGMOD = dAG >= aAG ? 0 : aAG/dAG >= 2.5 ? -0.675 : -0.45*((aAG/dAG)-1)

                const dDAM = 0.01 * 1000 * dATT/aDEF * (1+dMOD) * (1+ dAGMOD);

                const ratio = aDAM/dDAM;
                const diff = aDAM - dDAM;

                setOutputValues({
                    attackersDamageOutput: aDAM,
                    defendersDamageOutput: dDAM,
                    ratio: ratio,
                    diff: diff
                })

            }
    }

    // const calculateValues = (newFieldValues) => {
    //     if(
    //         !Number.isNaN(newFieldValues.attackersAttack) &&
    //         !Number.isNaN(newFieldValues.attackersDefence) &&
    //         !Number.isNaN(newFieldValues.attackersAgility) &&
    //         !Number.isNaN(newFieldValues.attackersSpeed) &&
    //         !Number.isNaN(newFieldValues.defendersAttack) &&
    //         !Number.isNaN(newFieldValues.defendersDefence) &&
    //         !Number.isNaN(newFieldValues.defendersAgility) &&
    //         !Number.isNaN(newFieldValues.defendersSpeed) &&
    //         newFieldValues.attackersAttack &&
    //         newFieldValues.attackersDefence &&
    //         newFieldValues.attackersAgility &&
    //         newFieldValues.attackersSpeed &&
    //         newFieldValues.defendersAttack &&
    //         newFieldValues.defendersDefence &&
    //         newFieldValues.defendersAgility &&
    //         newFieldValues.defendersSpeed 
    //         )
    //         {
    //             const aATT = newFieldValues.attackersAttack;
    //             const aDEF = newFieldValues.attackersDefence;
    //             const aAG = newFieldValues.attackersAgility;
    //             const aSP = newFieldValues.attackersSpeed;
                
    //             const dATT = newFieldValues.defendersAttack;
    //             const dDEF = newFieldValues.defendersDefence;
    //             const dAG = newFieldValues.defendersAgility;
    //             const dSP = newFieldValues.defendersSpeed;

    //             const aMOD = Math.max(Math.min(((aSP - dSP)/1500 + (aAG - dAG)/100),1),-1);
    //             const aAGMOD = aAG >= dAG ? 0 : dAG/aAG >= 2.5 ? -0.675 : -0.45*((dAG/aAG)-1)

    //             const aDAM = 0.01 * 1000 * aATT/dDEF * (1+aMOD) * (1+ aAGMOD);

    //             const dMOD = Math.max(Math.min(((dSP - aSP)/1500 + (dAG - aAG)/100),1),-1);
    //             const dAGMOD = dAG >= aAG ? 0 : aAG/dAG >= 2.5 ? -0.675 : -0.45*((aAG/dAG)-1)

    //             const dDAM = 0.01 * 1000 * dATT/aDEF * (1+dMOD) * (1+ dAGMOD);

    //             const ratio = aDAM/dDAM;
    //             const diff = aDAM - dDAM;

    //             setOutputValues({
    //                 attackersDamageOutput: aDAM,
    //                 defendersDamageOutput: dDAM,
    //                 ratio: ratio,
    //                 diff: diff
    //             })

    //         }
    // }


    return (
        <Grid container spacing={0} rowSpacing={5}>
            <Grid item container xs={6}>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='attackersAttack'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Attackers Air Attack'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='attackersDefence'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Attackers Air Defence'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='attackersAgility'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Attackers Agility'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='attackersSpeed'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Attackers Speed'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='attackersDamageOutput'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Attackers Damage Output'}
                        setValueTo={outputFieldValues.attackersDamageOutput}
                        disabled={true}
                    />
                </Grid>
            </Grid>
            <Grid item container xs={6}>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='defendersAttack'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Defenders Air Attack'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='defendersDefence'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Defenders Air Defence'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='defendersAgility'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Defenders Agility'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='defendersSpeed'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Defenders Speed'}
                    />
                </Grid>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='defendersDamageOutput'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Defenders Damage Output'}
                        setValueTo={outputFieldValues.defendersDamageOutput}
                        disabled={true}
                    />
                </Grid>
            </Grid>
            <Grid item xs={12}>
                <TextFieldWrapper
                    id='ratio'
                    startValue=""
                    callBack={onChangeValue}
                    label={'Ratio'}
                    setValueTo={outputFieldValues.ratio}
                    disabled={true}
                />
            </Grid>
            <Grid item xs={12}>
                <TextFieldWrapper
                    id='diff'
                    startValue=""
                    callBack={onChangeValue}
                    label={'Absolute Difference'}
                    setValueTo={outputFieldValues.diff}
                    disabled={true}
                />
            </Grid>
        </Grid>
    );


}