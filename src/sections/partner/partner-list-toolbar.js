import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
// import IconButton from '@mui/material/IconButton';

import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import { Box, Autocomplete, InputAdornment } from '@mui/material';

import { useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { getAllPartnerType } from 'src/server/api/partnerType';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
// ----------------------------------------------------------------------

export default function PartnerTableToolbar({
  filters,
  isSearchAvailable,
  setSelectedPartnerType,
  onFilters,
  setPage,
  filterData,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();
  const { data: userType } = useGetEncryptLocalData('partnerType');

  const { partnerType } = useSelector((state) => ({
    partnerType: state.partnerType.partnerType,
  }));

  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  // partner type
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
  const handleAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType(newValue || '');
    filterData?.setSelectedPartnerType(newValue || '');
    setPage(0);
  };
  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerType?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];
  const handleTextFieldChange = (event) => {
    setPartnerTypeSearchText(event.target.value);
  };
  useEffect(() => {
    if (userType === 'country_head') {
      const credentials = {
        page: '',
        search: partnerTypeSearchText,
        dispatch,
        limit: '',
        sort: '',
      };
      dispatch(getAllPartnerType(credentials));
    }
  }, [dispatch, partnerTypeSearchText, userType]);

  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        justifyContent="space-between"
        direction={{
          xs: 'column',
          md: 'row',
        }}
        sx={{
          p: 2.5,
          pr: { xs: 2.5, md: 1 },
        }}
      >
        {isSearchAvailable && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: 1 }}
            lg={6}
          >
            <TextField
              fullWidth
              value={filters.name}
              onChange={handleFilterName}
              placeholder="Search for a partner"
              size="small"
              className="small-select"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
        )}

        {userType === 'country_head' && (
          <Stack flexDirection="row">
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
                    {option?.label}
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

PartnerTableToolbar.propTypes = {
  filters: PropTypes.object,
  isSearchAvailable: PropTypes.bool,
  setSelectedPartnerType: PropTypes.func,
  onFilters: PropTypes.func,
  setPage: PropTypes.any,
  filterData: PropTypes.any,
};
