import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import { Box } from '@mui/material';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';

import { getAllLabModel } from 'src/server/api/labModel';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import { getAllPartnerType } from 'src/server/api/partnerType';

// ----------------------------------------------------------------------

export default function EarningsTableToolbar({
  filters,
  onFilters,
  setSelectedLabModelId,
  selectedLabModelId,
  //
  isSearchAvailable,
  dateFilter,
  saleStatus,
  setSaleStatus,
  selectedLabModel,
  setSelectedLabModel,
  setSelectedPartnerType,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();

  const { sate, setSate } = dateFilter;
  const { labModelList,partnerType } = useSelector((state) => ({
    loading: state.partner.loading,
    partnerType: state.partnerType.partnerType,
    labModelList: state.labModel.labModel,
  }));
  // LabModel
  const [searchValue, setSearchValue] = useState('');

  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
  const handleAutocompleteChange = (_, newValue) => {
    setSelectedLabModel(newValue?.value || '');
  };
  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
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

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValue,
      limit: 10,
      school: '',
      dispatch,
    };
    console.log('Credentials:', credentials);
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchValue]);
  useEffect(() => {
    const credentials = {
      page: 1,
      search: partnerTypeSearchText,
      limit: 10,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);
  
  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerType?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType(newValue || '');
  };

  const handlePartnerTextFieldChange = (event) => {
    setPartnerTypeSearchText(event.target.value);
  };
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
        <Stack lg={3}>
          <Autocomplete
            id="country-select-demo"
            sx={{ width: 300 }}
            options={optionLabModel}
            autoHighlight
            getOptionLabel={(option) => option.label}
            // onChange={(_, newValue) => setSelectedLabModel(newValue?.value || '')}
            onChange={handleAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {/* <img
            loading="lazy"
            width="20"
            srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
            src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
            alt=""
          /> */}
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Choose a Lab Model"
                onChange={handleTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password', // disable autocomplete and autofill
                }}
              />
            )}
          />
        </Stack>
        <Stack lg={3}>
            <Autocomplete
              id="partnerType-select-demo"
              sx={{ width: 300 }}
              options={optionPartnerType}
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
                  label="Partner Type"
                  onChange={handlePartnerTextFieldChange}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          </Stack>
        {/* <Select
            value={saleStatus}
            onChange={handleSaleStatusChange}
           
          >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
             
                {option.label}
              </MenuItem>
            ))}
          </Select> */}
        {/* </FormControl> */}
        {/* <DatePicker
          label="Start date"
          value={filters.startDate}
          onChange={handleFilterStartDate}
          slotProps={{ textField: { fullWidth: true } }}
          sx={{
            maxWidth: { md: 180 },
          }}
        />

        <DatePicker
          label="End date"
          value={filters.endDate}
          onChange={handleFilterEndDate}
          slotProps={{
            textField: {
              fullWidth: true,
              error: dateError,
              helperText: dateError && 'End date must be later than start date',
            },
          }}
          sx={{
            maxWidth: { md: 180 },
            [`& .${formHelperTextClasses.root}`]: {
              position: { md: 'absolute' },
              bottom: { md: -40 },
            },
          }}
        /> */}
        {/* <Stack flexDirection="row" lg={6}>
          <TextField
            name="date"
            label="From Date"
            sx={{ width: '100%', mr: 2 }}
            size="small"
            type="date"
            variant="standard"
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
            variant="standard"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              setSate({
                ...sate,
                to: e.target.value,
              })
            }
          />
        </Stack> */}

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
              value={filters.name}
              onChange={handleFilterName}
              placeholder="Search customer or invoice number..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }}
            />

            <IconButton onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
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

EarningsTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  saleStatus: PropTypes.any,
  setSaleStatus: PropTypes.any,
  setSelectedLabModelId: PropTypes.any,
  selectedLabModelId: PropTypes.any,
  setSelectedLabModel: PropTypes.any,
  selectedLabModel: PropTypes.any,
  setSelectedPartnerType:PropTypes.any,
};
