import * as React from 'react';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { Typography } from '@mui/material';
import { textTransform } from '@mui/system';
import { useEffect } from 'react';

export default function SelectFieldWrapper({ id, startValue = '', callBack = () => { }, setValueTo, label, options=[], noDefault, ...other }) {
    const [fieldValue, setFieldValue] = React.useState(startValue);

    const handleChange = React.useCallback((event) => {
        //console.log('handleChange', event.target.name, event.target.value)
        setFieldValue(event.target.value);
        callBack(event.target.name, event.target.value);
    }, [callBack, setFieldValue]);

    function RemoveUnderScores(s) {
        for (let i = 0; i < 10; i++) {
            s = s.replace('_', ' ');
        }
        return s;
    }

    useEffect(()=>{
        if(setValueTo || setValueTo === '' || setValueTo === 0){
            setFieldValue(setValueTo);
            handleChange({target:{name: id, value: setValueTo}})           
        }
        
    }, [setValueTo, setFieldValue]);

    return (
        <>
            <Typography>{label}</Typography>
            <Select
                labelId={id}
                id={id}
                name={id}
                value={fieldValue}
                onChange={handleChange}
                fullWidth={true}
                size={"small"}
                style={{ textTransform: 'capitalize' }}
                {...other}
            >
                {!noDefault && <MenuItem value={''} hidden>Clear....</MenuItem>}
                {options.map((o, i) => (
                    <MenuItem value={o.value ? o.value : o.id} key={i} style={{ textTransform: 'capitalize' }}> {RemoveUnderScores(o.name)}</MenuItem>
                ))}

            </Select>
        </>
    );
}