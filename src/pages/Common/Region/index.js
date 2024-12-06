import { useState } from 'react';
import { useTheme } from '@emotion/react';

// @mui
import { Tab, Box, Card, Tabs, Stack, alpha, Button, Typography } from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';

import Iconify from 'src/components/iconify';

import CreateStateDialog from 'src/sections/common/Region/State/StateCreate';
import CreateTalukDialog from 'src/sections/common/Region/Taluk/TalukCreate';
import CreateCountryDialog from 'src/sections/common/Region/country/CountryCreate';
import CreateDistrictDialog from 'src/sections/common/Region/District/DistrictCreate';

// Components
import StatePage from './StatePage';
import TalukPage from './TalukPage';
import CountryPage from './CountryPage';
import DistrictPage from './DistrictPage';

export default function Region() {
  const theme = useTheme();

  const [selectedTabType, setSelectedTabType] = useState('country');
  const [openDialogType, setOpenDialogType] = useState(null); 
  // const [openCountryId, setOpenCountryId] = useState(null); // State to track country ID
  const [isUpdate, setIsUpdate] = useState(null); // State to track update object

  // Tabs configuration
  const TABS = [
    { label: 'Country', value: 'country' },
    { label: 'State', value: 'state' },
    { label: 'District', value: 'district' },
    { label: 'Taluk', value: 'taluk' },
  ];

  const handleTabChange = (event, newValue) => {
    setSelectedTabType(newValue);
  };

  const handleOpenDialog = () => {
    setOpenDialogType(selectedTabType);
  };

  const handleCloseDialog = () => {
    setOpenDialogType(null);
    setIsUpdate(null); 
  };

  const handleEditCountry = (countryId, countryData) => {
    // setOpenCountryId(countryId);
    setIsUpdate(countryData);
    setOpenDialogType('country'); // Open the dialog for editing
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
          onClick={handleOpenDialog}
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

        <Box sx={{ p: 3 }}>
          {selectedTabType === 'country' && (
            <CountryPage onEditCountry={handleEditCountry} />
          )}
          {selectedTabType === 'state' && <StatePage />}
          {selectedTabType === 'district' && <DistrictPage />}
          {selectedTabType === 'taluk' && <TalukPage />}
        </Box>
      </Card>

      {/* Render dialogs conditionally */}
      {openDialogType === 'country' && (
        <CreateCountryDialog
          open
          setOpen={handleCloseDialog}
          // setOpenCountryId={setOpenCountryId}
          isUpdate={isUpdate}
        />
      )}
      {openDialogType === 'state' && (
        <CreateStateDialog
          open
          setOpen={handleCloseDialog}
          isUpdate={isUpdate}
        />
      )}
      {openDialogType === 'district' && (
        <CreateDistrictDialog
          open
          setOpen={handleCloseDialog}
          isUpdate={isUpdate}
        />
      )}
      {openDialogType === 'taluk' && (
        <CreateTalukDialog
          open
          setOpen={handleCloseDialog}
          isUpdate={isUpdate}
        />
      )}
    </>
  );
}
