import PropTypes from 'prop-types';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';
import { Checkbox, FormControl, InputLabel, OutlinedInput, Select } from '@mui/material';

// ----------------------------------------------------------------------

export default function EarningsTableToolbar({
  filters,
  onFilters,
  //
  isSearchAvailable,
  dateFilter,
  type,
  setType,
}) {
  const popover = usePopover();
  const dispatch = useDispatch();

  const { sate, setSate } = dateFilter;

  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

  console.log(type);
  // const handleFilterService = useCallback(
  //   (event) => {
  //     onFilters(
  //       'service',
  //       typeof event.target.value === 'string' ? event.target.value.split(',') : event.target.value
  //     );
  //   },
  //   [onFilters]
  // );

  // const handleFilterStartDate = useCallback(
  //   (newValue) => {
  //     onFilters('startDate', newValue);
  //   },
  //   [onFilters]
  // );

  // const handleFilterEndDate = useCallback(
  //   (newValue) => {
  //     onFilters('endDate', newValue);
  //   },
  //   [onFilters]
  // );
  const statusOptions = [
    { label: 'SCHOOL', value: 'school' },
    { label: 'COURSE', value: 'course' },
    { label: 'PRODUCT', value: 'product' },
    { label: 'OTHER', value: 'other' },
  ];
  const handleTypeChange = (event) => {
    setType(event.target.value);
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
        {/* <FormControl
          sx={{
            flexShrink: 0,
            width: { xs: 1, md: 180 },
          }}
        >
          <InputLabel>Status</InputLabel>

          <Select
            multiple
            value={[1, 2, 3]}
            // onChange={handleFilterService}
            input={<OutlinedInput label="Service" />}
            renderValue={(selected) => selected.map((value) => value).join(', ')}
            sx={{ textTransform: 'capitalize' }}
          >
            {[1, 2, 3].map((option) => (
              <MenuItem key={option} value={option}>
                <Checkbox disableRipple size="small" checked={filters.includes(option)} />
                {option}
              </MenuItem>
            ))}
          </Select>
          </FormControl> */}
        <Stack lg={3} sx={{width:'100%'}}>
          <FormControl
          // sx={{
          //   flexShrink: 0,
          //   width: { xs: 1, md: '100%'},
          // }}
          >
            <InputLabel sx={{ backgroundColor: 'white' }}>Sale Type</InputLabel>
            <Select value={type} onChange={handleTypeChange}>
              {statusOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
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
        <Stack flexDirection="row" lg={6}>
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
        </Stack>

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
  type: PropTypes.any,
  setType: PropTypes.any,
};
