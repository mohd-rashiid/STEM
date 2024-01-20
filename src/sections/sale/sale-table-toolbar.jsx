import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
// import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import { Box, Select, InputLabel, FormControl, Autocomplete } from '@mui/material';

import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { getAllPartnerType } from 'src/server/api/partnerType';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SalesTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,
  dateFilter,
  type,
  setType,
  setSaleTypeLabel,
  setSelectedPartnerType,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();
  const { data: currentPartnerType } = useGetEncryptLocalData('partnerType');

  const { partnerType } = useSelector((state) => ({
    partnerType: state.partnerType.partnerType,
  }));
  const { sate, setSate } = dateFilter;

  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  const statusOptions = [
    { label: 'SCHOOL', value: 'school' },
    { label: 'COURSE', value: 'course' },
    { label: 'PRODUCT', value: 'product' },
    { label: 'OTHER', value: 'other' },
  ];
  const handleTypeChange = (event) => {
    setType(event.target.value);
    setSaleTypeLabel(event?.target.value);
  };

  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerType?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType(newValue || '');
  };

  const handleTextFieldChange = (event) => {
    setPartnerTypeSearchText(event.target.value);
  };
  useEffect(() => {
    if (currentPartnerType === 'country_head') {
      const credentials = {
        page: 1,
        search: partnerTypeSearchText,
        limit: 10,
      };
      dispatch(getAllPartnerType(credentials));
    }
  }, [dispatch, currentPartnerType, partnerTypeSearchText]);
  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        justifyContent="end"
        direction={{
          xs: 'column',
          md: 'row',
        }}
        sx={{
          p: 2.5,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        <Stack flexDirection="row" lg={6}>
          <TextField
            name="date"
            label="From Date"
            sx={{ width: '100%', mr: 2 }}
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setSate({
                ...sate,
                from: e.target.value,
              })
            }
          />
          <TextField
            name="date"
            label="To Date"
            sx={{ width: '100%' }}
            size="small"
            type="date"
            variant="filled"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setSate({
                ...sate,
                to: e.target.value,
              })
            }
          />
        </Stack>
        <Stack lg={3} sx={{ width: '100%' }}>
          <FormControl size="small" className="small-select">
            <InputLabel sx={{ backgroundColor: 'white' }}>Sale Type</InputLabel>
            <Select value={type} onChange={handleTypeChange}>
              {statusOptions.map((option) => (
                <MenuItem key={option.value} title={option?.label} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
        {currentPartnerType === 'country_head' && (
          <Stack lg={3}>
            <Autocomplete
              id="partnerType-select-demo"
              sx={{ width: 300 }}
              options={optionPartnerType}
              autoHighlight
              size="small"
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
                  label="Partner Type"
                  onChange={handleTextFieldChange}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          </Stack>
        )}

        {isSearchAvailable && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: 1 }}
            lg={3}
          >
            <TextField
              fullWidth
              size="small"
              className="small-select"
              value={filters.name}
              onChange={handleFilterName}
              placeholder="Search for a sale"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />

            {/* <IconButton onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton> */}
          </Stack>
        )}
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

SalesTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  type: PropTypes.any,
  setType: PropTypes.any,
  setSaleTypeLabel: PropTypes.any,
  setSelectedPartnerType: PropTypes.any,
};
