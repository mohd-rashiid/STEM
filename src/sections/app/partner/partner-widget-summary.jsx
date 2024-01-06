import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import { Chip } from '@mui/material';
import Card from '@mui/material/Card';

import { fShortenNumber } from 'src/utils/format-number';

// ----------------------------------------------------------------------

export default function PartnerWidgetSummary({
  title,
  total,
  icon,
  subTitle,
  today,
  sx,
  ...other
}) {
  return (
    <Card
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 2,
        pl: 3,
        ...sx,
      }}
      {...other}
    >
      <Box>
        <Box sx={{ mb: 1, typography: 'h4' }}>{today ? fShortenNumber(today) : 0}</Box>
        <Box sx={{ color: 'text.secondary', typography: 'subtitle2' }}>{title}</Box>
        <Box
          sx={{
            color: 'text.secondary',
            typography: 'subtitle2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'start',
            mt: 1,
          }}
        >
          {subTitle}{' '}
          <Chip
            sx={{ ml: 1 }}
            variant="filled"
            size="small"
            color="success"
            label={total ? fShortenNumber(total) : 0}
          />
        </Box>
      </Box>

      <Box
        sx={{
          width: 120,
          height: 120,
          lineHeight: 0,
          borderRadius: '50%',
          bgcolor: 'background.neutral',
        }}
      >
        {icon}
      </Box>
    </Card>
  );
}

PartnerWidgetSummary.propTypes = {
  icon: PropTypes.oneOfType([PropTypes.element, PropTypes.string]),
  sx: PropTypes.object,
  title: PropTypes.string,
  total: PropTypes.number,
  subTitle: PropTypes.string,
  today: PropTypes.number,
};
