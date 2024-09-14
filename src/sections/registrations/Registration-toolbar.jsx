import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack, TextField, Autocomplete } from '@mui/material';

import { getAllPartner } from 'src/server/api/partner';

export default function RegistrationTableToolbar({
  searchValue,
  onSearch,
  dateValue,
  setDate,
  otherProducts,
  setOtherProducts,
  otherProductvalue,
  setSelectedPartner,
}) {
  const { partnersList } = useSelector((state) => ({
    loading: state.partner.loading,
    partnersList: state.partner.partner,
  }));

  const [partnerSearchText, setPartnerSearchText] = useState('');

  const dispatch = useDispatch();

  useEffect(() => {
    const credentials = {
      page: 1,
      search: partnerSearchText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllPartner(credentials));
  }, [dispatch, partnerSearchText]);

  const optionPartner = [
    { label: 'All', value: '' },
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedPartner(newValue || '');
  };

  const handlePartnerTextFieldChange = (event) => {
    setPartnerSearchText(event.target.value);
  };

  return (
    <Stack
      direction={{ xs: 'column', lg: 'row' }} // Stack items in a column on smaller screens, row on larger
      spacing={2}
      sx={{
        p: 2.5,
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        flexWrap: 'nowrap',
      }}
    >
      {/* Left section: Search & Autocomplete */}
      <Stack
        direction="row"
        spacing={2}
        sx={{ flexGrow: 1, alignItems: 'center' }}
      >
        <TextField
          sx={{
            width: { xs: '100%', sm: '45%', lg: '200px' }, // Full width on small screens, smaller on larger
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
            width: { xs: '100%', sm: '45%', lg: '200px' }, // Adapt width for screen sizes
            height: '40px',
          }}
          options={otherProducts}
          autoHighlight
          size="small"
          value={otherProductvalue || null}
          onChange={(event, newValue) => {
            setOtherProducts(newValue || '');
          }}
          getOptionLabel={(option) => option.title || ''}
          renderInput={(params) => (
            <TextField {...params} label="Other Product" size="small" />
          )}
        />
      </Stack>

      {/* Partner Autocomplete */}
      <Autocomplete
        id="partnerType-select-demo"
        sx={{ width: { xs: '100%', lg: '250px' } }} // Full width on small screens, narrower on larger
        options={optionPartner}
        autoHighlight
        size="small"
        className="small-select"
        getOptionLabel={(option) => option.label}
        onChange={handlePartnerAutocompleteChange}
        renderOption={(props, option) => (
          <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
            {option.label}
          </Box>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Partner"
            onChange={handlePartnerTextFieldChange}
            inputProps={{
              ...params.inputProps,
              autoComplete: 'new-password',
            }}
          />
        )}
      />

      {/* Right section: Date Filters */}
      <Stack
        direction="row"
        spacing={2}
        sx={{
          flexGrow: 1,
          justifyContent: 'flex-end',
          alignItems: 'center',
          width: { xs: '100%', lg: 'auto' }, // Full width on small screens
        }}
      >
        {/* From Date */}
        <TextField
          name="from-date"
          label="From Date"
          size="small"
          type="date"
          variant="filled"
          InputLabelProps={{ shrink: true }}
          sx={{ width: { xs: '100%', lg: '150px' } }}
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
          sx={{ width: { xs: '100%', lg: '150px' } }}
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
  dateValue: PropTypes.object,
  setDate: PropTypes.func,
  setOtherProducts: PropTypes.func,
  otherProductvalue: PropTypes.string,
  otherProducts: PropTypes.arrayOf(PropTypes.object),
  setSelectedPartner: PropTypes.func,
};
