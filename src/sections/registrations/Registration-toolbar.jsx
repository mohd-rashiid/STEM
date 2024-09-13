import PropTypes from 'prop-types';

import { Stack, TextField, Autocomplete } from '@mui/material';

export default function RegistrationTableToolbar({
  searchValue,
  onSearch,
  dateValue,
  setDate,
  otherProducts,
  setOtherProducts,
  otherProductvalue,
}) {
  return (
    <Stack
      direction="row"
      sx={{
        p: 2.5,
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        flexWrap: 'nowrap',
      }}
    >
      {/* Left section: Search & Autocomplete */}
      <Stack direction="row" spacing={2} sx={{ flexBasis: '60%', flexGrow: 1 }}>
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

        <Autocomplete
          id="otherProduct-select-demo"
          sx={{
            width: { xs: '45%', sm: '45%', md: '250px' },
            height: '40px',
          }}
          options={otherProducts}
          autoHighlight
          size="small"
          value={otherProductvalue || null}
          onChange={(event, newValue) => {
            if (newValue) {
              setOtherProducts(newValue);
            } else {
              setOtherProducts('');
            }
          }}
          getOptionLabel={(option) => option.title || ''}
          renderInput={(params) => <TextField {...params} label="Other Product" size="small" />}
        />
      </Stack>

      {/* Right section: Date Filters */}
      <Stack
        direction="row"
        spacing={2}
        sx={{ flexBasis: '40%', flexGrow: 1, justifyContent: 'flex-end' }}
      >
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
  onSearch: PropTypes.func,
  filters: PropTypes.string,
  onCategory: PropTypes.func,
  dateValue: PropTypes.object,
  setDate: PropTypes.func,
  setOtherProducts: PropTypes.func,
  otherProductvalue: PropTypes.string,
  otherProducts: PropTypes.arrayOf(PropTypes.object),
};
