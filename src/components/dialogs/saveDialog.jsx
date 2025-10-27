import { Button, DialogActions, DialogContent, DialogTitle, Grid } from "@mui/material";
import { useState } from "react";
import TextFieldWrapper from "../fields/TextFieldWrapper";

export function SaveDialog({saveHandler, closeHandler}) {
    const [state, setState] = useState('');
    
    return (
        <>
        <DialogTitle textAlign={"center"}>Save Division</DialogTitle>
            <DialogContent>
                <TextFieldWrapper 
                callBack={(n,v) => setState(v)}
                label="Division Name"
                id="SaveDivisonField"
                />
            </DialogContent>
            <DialogActions>
                <Grid container>
                    <Grid item xs={6} textAlign={"center"}>
                        <Button onClick={() => closeHandler(state)}>Close</Button>
                    </Grid>
                    <Grid item xs={6} textAlign={"center"}>
                        <Button onClick={() => saveHandler(state)}>Save</Button>
                    </Grid>
                </Grid>
            </DialogActions>
        </>
    )
}