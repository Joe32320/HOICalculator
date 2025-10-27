import React, { memo, useState } from 'react';
import { Box, Tabs, Tab } from '@mui/material';

function TabPanel({ tab, tabValue, index }) {

    return (
        <div hidden={tabValue != index}>
            {tab.component}
        </div>
    );
}

function CustomTabs({ tabsData }) {

    const [tabValue, setTabValue] = useState(0);

    return (
        <>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', paddingBottom: '20px', justifyContent: 'center' }}>
                <Tabs value={tabValue} onChange={(e, n) => setTabValue(n)} sx={{ '& .MuiTabs-flexContainer': { justifyContent: 'center' } }}>
                    {tabsData.map((tab,i) => <Tab label={tab.label} key={'tab' + i} />)}
                </Tabs>
            </Box>
            {tabsData.map((tab, i) => <TabPanel tab={tab} index={i} tabValue={tabValue} key={'tabPanel' + i} />)}
        </>
    );
}

export default CustomTabs;