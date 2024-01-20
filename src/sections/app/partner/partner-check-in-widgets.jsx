import PropTypes from 'prop-types';
import { Link as RouterLink } from 'react-router-dom';

import { Grid } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { fNumber } from 'src/utils/format-number';

// ----------------------------------------------------------------------

export default function PartnerCheckInWidgets({ chart, ...other }) {
  // const theme = useTheme();

  // const smUp = useResponsive('up', 'sm');

  const {
    // colors = [
    //   [theme.palette.primary.light, theme.palette.primary.main],
    //   [theme.palette.warning.light, theme.palette.warning.main],
    // ],
    series,
    // options,
  } = chart;

  return (
    <Stack direction={{ xs: 'column', md: 'row' }} sx={{ display: 'flex', gap: '1rem' }}>
      {series.map((item, index) => (
        <Card {...other} key={item.label} sx={{ width: '100%' }}>
          <Stack
            direction={{ xs: 'column', md: 'column' }}
            // divider={
            //   <Divider
            //     orientation={smUp ? 'vertical' : 'horizontal'}
            //     flexItem
            //     sx={{ borderStyle: 'dashed' }}
            //   />
            // }
          >
            <Stack
              component={RouterLink} // Use RouterLink for navigation
              to={item.link}
              spacing={3}
              direction={{ md: 'row', xs: 'row' }}
              // alignItems="center"
              justifyContent={{ sm: 'space-between', xs: 'space-around' }}
              sx={{
                py: 2,
                px: 2,
                width: 1,
                flexDirection: '',
                textDecoration: 'none',
                // px: { xs: 3, sm: 0 },
              }}
            >
              <Grid lg={6}>
                <Typography sx={{ mb: 0.5, fontSize: '14px', fontWeight: '600', color: 'black' }}>
                  {' '}
                  {item.label}
                </Typography>
                <Typography sx={{ mb: 0.5, fontSize: '32px', fontWeight: '700', color: 'black' }}>
                  {fNumber(item.total)}
                </Typography>

                <Typography variant="body2" sx={{ fontWeight: '600', fontSize: '14px', color: 'black' }}>
                  {/* {item.label} */}
                  {item.label1} : {fNumber(item.today)}
                </Typography>
              </Grid>
              <Grid lg={6} sx={{ display: 'flex', alignItems: 'center' }}>
                <img
                  src={item.img}
                  alt="sparklin"
                  style={{ objectFit: 'contain', width: '100px', height: '100px' }}
                />
              </Grid>
            </Stack>
          </Stack>
        </Card>
      ))}
    </Stack>
  );
}

PartnerCheckInWidgets.propTypes = {
  chart: PropTypes.object,
};
