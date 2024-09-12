import PropTypes from 'prop-types';

import { Stack, TextField, Autocomplete } from '@mui/material';

export default function RegistrationTableToolbar({
  searchValue,
  onSearch,
  filters,
  dateValue,
  setDate,
  onCategory,
}) {

  const optionPartnerType = [
    { label: 'Other', value: 'other' },
    { label: 'Partner', value: 'partner' },
  ];

 

  return (
    <Stack
        direction="row"
        sx={{
          p: 2.5,
          justifyContent: 'space-between',  // Align elements left and right
          alignItems: 'center',             // Vertically center align
          width: '100%',
          flexWrap: 'nowrap',
        }}
      >
        {/* Left section: Search & Autocomplete */}
        <Stack direction="row" spacing={2} sx={{ flexBasis: '60%', flexGrow: 1 }}>
          {/* Search TextField */}
          <TextField
            sx={{
              width: { xs: '45%', sm: '45%', md: '300px' },
              height: '40px',
            }}
            size="small"
            label="Search"
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
          />

          {/* Partner Type Autocomplete */}
          <Autocomplete
            id="partnerType-select-demo"
            sx={{
              width: { xs: '45%', sm: '45%', md: '250px' },
              height: '40px',
            }}
            options={optionPartnerType}
            autoHighlight
            size="small"
            value={optionPartnerType.find((opt) => opt.value === filters) || null}
            onChange={(event, newValue) => {
              onCategory(newValue ? newValue.value : '');
            }}
            getOptionLabel={(option) => option.label}
            renderInput={(params) => <TextField {...params} label="Category" size="small" />}
          />
        </Stack>

        {/* Right section: Date Filters */}
        <Stack direction="row" spacing={2} sx={{ flexBasis: '40%', flexGrow: 1, justifyContent: 'flex-end' }}>
          {/* From Date */}
          <TextField
            name="from-date"
            label="From Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            value={dateValue.from}
            onChange={(e) => setDate('from', e.target.value)}
          />

          {/* To Date */}
          <TextField
            name="to-date"
            label="To Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            value={dateValue.to}
            onChange={(e) => setDate('to', e.target.value)}
          />
        </Stack>
      </Stack>
  );
}

RegistrationTableToolbar.propTypes = {
  searchValue: PropTypes.string,
  onFilters: PropTypes.func,
  onSearch: PropTypes.func,
  filters: PropTypes.string,
  onCategory: PropTypes.func,
  dateValue: PropTypes.object,
  setDate :PropTypes.func
};
