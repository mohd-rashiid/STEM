import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import { Box } from '@mui/material';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
// import IconButton from '@mui/material/IconButton';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';

import { getAllPartner } from 'src/server/api/partner';
import { getAllLabModel } from 'src/server/api/labModel';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function PartnerSchoolTableToolbar({
  onFilters,
  //
  isSearchAvailable,
  dateFilter,
  setSelectedLabModel,
  setSelectedPartner,
  filterData,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();

  const { date, setDate } = dateFilter;

  const { setSearch, setDateValueDownload, setLabModel, dateValueDownload, sortTab, setPartner } =
    filterData;

  const { labModelList, partnersList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
    partnersList: state.partner.partner,
  }));
  // LabModel
  const [searchValue, setSearchValue] = useState('');
  const [searchValuePartner, setSearchValuePartner] = useState('');

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedLabModel(newValue || '');
    setLabModel(newValue?.value || '');
  };
  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleAutocompleteChangePartner = (e, newValue) => {
    setSelectedPartner(newValue || '');
    setPartner(newValue?.value || '');
  };
  const handleTextFieldChangePartner = (event) => {
    setSearchValuePartner(event.target.value);
  };
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
      setSearch(event.target.value);
    },
    [onFilters, setSearch]
  );

  const optionLabModel = [
    { label: 'All', value: '' },
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const optionPartner = [
    { label: 'All', value: '' },
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValue,
      limit: 10,
      school: '',
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchValue]);

  useEffect(() => {
    if (sortTab === 'subpartner') {
      const credentials = {
        page: 1,
        search: searchValuePartner,
        dispatch,
      };
      dispatch(getAllPartner(credentials));
    }
  }, [dispatch, searchValuePartner, sortTab]);

  const handleDateFrom = (value) => {
    setDate({
      ...date,
      from: value,
    });
    setDateValueDownload({
      ...dateValueDownload,
      from: value,
    });
  };

  const handleDateTo = (value) => {
    setDate({
      ...date,
      to: value,
    });
    setDateValueDownload({
      ...dateValueDownload,
      to: value,
    });
  };

  return (
    <>
      <Stack
        direction="row"
        spacing={2}
        px={2}
        py={2}
      >
        {isSearchAvailable && (
          <TextField
            fullWidth
            size="small"
            className="small-select"
            // value={filters.name}
            onChange={handleFilterName}
            placeholder="Search School"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
          />
        )}
        <Autocomplete
          id="country-select-demo"
          options={optionLabModel}
          autoHighlight
          size="small"
          sx={{ width: '40%' }}
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handleAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Lab Model"
              onChange={handleTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
        {sortTab === 'subpartner' && (
          <Autocomplete
            id="country-select-demo"
            options={optionPartner}
            autoHighlight
            size="small"
            sx={{ width: '40%' }}
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChangePartner}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Partner"
                onChange={handleTextFieldChangePartner}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        )}
        <Stack direction="row" justifyContent="end" spacing={2}>
          <TextField
            name="date"
            label="From Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) => handleDateFrom(e.target.value)}
          />
          <TextField
            name="date"
            label="To Date"
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) => handleDateTo(e.target.value)}
          />
        </Stack>
      </Stack>

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow="right-top"
        sx={{ width: 140 }}
      >
        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:printer-minimalistic-bold" />
          Print
        </MenuItem>

        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:import-bold" />
          Import
        </MenuItem>

        <MenuItem
          onClick={() => {
            popover.onClose();
          }}
        >
          <Iconify icon="solar:export-bold" />
          Export
        </MenuItem>
      </CustomPopover>
    </>
  );
}

PartnerSchoolTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  setSelectedLabModel: PropTypes.any,
  setSelectedPartner: PropTypes.any,
  filterData: PropTypes.any,
};
