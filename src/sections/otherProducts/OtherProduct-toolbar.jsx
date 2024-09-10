import PropTypes from 'prop-types';

import {  Stack, TextField, Autocomplete } from '@mui/material';
// import Iconify from 'src/components/iconify';

export default function OtherProductsTableToolbar({ searchValue,onSearch, onFilters,filters,onCategory }) {
  const optionPartnerType = [
    { label: 'Other', value: 'other' },
    { label: 'Partner', value: 'partner' },
  ];

  return (
    <Stack spacing={2} direction={{ xs: 'column', md: 'row' }} sx={{ p: 2.5, pr: { xs: 2.5, md: 1 } }}>
      {/* Search TextField */}
      <TextField
        sx={{ width: 300, height: '40px' }}
        size="small"
        label="Search"
        value={searchValue}
        onChange={(e) => onSearch( e.target.value )}
      />

      {/* Partner Type Autocomplete */}
      <Autocomplete
        id="partnerType-select-demo"
        sx={{ width: 300, height: '40px' }}
        options={optionPartnerType}
        autoHighlight
        size="small"
        value={optionPartnerType.find((opt) => opt.value === filters) || null}
        onChange={(event, newValue) => {
          onCategory( newValue ? newValue.value : '' );
        }}
        getOptionLabel={(option) => option.label}
        renderInput={(params) => <TextField {...params} label="Category" size="small" />}
      />
    </Stack>
  );
}

OtherProductsTableToolbar.propTypes = {
  searchValue: PropTypes.object,
  onFilters: PropTypes.func,
  onSearch:PropTypes.func,
  filters:PropTypes.object,
  onCategory:PropTypes.func
};
