import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
// import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { Box, Switch, Typography, Autocomplete, FormControlLabel } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllLabModel } from 'src/server/api/labModel';

import Iconify from 'src/components/iconify';

export default function CourseTableToolbar({
  filters,
  onFilters,
  isSearchAvailable,
  setSelectedLabModel,
  setSelectedClass,
  dateFilter,
  setPage,
  setSort,
 
}) {
  const dispatch = useDispatch();
  const { labModelList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
  }));
  const { role } = useGetRoles();
  const [searchValueLabModel, setSearchValueLabModel] = useState('');
  const [viewAllDrafts, setViewAllDrafts] = useState();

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

  const handleSwitchChange = (e) => {
    const newValue = e.target.checked;
    setViewAllDrafts(newValue);
    setSort(newValue ? 'inActive' : '');
    setPage(0);
  };

  return (
    <Stack
      spacing={2}
      direction={{ xs: 'column', md: 'row' }}
      alignItems="center"
      justifyContent="space-between"
      sx={{ p: 2.5 }}
    >
      {isSearchAvailable && (
        <TextField
          fullWidth
          onChange={handleFilterName}
          placeholder="Search a Course"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
          sx={{ maxWidth: 250, height: 40 }}
        />
      )}
      <Stack direction="row" alignItems="center" spacing={2}>
        {role === 'super_admin' ||
          (role === 'member' && (
            <Autocomplete
              id="lab-model-select"
              sx={{ width: 200, height: 40 }}
              options={optionLabModel}
              autoHighlight
              size="small"
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChange}
              renderOption={(props, option) => (
                <Box component="li" {...props}>
                  {option.label}
                </Box>
              )}
              renderInput={(params) => (
                <TextField {...params} label="Lab Model" onChange={handleTextFieldChange} />
              )}
            />
          ))}
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '12px' }}>
            View All Drafts
          </Typography>
          <FormControlLabel
            control={<Switch checked={viewAllDrafts} onChange={handleSwitchChange} />}
            label=""
            sx={{ color: 'text.primary', m: 0 }}
          />
        </Stack>
      </Stack>
    </Stack>
  );
}

CourseTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  filters: PropTypes.object,
  dateFilter: PropTypes.object,
  onFilters: PropTypes.func,
  setSelectedLabModel: PropTypes.any,
  setSelectedClass: PropTypes.any,
  setPage: PropTypes.any,
  setSort: PropTypes.func.isRequired,
  
};
