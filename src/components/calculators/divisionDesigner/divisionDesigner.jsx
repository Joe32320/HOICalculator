import React, { useState } from "react";
import SelectFieldWrapper from "../../fields/SelectFieldWrapper";
import { Button, Dialog, Grid, Typography } from '@mui/material'
import DivisionPicker from "./divisionPicker";
import DivisionEquipmentList from "./divisionEquipmentList";
import DivisionStats from "./divisionStats";
import { SaveDialog } from "../../dialogs/saveDialog";

const headers = [
    { keyValue: 'equipment', displayValue: 'Equipment' },
    { keyValue: 'number', displayValue: 'Number' },
    { keyValue: 'cost', displayValue: 'Cost' },
    { keyValue: 'factories', displayValue: 'Factories' },
]


function DivisionDesigner({ globalState, setGlobalState }) {
    const [equipment, setEquipment] = useState([]);
    const [brigadesCount, setBrigadesCount] = useState({});
    const [brigades, setBrigades] = useState({});
    const [isSaveModalOpen, setSaveModalState] = useState(false);
    const [selectedDivision, setSelectedDivision] = useState({});


    const Callback = (newEquipment, newBrigades) => {
        setEquipment({...newEquipment});
        const updatedBrigades = Object.entries(newBrigades).map(b => b[1])

        const brigadeCounts = {};

        for (let i = 0; i < updatedBrigades.length; i++) {
            const uB = updatedBrigades[i]?.unitName;
            if (uB) {
                if (brigadeCounts[uB]) {
                    brigadeCounts[uB] += 1;
                }
                else {
                    brigadeCounts[uB] = 1;
                }
            }
        }
        
        setBrigades({ ...newBrigades });
        setBrigadesCount(brigadeCounts);
    }//, [setBrigadesCount, setEquipment,setBrigades, equipment, brigadesCount, brigades]);

    function saveDivision(state) {
        const updatedGlobalState = { ...globalState };
        updatedGlobalState.savedDivisionTemplates[state] = { count: { ...brigadesCount }, template: { ...brigades } };
        setGlobalState(updatedGlobalState);
        setSaveModalState(false);
    }

    function selectDivision(n,v){
        setSelectedDivision(v.template)
    }

    return (
        <>
            <Grid container paddingTop={2} paddingBottom={2}>
                <Grid item xs={6} >
                    <SelectFieldWrapper
                    label={'Saved Divisions'}
                    id={'selectDivisionField'}
                    startValue=""
                    options={Object.entries(globalState.savedDivisionTemplates).map(d => ({
                        value: d[1],
                        name: d[0]
                    }))}
                    callBack={selectDivision}
                    />
                </Grid>
                <Grid item xs={6}>
                    <Button onClick={() => setSaveModalState(true)} variant="contained">
                        Save
                    </Button>
                </Grid>
            </Grid>
            <DivisionPicker callback={Callback} selectedDivision={selectedDivision} />
            <Grid container>
                <Grid xs={6} item>
                    <DivisionEquipmentList equipmentSelected={equipment} globalState={globalState} />
                </Grid>
                <Grid xs={6} item>
                    <DivisionStats brigades={brigadesCount} />
                </Grid>
            </Grid>
            <Dialog
                open={isSaveModalOpen}
                fullWidth={true}
                maxWidth={'sm'}>
                <SaveDialog
                    saveHandler={saveDivision}
                    closeHandler={() => setSaveModalState(false)}
                />

            </Dialog>

        </>
    );

}

export default DivisionDesigner