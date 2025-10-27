import React, { memo } from 'react';
import { Table, TableHead, TableBody, TableRow, TableCell, fabClasses } from '@mui/material';
import {makeStyles} from '@mui/styles'


const useStyles = makeStyles(() =>({
    root:{},

    tableCell: {
        border: '1px solid #e0e0e0', 
    },
    headerCell: {
        backgroundColor: '#888',
        color: '#fff'
    },
    tableHeader: {
        border: '1px solid'
    }
}))


export function ListTable({
    id = '',
    data,
    headers = [],
    size = 'medium'
}
) {
    const classes = useStyles();

    return (
    <Table id={id} size={size}>
        <TableHead>
            <TableRow className={classes.tableHeader}>
                {
                headers.map((header, i) => (
                    <TableCell
                        align='center'
                        key={'header' + i}
                        padding={header.padding ? 'checkbox' : 'normal'}
                        className={[classes.tableCell, classes.headerCell].join(' ')}>
                            <span className={classes.headerCell}>{header['displayValue']}</span>

                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
        <TableBody>
            {data.map((rowData, rowNum)=>(
                <TableRow id={rowNum} key={rowNum}>
                {
                    headers.map((header, headerIndex)=>(
                        <TableCell
                        align='center'
                        key={rowNum + header.keyValue}
                        className={classes.tableCell}
                        padding={header.padding ? 'checkbox' : 'normal'}>
                            <span>{rowData[header.keyValue]}</span>
                        </TableCell>
                    ))
                }
            </TableRow>
            ))}
            
        </TableBody>
    </Table>);
}

export default memo(ListTable);