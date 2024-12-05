// import moment from 'moment';
import { useState } from 'react';
import { useTheme } from '@emotion/react';
// import { useDispatch, useSelector } from 'react-redux';

// @mui
import {
  Tab,
  Box,
  Card,
  Tabs,
  Stack,
  alpha,
  Button,
  Typography,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import Iconify from 'src/components/iconify';

// Components
import StatePage from './StatePage';
import TalukPage from './TalukPage';
import CountryPage from './CountryPage';
import DistrictPage from './DistrictPage';

export default function Region() {
//   const dispatch = useDispatch();
  const theme = useTheme();

  const [selectedTabType, setSelectedTabType] = useState('country');

  // Tabs configuration
  const TABS = [
    {
      label: 'Country',
      value: 'country',
    },
    {
      label: 'State',
      value: 'state',
    },
    {
      label: 'District',
      value: 'district',
    },
    {
      label: 'Taluk',
      value: 'taluk',
    },
  ];

  // Handle tab changes
  const handleTabChange = (event, newValue) => {
    setSelectedTabType(newValue); // Set the selected tab's value (e.g., "country", "state")
  };

  const getHeadingText = () => {
    switch (selectedTabType) {
      case 'country':
        return 'Country';
      case 'state':
        return 'State';
      case 'district':
        return 'District';
      case 'taluk':
        return 'Taluk';
      default:
        return 'Region';
    }
  };

  const getButtonText = () => {
    switch (selectedTabType) {
      case 'country':
        return 'New Country';
      case 'state':
        return 'New State';
      case 'district':
        return 'New District';
      case 'taluk':
        return 'New Taluk';
      default:
        return 'New Region';
    }
  };

  return (
    <>
      <MetaHelmet title="Region" />
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom sx={{ marginBottom: '0px' }}>
          {getHeadingText()}
        </Typography>
        <Button
          // onClick={() => setOpenCreateDialog(true)} 
          variant="contained"
          startIcon={<Iconify icon="eva:plus-fill" />}
          type="button"
        >
          {getButtonText()}
        </Button>
      </Stack>

      <Card>
        <Tabs
          value={selectedTabType}
          onChange={handleTabChange}
          sx={{
            pt: 2,
            px: 2.5,
            boxShadow: `inset 0 -2px 0 0 ${alpha(theme.palette.grey[500], 0.08)}`,
          }}
        >
          {TABS.map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>

        {/* Conditionally render the component based on selected tab */}
        <Box sx={{ p: 3 }}>
          {selectedTabType === 'country' && <CountryPage />}
          {selectedTabType === 'state' && <StatePage />}
          {selectedTabType === 'district' && <DistrictPage />}
          {selectedTabType === 'taluk' && <TalukPage />}
        </Box>
      </Card>
    </>
  );
}
