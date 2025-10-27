import React, { memo, useCallback, useEffect, useMemo, useReducer, useState } from "react";
import SelectFieldWrapper from "../../fields/SelectFieldWrapper";
import TextFieldWrapper from "../../fields/TextFieldWrapper";
import { Button, Grid, Typography } from '@mui/material'
import { regiments } from "../../../data/units";
import { ListTable } from "../../table/listTable";
import { getEquipmentByYear } from "../../../data/equipment";

const headers = [
    { keyValue: 'equipment', displayValue: 'Equipment' },
    { keyValue: 'number', displayValue: 'Number' },
    { keyValue: 'cost', displayValue: 'Cost' },
    { keyValue: 'factories', displayValue: 'Factories' },
]


function DivisionEquipmentList({ equipmentSelected, globalState }) {
    const [tableDataState, setTableData] = useState([]);
    const [factoryNumber, setFactoryNumber] = useState(0);

    useEffect(() => {
        let totalCost = 0;

        const currentEquipment = getEquipmentByYear(globalState.yearNum)

        Object.entries({...equipmentSelected}).forEach((e) => {
            totalCost +=  currentEquipment.find(x => x.archetype === e[0]) ? currentEquipment.find(x => x.archetype === e[0]).build_cost_ic * e[1] : 0
        })

        

        setTableData(Object.entries({...equipmentSelected}).map((e) => {
            return {
                equipment: e[0],
                number: e[1],
                cost: currentEquipment.find(x=> x.archetype === e[0])?.build_cost_ic,
                factories: currentEquipment.find(x=> x.archetype === e[0])?.build_cost_ic ? currentEquipment.find(x => x.archetype === e[0]).build_cost_ic * e[1] / totalCost * factoryNumber : 0,
            }
        }));
    }, [equipmentSelected, factoryNumber, setTableData]);

    const setFactories = (f, v) => {
        setFactoryNumber(v);
    }

    //console.log(getEquipmentByYear(1940))
    
    return (
        <>
            <Grid container spacing={2} paddingTop={2}>
                <Grid item xs={12}>
                    <TextFieldWrapper
                        label={'Factories'}
                        id={'FactoryField'}
                        callBack={setFactories}
                        setValueTo={factoryNumber}
                    />
                </Grid>
                <Grid item xs={12}>
                    <ListTable
                        data={tableDataState}
                        headers={headers}
                        size={'small'}
                    />
                </Grid>
            </Grid>
        </>
    );
}

export default DivisionEquipmentList;