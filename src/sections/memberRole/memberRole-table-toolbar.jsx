import PropTypes from 'prop-types';
import { useCallback } from 'react';

import Stack from '@mui/material/Stack';
// import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import Iconify from 'src/components/iconify';

export default function MemberRoleTableToolbar({ onFilters, isSearchAvailable }) {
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
          placeholder="Search a Member Role"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
          sx={{ maxWidth: 500, height: 40 }}
        />
      )}
    </Stack>
  );
}

MemberRoleTableToolbar.propTypes = {
  isSearchAvailable: PropTypes.bool,
  onFilters: PropTypes.func,
};
