import React, { memo, useCallback, useEffect, useMemo, useReducer, useState } from "react";
import SelectFieldWrapper from "../../fields/SelectFieldWrapper";
import TextFieldWrapper from "../../fields/TextFieldWrapper";
import { Button, Grid, Typography } from '@mui/material'
import { regiments } from "../../../data/units";
import { ListTable } from "../../table/listTable";

const headers = [
    { keyValue: 'equipment', displayValue: 'Equipment' },
    { keyValue: 'number', displayValue: 'Number' },
    { keyValue: 'cost', displayValue: 'Cost' },
    { keyValue: 'factories', displayValue: 'Factories' },
]


function DivisionPicker({ callback, selectedDivision }) {
    const [fieldValues, setFieldValues] = useState(getBlankDivisionBrigadeFields());

    const onChangeValues = (fieldName, fieldValue) => {
        const updatedFieldValues = {...fieldValues};
        updatedFieldValues[fieldName] = regiments.find(r => r.unitName === fieldValue);
        
        setFieldValues(updatedFieldValues);

        const equipment = {};

        for (const company in updatedFieldValues) {
            const unit = updatedFieldValues[company];
            
            if (unit?.need) {
                for (const need in unit.need) {
                    if (equipment[need]) {
                        equipment[need] = equipment[need] + unit.need[need];
                    }
                    else {
                        equipment[need] = unit.need[need];
                    }
                }
            }
        }
        callback(equipment, updatedFieldValues);
    }

    useEffect(()=>{
        if(selectedDivision){
            setFieldValues({...getBlankDivisionBrigadeFields(), ...selectedDivision});
        }
        else{
            setFieldValues(getBlankDivisionBrigadeFields())
        }
        

    },[selectedDivision])


    const frontLineOptions = regiments.sort((a, b) => (-a.ai_priority + b.ai_priority)).filter(r => r && r.categories && r.categories.every(c => c != 'category_support_battalions')).map((c) => ({
        id: c.unitName,
        name: c.unitName,
        icon: c.icon,
        need: c.need,
    }))

    const supportOptions = regiments.filter(r => r && r.categories && r.categories.some(c => c == 'category_support_battalions')).map((c) => ({
        id: c.unitName,
        name: c.unitName,
        icon: c.icon,
        need: c.need,
    }))

    return (
        <>
            <Grid container spacing={2}>
                <Grid item container xs={12}>
                    <Grid item xs={12}>
                        <Typography variant="h6">Division Designer</Typography>
                    </Grid>
                </Grid>
                <Grid item container xs={2}>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='supportCompanyOne'
                            startValue=""
                            options={supportOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.supportCompanyOne?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='supportCompanyTwo'
                            startValue=""
                            options={supportOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.supportCompanyTwo?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='supportCompanyThree'
                            startValue=""
                            options={supportOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.supportCompanyThree?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='supportCompanyFour'
                            startValue=""
                            options={supportOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.supportCompanyFour?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='supportCompanyFive'
                            startValue=""
                            options={supportOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.supportCompanyFive?.unitName}
                        />
                    </Grid>
                </Grid>

                <Grid item container xs={2}>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeOneCompanyOne'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeOneCompanyOne?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeOneCompanyTwo'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeOneCompanyTwo?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeOneCompanyThree'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeOneCompanyThree?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeOneCompanyFour'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeOneCompanyFour?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeOneCompanyFive'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeOneCompanyFive?.unitName}
                        />
                    </Grid>
                </Grid>

                <Grid item container xs={2}>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeTwoCompanyOne'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeTwoCompanyOne?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeTwoCompanyTwo'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeTwoCompanyTwo?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeTwoCompanyThree'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeTwoCompanyThree?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeTwoCompanyFour'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeTwoCompanyFour?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeTwoCompanyFive'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeTwoCompanyFive?.unitName}
                        />
                    </Grid>
                </Grid>

                <Grid item container xs={2}>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeThreeCompanyOne'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeThreeCompanyOne?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeThreeCompanyTwo'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeThreeCompanyTwo?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeThreeCompanyThree'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeThreeCompanyThree?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeThreeCompanyFour'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeThreeCompanyFour?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeThreeCompanyFive'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeThreeCompanyFive?.unitName}
                        />
                    </Grid>
                </Grid>

                <Grid item container xs={2}>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFourCompanyOne'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFourCompanyOne?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFourCompanyTwo'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFourCompanyTwo?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFourCompanyThree'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFourCompanyThree?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFourCompanyFour'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFourCompanyFour?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFourCompanyFive'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFourCompanyFive?.unitName}
                        />
                    </Grid>
                </Grid>

                <Grid item container xs={2} spacing={0.5}>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFiveCompanyOne'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFiveCompanyOne?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFiveCompanyTwo'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFiveCompanyTwo?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFiveCompanyThree'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFiveCompanyThree?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFiveCompanyFour'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFiveCompanyFour?.unitName}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <SelectFieldWrapper
                            id='brigadeFiveCompanyFive'
                            startValue=""
                            options={frontLineOptions}
                            callBack={onChangeValues}
                            setValueTo={fieldValues?.brigadeFiveCompanyFive?.unitName}
                        />
                    </Grid>
                </Grid>
            </Grid>
        </>
    );

}

export default DivisionPicker

export function getBlankDivisionBrigadeFields(){
    return {
        supportCompanyOne: {unitName: ''},
        supportCompanyTwo: {unitName: ''},
        supportCompanyThree: {unitName: ''},
        supportCompanyFour: {unitName: ''},
        supportCompanyFive: {unitName: ''},

        brigadeOneCompanyOne: {unitName: ''},
        brigadeOneCompanyTwo: {unitName: ''},
        brigadeOneCompanyThree: {unitName: ''},
        brigadeOneCompanyFour: {unitName: ''},
        brigadeOneCompanyFive: {unitName: ''},

        brigadeTwoCompanyOne: {unitName: ''},
        brigadeTwoCompanyTwo: {unitName: ''},
        brigadeTwoCompanyThree: {unitName: ''},
        brigadeTwoCompanyFour: {unitName: ''},
        brigadeTwoCompanyFive: {unitName: ''},

        brigadeThreeCompanyOne: {unitName: ''},
        brigadeThreeCompanyTwo: {unitName: ''},
        brigadeThreeCompanyThree: {unitName: ''},
        brigadeThreeCompanyFour: {unitName: ''},
        brigadeThreeCompanyFive: {unitName: ''},

        brigadeFourCompanyOne: {unitName: ''},
        brigadeFourCompanyTwo: {unitName: ''},
        brigadeFourCompanyThree: {unitName: ''},
        brigadeFourCompanyFour: {unitName: ''},
        brigadeFourCompanyFive: {unitName: ''},

        brigadeFiveCompanyOne: {unitName: ''},
        brigadeFiveCompanyTwo: {unitName: ''},
        brigadeFiveCompanyThree: {unitName: ''},
        brigadeFiveCompanyFour: {unitName: ''},
        brigadeFiveCompanyFive: {unitName: ''},

    }
}