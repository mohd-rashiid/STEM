import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Grid, Stack, TextField, Autocomplete } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllPartner } from 'src/server/api/partner';
import { getAllOtherProducts } from 'src/server/api/otherProduct';

export default function PartnerRegistrationTableToolbar({
  searchValue,
  onSearch,
  dateValue,
  setDate,
  setSelectedPartner,
  setSelectedOtherProduct,
  type,
  filterData,
}) {
  const { partnersList, allOtherProducts } = useSelector((state) => ({
    loading: state.partner.loading,
    partnersList: state.partner.partner,
    allOtherProducts: state.otherProducts.allOtherProducts,
  }));

  const {
    setSearch,
    setOtherProduct,
    setPartner,
    setDateValueDownload,
    dateValueDownload,
    sortTab,
  } = filterData;

  const { role } = useGetRoles();

  const [partnerSearchText, setPartnerSearchText] = useState('');
  const [otherProductSearchText, setOtherProductSearchText] = useState('');

  const dispatch = useDispatch();

  useEffect(() => {
    if ((type === 'country_head' || type === 'sub_head') && sortTab === 'subpartner') {
      const credentials = {
        page: 1,
        search: partnerSearchText,
        dispatch,
        limit: 10,
      };
      dispatch(getAllPartner(credentials));
    }
  }, [dispatch, partnerSearchText, role, type, sortTab]);

  const optionPartner = [
    { label: 'All', value: '' },
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedPartner(newValue || '');
    setPartner(newValue?.value || '');
  };

  const handlePartnerTextFieldChange = (event) => {
    setPartnerSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: otherProductSearchText,
      limit: 10,
      dispatch,
    };
    dispatch(getAllOtherProducts(credentials));
  }, [dispatch, otherProductSearchText]);

  const optionOtherProducts = [
    { label: 'All', value: '' },
    ...(allOtherProducts.otherProducts || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleOtherProductsAutocompleteChange = (e, newValue) => {
    setSelectedOtherProduct(newValue || '');
    setOtherProduct(newValue?.value || '');
  };

  const handleOtherProductsTextFieldChange = (event) => {
    setOtherProductSearchText(event.target.value);
  };

  const handleSearch = (value) => {
    onSearch(value);
    setSearch(value);
  };

  const handleDateFrom = (key, value) => {
    setDate(key, value);
    setDateValueDownload({
      ...dateValueDownload,
      from: value,
    });
  };

  const handleDateTo = (key, value) => {
    setDate(key, value);
    setDateValueDownload({
      ...dateValueDownload,
      to: value,
    });
  };

  return (
    <Grid container item spacing={2} p={2.5}>
      <Grid item md={3} sm={6}>
        <TextField
          sx={{
            width: '100%',
          }}
          size="small"
          className="small-select"
          label="Search"
          value={searchValue}
          // onChange={(e) => onSearch(e.target.value)}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </Grid>
      <Grid item md={3} sm={6}>
        <Autocomplete
          id="partnerType-select-demo"
          options={optionOtherProducts}
          autoHighlight
          size="small"
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handleOtherProductsAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Other Product"
              onChange={handleOtherProductsTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
      </Grid>
      {(type === 'country_head' || type === 'sub_head') && sortTab === 'subpartner' && (
        <Grid item md={3} sm={6}>
          <Autocomplete
            id="partnerType-select-demo"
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
        </Grid>
      )}
      <Grid item md={3} sm={6}>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            flexGrow: 1,
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          <TextField
            name="from-date"
            label="From Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            value={dateValue.from}
            onChange={(e) => handleDateFrom('from', e.target.value)}
          />

          <TextField
            name="to-date"
            label="To Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            value={dateValue.to}
            onChange={(e) => handleDateTo('to', e.target.value)}
          />
        </Stack>
      </Grid>
    </Grid>
  );
}

PartnerRegistrationTableToolbar.propTypes = {
  searchValue: PropTypes.string,
  onSearch: PropTypes.func,
  dateValue: PropTypes.object,
  setDate: PropTypes.func,
  setOtherProducts: PropTypes.func,
  otherProductvalue: PropTypes.string,
  otherProducts: PropTypes.arrayOf(PropTypes.object),
  setSelectedPartner: PropTypes.func,
  setSelectedOtherProduct: PropTypes.any,
  type: PropTypes.any,
  filterData: PropTypes.any,
};
