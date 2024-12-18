import PropTypes from 'prop-types';

import ReplayIcon from '@mui/icons-material/Replay';
import { Stack, Button, MenuItem, TextField, InputAdornment } from '@mui/material';

import Iconify from 'src/components/iconify';

export default function BulkCertificateToolbar({ onSearch, onChangeType }) {
  const typeOptions = [
    { label: 'All', value: '' },
    { label: 'Exam', value: 'exam' },
    { label: 'Course', value: 'course' },
    { label: 'Other', value: 'other' },
  ];

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <Stack spacing={2} direction="row" p={2}>
      <TextField
        size="small"
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search by title"
        sx={{ width: '50%' }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
      />
      <TextField
        id="outlined-select-verified"
        select
        label="Type"
        size="small"
        name="type"
        onChange={(e) => onChangeType(e.target.value)}
        sx={{ width: '35%' }}
      >
        {typeOptions?.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <Button
        onClick={handleRefresh}
        variant="outlined"
        startIcon={<ReplayIcon sx={{ color: '#B76E00' }} />}
        sx={{ width: '15%' }}
      >
        Refresh
      </Button>
    </Stack>
  );
}

BulkCertificateToolbar.propTypes = {
  onSearch: PropTypes.any,
  onChangeType: PropTypes.any,
};
