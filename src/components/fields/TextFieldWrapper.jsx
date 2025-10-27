import React, { memo, useCallback, useEffect, useState } from "react";
import { Grid, TextField, Typography } from "@mui/material";

function TextFieldWrapper({ id, startValue = '', callBack, setValueTo, label, ...other }) {

    //useState to hold value of the field
    const [fieldValue, setFieldValue] = useState(startValue);

    //Onchange function trigger on user input, also invokes the parent components callback function inform it of the updated value of the field
    const onChangeValue = useCallback((e, v) => {
        setFieldValue(e.target.value);
        callBack(e.target.name, e.target.value);
    }, [fieldValue, setFieldValue, callBack]);


    //useEffect is triggered when the parent component changes the value it wishes to set the field too
    useEffect(()=>{
        if(setValueTo || setValueTo === '' || setValueTo === 0){
            setFieldValue(setValueTo);
        }
        
    }, [setValueTo, setFieldValue]);

    return (
        <>
        <Typography>{label}</Typography>
            <TextField
                id={id}
                name={id}
                onChange={onChangeValue}
                value={fieldValue}
                size="small"
                fullWidth
                {...other}
            />
        </>
    )

}

export default TextFieldWrapper;