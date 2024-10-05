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
  isSub,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();

  const { sate, setSate } = dateFilter;

  const { labModelList, partnersList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
    partnersList: state.partner.partner,
  }));
  // LabModel
  const [searchValue, setSearchValue] = useState('');
  const [searchValuePartner, setSearchValuePartner] = useState('');

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedLabModel(newValue || '');
  };
  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleAutocompleteChangePartner = (e, newValue) => {
    setSelectedPartner(newValue || '');
  };
  const handleTextFieldChangePartner = (event) => {
    setSearchValuePartner(event.target.value);
  };
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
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
    if (isSub) {
      const credentials = {
        page: 1,
        search: searchValuePartner,
        dispatch,
      };
      dispatch(getAllPartner(credentials));
    }
  }, [dispatch, searchValuePartner, isSub]);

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
        {isSearchAvailable && (
          <Stack
            direction="row"
            alignItems="center"
            spacing={2}
            flexGrow={1}
            sx={{ width: '100%' }}
            lg={3}
          >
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

            {/* <IconButton onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton> */}
          </Stack>
        )}
        <Stack lg={3}>
          <Autocomplete
            id="country-select-demo"
            sx={{ width: 300 }}
            options={optionLabModel}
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
                label="Lab Model"
                onChange={handleTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack>
        {isSub && (
          <Stack lg={3}>
            <Autocomplete
              id="country-select-demo"
              sx={{ width: 300 }}
              options={optionPartner}
              autoHighlight
              size="small"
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
          </Stack>
        )}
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
  isSub: PropTypes.any,
};
