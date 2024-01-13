import PropTypes from 'prop-types';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';

import { fNumber } from 'src/utils/format-number';

import { useChart } from 'src/components/chart';
import { Grid } from '@mui/material';
import sparkline from 'src/assets/Dashboard/Sparkline.png';
// ----------------------------------------------------------------------

export default function PartnerCheckInWidgets({ chart, ...other }) {
  const theme = useTheme();

  const smUp = useResponsive('up', 'sm');

  const {
    colors = [
      [theme.palette.primary.light, theme.palette.primary.main],
      [theme.palette.warning.light, theme.palette.warning.main],
    ],
    series,
    options,
  } = chart;

  return (
    <Stack direction={{ xs: 'column', md: 'row' }} sx={{ display: 'flex', gap: '1rem' }}>
      {series.map((item, index) => (
        <Card {...other} key={item.label} sx={{ width: '100%' }}>
          <Stack
            direction={{ xs: 'row', md: 'column' }}
            // divider={
            //   <Divider
            //     orientation={smUp ? 'vertical' : 'horizontal'}
            //     flexItem
            //     sx={{ borderStyle: 'dashed' }}
            //   />
            // }
          >
            <Stack
              spacing={3}
              direction={{ md: 'row' }}
              // alignItems="center"
              justifyContent={{ sm: 'space-between' }}
              sx={{
                py: 5,
                px: 2,
                width: 1,
                // px: { xs: 3, sm: 0 },
              }}
            >
              {/* <Stack justifyContent="center" alignItems="center">
              <Chart
                dir="ltr"
                type="radialBar"
                series={[item.percent]}
                options={index === 1 ? chartOptionsCheckout : chartOptionsCheckIn}
                width={106}
                height={106}
              />
              <Typography variant="body2" sx={{ opacity: 0.72 }}>
                Average {item.label1}
              </Typography>
            </Stack> */}

              <Grid lg={6}>
                <Typography sx={{ mb: 0.5, fontSize: '14px', fontWeight: '600' }}>
                  {' '}
                  {item.label}
                </Typography>
                <Typography sx={{ mb: 0.5, fontSize: '32px', fontWeight: '700' }}>
                  {fNumber(item.total)}
                </Typography>

                <Typography variant="body2" sx={{ fontWeight: '600', fontSize: '14px' }}>
                  {/* {item.label} */}
                  {item.label1} : {fNumber(item.today)}
                </Typography>
              </Grid>
              <Grid lg={6} sx={{ display: 'flex', alignItems: 'center' }}>
                <img src={sparkline} alt="sparklin" />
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
