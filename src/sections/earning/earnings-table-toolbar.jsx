import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

import Label from 'src/components/label';

// ----------------------------------------------------------------------

export default function EarningsTableToolbar({ earningFilters }) {
  const { earningList, sortDate, setSortDate, handleSetPage } = earningFilters;

  const handleDateFrom = (value) => {
    handleSetPage();
    setSortDate({
      ...sortDate,
      from: value,
    });
  };

  const handleDateTo = (value) => {
    handleSetPage();
    setSortDate({
      ...sortDate,
      to: value,
    });
  };

  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" p={2}>
      <Stack direction="row" spacing={2}>
        <TextField
          name="date"
          label="From Date"
          size="small"
          type="date"
          variant="filled"
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: '1000-01-01', max: '9999-12-31' }}
          onChange={(e) => handleDateFrom(e.target.value)}
        />
        <TextField
          name="date"
          label="To Date"
          size="small"
          type="date"
          variant="filled"
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: '1000-01-01', max: '9999-12-31' }}
          onChange={(e) => handleDateTo(e.target.value)}
        />
      </Stack>
      <Label
        variant="filled"
        sx={{
          textTransform: 'capitalize',
          backgroundColor: '#00A76F',
        }}
      >{`Total Amount Of All Earnings: ₹ ${(earningList?.totalEarningsAmount?.toFixed(2) || 0)}`}</Label>
    </Stack>
  );
}

EarningsTableToolbar.propTypes = {
  earningFilters: PropTypes.any,
};
