import PropTypes from 'prop-types';
import { useCallback } from 'react';

import Stack from '@mui/material/Stack';
// import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import Iconify from 'src/components/iconify';

export default function LearingCenterTableToolbar({ onFilters, isSearchAvailable }) {
  const handleFilterName = useCallback(
    (event) => {
      onFilters('name', event.target.value);
    },
    [onFilters]
  );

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
          placeholder="Search a Learning Centre"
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
        {/* {role === 'super_admin' && (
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
        )} */}
      </Stack>
    </Stack>
  );
}

LearingCenterTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,

  onFilters: PropTypes.func,
};
