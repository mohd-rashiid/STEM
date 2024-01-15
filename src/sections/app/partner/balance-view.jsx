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
import spark from 'src/assets/Dashboard/Spark.png';
import trading from 'src/assets/Dashboard/ic-eva_trending-up-fill.png';
import EcommerceWidgetSummary from './ecommerce-widget-summary';
// ----------------------------------------------------------------------

export default function PartnerCheckInWidgets({
  earningsChartData,
  percentageIncrement,
  incrementBalance,
  chart,
  ...other
}) {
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
  const roundedPercentage = Math.abs(percentageIncrement).toFixed(2);
  const formattedPercentage = (percentageIncrement >= 0 ? '+' : '-') + roundedPercentage + '%';
  return (
    <Stack sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Card {...other} sx={{ width: '100%' }}>
        <Stack direction={{ xs: 'column', sm: 'column' }}>
          <Stack
            spacing={3}
            sx={{
              py: 2,
              px: 2,
              width: 1,
              // px: { xs: 3, sm: 0 },
            }}
          >
            <Stack direction="column" alignItems="left" justifyContent={{ sm: 'center' }}>
              {/* <img src={item.img} alt="value" /> */}
              <Typography sx={{ mb: 0.5, fontSize: '14px', fontWeight: '600', color: 'black' }}>
                Your Current Balance
              </Typography>
              <Typography sx={{ mb: 0.5, fontSize: '32px', fontWeight: '700', color: '#A5471E' }}>
                ₹18,765
              </Typography>
            </Stack>
            <Stack>
              <Grid sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <Typography sx={{ color: '#637381', fontWeight: '400', fontSize: '14px' }}>
                  Order Total
                </Typography>
                <Typography sx={{ color: 'black', fontWeight: '400', fontSize: '14px' }}>
                  ₹ 28,765
                </Typography>
              </Grid>
              <Grid sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <Typography sx={{ color: '#637381', fontWeight: '400', fontSize: '14px' }}>
                  Earning
                </Typography>
                <Typography sx={{ color: 'black', fontWeight: '400', fontSize: '14px' }}>
                  ₹ 2,765
                </Typography>
              </Grid>
              <Grid sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ color: '#637381', fontWeight: '400', fontSize: '14px' }}>
                  Credited
                </Typography>
                <Typography sx={{ color: 'black', fontWeight: '400', fontSize: '14px' }}>
                  ₹ 765
                </Typography>
              </Grid>
            </Stack>
          </Stack>
        </Stack>
      </Card>
      <Card {...other} sx={{ width: '100%' }}>
        <Stack direction={{ xs: 'column', sm: 'column' }}>
          <Stack
            spacing={3}
            sx={{
              py: 3,
              px: 2,
              width: 1,
              // px: { xs: 3, sm: 0 },
            }}
          >
            <Stack sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
              <Grid>
                <Typography sx={{ fontSize: '12px', fontWeight: '600', color: 'black' }}>
                  Increment in Balance
                </Typography>
                <Typography
                  sx={{
                    mb: 0.5,
                    opacity: '0.6',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#212B36',
                  }}
                >
                  (Monthly)
                </Typography>
                <Typography sx={{ color: '#22C55E', fontSize: '24px', fontWeight: '700' }}>
                  {incrementBalance}
                </Typography>
              </Grid>
              <Grid>
                {/* <img src={spark} alt="spark" /> */}
                <EcommerceWidgetSummary
                  chart={{
                    series: earningsChartData,
                  }}
                />
              </Grid>
            </Stack>
            <Stack>
              <Typography sx={{ fontSize: '14px', fontWeight: '400', display: 'flex' }}>
                <div
                  style={{
                    display: 'flex',
                    backgroundColor: 'rgba(34, 197, 94, 0.16)',
                    borderRadius: '50%',
                    marginRight: '5px',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '16px',
                    height: '16px',
                  }}
                >
                  <img src={trading} alt="spark" style={{ borderRadius: '50%' }} />
                </div>
                <span style={{ color: 'black' }}>+{formattedPercentage}</span> than last month
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Card>
    </Stack>
  );
}

PartnerCheckInWidgets.propTypes = {
  chart: PropTypes.object,
  earningsChartData: PropTypes.any,
  incrementBalance: PropTypes.any,
  percentageIncrement: PropTypes.any,
};
