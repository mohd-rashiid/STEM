// eslint-disable-next-line import/no-duplicates
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Box, Autocomplete } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllLabModel } from 'src/server/api/labModel';

import Iconify from 'src/components/iconify';
import CustomPopover, { usePopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export default function SupportMaterialTableToolbar({
  // filters,
  onFilters,
  //
  isSearchAvailable,
  setSelectedLabModel,
  // dateFilter,
}) {
  const popover = usePopover();
  // const dispatch = useDispatch();
  const [searchValueLabModel, setSearchValueLabModel] = useState('');



  const dispatch = useDispatch();

  // const { sate, setSate } = dateFilter;
  const { labModelList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,

  }));
  const { role } = useGetRoles();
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

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedLabModel(newValue || '');
  };

  const handleTextFieldChange = (event) => {
    setSearchValueLabModel(event.target.value);
  };


  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueLabModel,
      dispatch,
      limit: 10,
      school: '',
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchValueLabModel]);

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
            lg={6}
          >
            <TextField
              fullWidth
              className="small-select"
              onChange={handleFilterName}
              placeholder="Search Support Material"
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

        {role === 'super_admin' && (
          <Stack lg={3}>
            <Autocomplete
              id="support-material-select-demo"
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

SupportMaterialTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  onFilters: PropTypes.func,
  setSelectedLabModel: PropTypes.any,
};
