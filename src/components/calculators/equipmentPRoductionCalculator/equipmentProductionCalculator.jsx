import React, { memo, useCallback, useState } from "react";
import { Grid, TextField } from "@mui/material";
import TextFieldWrapper from "../../fields/TextFieldWrapper";

function EquipmentProductionCalculator({ equipemntArray }) {

    //useState holds object with all the values of the fields on the page
    const [fieldValues, setFieldValues] = useState({});

    //The basic set up we have on this page is we have 6 fields that take a user input, depending on what those fields are set to 
    //we set the final disabled to user input field to display the output, this useState holds that value.
    //When it changes, it triggers the useEffect in the child component, which actually updates the value the user sees on the page
    const [factoriesNeeded, setFactoriesNeeded] = useState('');

    //This field is the callback function that picks up the change in a field by the user and updates the useState here.
    //It also triggers the calculation of the output text field
    const onChangeValue = useCallback((fieldName, fieldValue) => {
        const newFieldValues = fieldValues;
        newFieldValues[fieldName] = fieldValue;
        setFieldValues(newFieldValues);
        calculateRequiredFactories(newFieldValues)
    }, [fieldValues, setFieldValues, calculateRequiredFactories]);


    //You can ignore all the maths here lol, the key thing is we take all the values entered in to the 6 fields by the user, calculate an output
    //And set the output value useState
    function calculateRequiredFactories(updatedFieldValues) {
        if (!Number.isNaN(updatedFieldValues.days) &&
            !Number.isNaN(updatedFieldValues.number) &&
            !Number.isNaN(updatedFieldValues.maxProduction) &&
            !Number.isNaN(updatedFieldValues.curProduction) &&
            !Number.isNaN(updatedFieldValues.icCost) &&
            !Number.isNaN(updatedFieldValues.curOutputRate) &&
            updatedFieldValues.days &&
            updatedFieldValues.number &&
            updatedFieldValues.maxProduction &&
            updatedFieldValues.curProduction &&
            updatedFieldValues.icCost &&
            updatedFieldValues.curOutputRate
        ) {

            const d = updatedFieldValues.days;
            const n = updatedFieldValues.number;
            const m = updatedFieldValues.maxProduction;
            const c = updatedFieldValues.curProduction;
            const i = updatedFieldValues.icCost;
            const o = updatedFieldValues.curOutputRate;

            const qt = 0.0447214 * Math.sqrt(((m * m * d) + (500 * (c * c))));


            const timeToPeakEff = ((500 * (m ** 2)) - (500 * (c ** 2))) / (m ** 2);

            if (timeToPeakEff < d) {
                const pZero = (0.0298143 * (((m ** 2) * 0) + (500 * (c ** 2))) ** (3 / 2)) / (m ** 2);
                const pAtTPeakEff = (0.0298143 * (((m ** 2) * timeToPeakEff) + (500 * (c ** 2))) ** (3 / 2)) / (m ** 2);

                const pRange = (pAtTPeakEff - pZero);

                const timeAtPeak = d - timeToPeakEff;

                const pRangeAtPeak = timeAtPeak* m;

                const totalOutputInTForOneFactory = (pRange + pRangeAtPeak) * 4.75 * o;

                const outputNeeded = i * n;

                const f = outputNeeded / totalOutputInTForOneFactory;
                setFactoriesNeeded(f);

            }
            else {
                const pZero = (0.0298143 * (((m ** 2) * 0) + (500 * (c ** 2))) ** (3 / 2)) / (m ** 2);
                const pAtT = (0.0298143 * (((m ** 2) * d) + (500 * (c ** 2))) ** (3 / 2)) / (m ** 2);

                const pRange = (pAtT - pZero);

                const totalOutputInTForOneFactory = pRange * 4.75 * o;

                const outputNeeded = i * n;

                const f = outputNeeded / totalOutputInTForOneFactory;
                setFactoriesNeeded(f);
            }


        }
        else {
            setFactoriesNeeded('');
        }
    }

    return (
        <>
            <Grid container spacing={0} rowSpacing={5}>
                <Grid item xs={3}>
                    <TextFieldWrapper
                        id='days'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Days'}
                    />
                </Grid>
                <Grid item xs={3}>
                    <TextFieldWrapper
                        id='number'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Number of equipment needed'}
                    />
                </Grid>
                <Grid item xs={3}>
                    <TextFieldWrapper
                        id='maxProduction'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Maximum Production Efficency'}
                    />
                </Grid>
                <Grid item xs={3}>
                    <TextFieldWrapper
                        id='curProduction'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Current Production Efficency'}
                    />
                </Grid>
                <Grid item xs={3}>
                    <TextFieldWrapper
                        id='icCost'
                        startValue=""
                        callBack={onChangeValue}
                        label={'IC cost of equipment'}
                    />
                </Grid>
                <Grid item xs={3}>
                    <TextFieldWrapper
                        id='curOutputRate'
                        startValue=""
                        callBack={onChangeValue}
                        label={'Current Output Rate'}
                    />
                </Grid>

                <Grid item xs={12}>
                    <TextFieldWrapper
                        id='factoriesNeeded'
                        startValue=''
                        setValueTo={factoriesNeeded}
                        callBack={onChangeValue}
                        label={'Factories Needed'}
                        disabled
                    />
                </Grid>
            </Grid>
        </>
    )

}

export default EquipmentProductionCalculator;