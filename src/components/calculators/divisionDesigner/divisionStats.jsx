import React, { memo, useCallback, useEffect, useMemo, useReducer, useState } from "react";
import SelectFieldWrapper from "../../fields/SelectFieldWrapper";
import TextFieldWrapper from "../../fields/TextFieldWrapper";
import { Button, Grid, Typography } from '@mui/material'
import { regiments } from "../../../data/units";
import { ListTable } from "../../table/listTable";
import DivisionPicker from "./divisionPicker";
import DivisionEquipmentList from "./divisionEquipmentList";
import { getEquipmentByYear } from "../../../data/equipment";

const headers = [
    { keyValue: 'statName', displayValue: 'Stat Name' },
    { keyValue: 'statValue', displayValue: 'Stat Value' },
]


function DivisionStats({ globalState, setGlobalState, brigades }) {
    const [tableDataState, setTableData] = useState([]);
    const [equipment, setEquipment] = useState([]);

    //console.log(brigades)
    //console.log(getEquipmentByYear(1940));


    const Callback = useCallback((newEquipment) => {
        setEquipment(newEquipment);
    }, [])

    return (
        <>
            {/* <ListTable /> */}
        </>
    );

}

export default DivisionStats;