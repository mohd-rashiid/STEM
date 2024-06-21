import { useSnackbar } from 'notistack';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import CopyToClipboard from 'react-copy-to-clipboard';

import { Box, Grid, Stack, Button } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { useResponsive } from 'src/hooks/use-responsive';

import { frontEndUrl } from 'src/server/api/http';
import { SeoIllustration } from 'src/assets/illustrations';

import EarnCourse from 'src/sections/common/ShareLinkAllCourse/earn-course';
import EarnReward from 'src/sections/common/ShareLinkAllCourse/earn-reward';
import AllCourseShare from 'src/sections/common/ShareLinkAllCourse/all-course-share';

import SaleItemListView from './saleItemListView';
import BankingWidgetSummary from './banking-widget-summary';

export default function ShareLinkAllCourse() {
  const { partnerDetails } = useSelector((state) => ({
    loading: state.Course.loading,
    courseList: state.Course.courses,
    partnerDetails: state.partner.profile,
  }));
  const mdUp = useResponsive('up', 'md');
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();

  const handleCopy = () => {
    enqueueSnackbar('Link copied!', { variant: 'success' });
  };

  const title = ['Direct Income', 'Hierarchy Income'];
  return (
    <>
      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
        }}
        mb={3}
      >
        {partnerDetails?.partnerCommission?.map((item) => (
          <BankingWidgetSummary
            title={title}
            // eslint-disable-next-line no-nested-ternary
            icon={
              // eslint-disable-next-line no-nested-ternary
              item?.type === 'school'
                ? 'mdi:account-school'
                : item?.type === 'course'
                  ? 'fluent-mdl2:publish-course'
                  : 'material-symbols:production-quantity-limits'
            }
            directIncome={item?.direct_commission}
            hierarchyIncome={item?.hierarchy_commission}
            // eslint-disable-next-line no-nested-ternary
            color={item?.type === 'school' ? 'success' : item?.type === 'course' ? 'info' : 'error'}
            type={item?.type}
          />
        ))}
      </Box>
      <Stack
        sx={{
          flexDirection: 'row',
          gap: '1rem',
          '@media (max-width: 600px)': {
            flexDirection: 'column',
          },
        }}
      >
        <Box sx={{ width: mdUp ? '63%' : '100%' }}>
          <EarnReward
            title={`Earn Rewards for School Registrations!  `}
            description="Register a school directly or share your unique URL to earn rewards for each school that signs up through your link."
            img={<SeoIllustration />}
            action={
              <Stack sx={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                <Grid sx={{ padding: '0' }}>
                  <Button
                    component={Link}
                    to={`${frontEndUrl}${paths.public.school_regstration}?ref_id=${partnerDetails?.findPartner?.partner_code}`}
                    target='_blank'
                    variant="contained"
                    color="primary"
                    sx={{ fontSize: '14px', paddingX: '10px', color: 'white' }}
                  >
                    Register School
                  </Button>
                </Grid>
                <Grid sx={{ padding: '0', marginLeft: '6px' }}>
                  <CopyToClipboard
                    text={`${frontEndUrl}${paths.public.school_regstration}?ref_id=${partnerDetails?.findPartner?.partner_code}`}
                    onCopy={handleCopy}
                  >
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{
                        fontSize: '14px',
                        paddingX: '10px',
                        backgroundColor: '#00A76F',
                        color: 'white',
                      }}
                    >
                      Copy Url
                    </Button>
                  </CopyToClipboard>
                </Grid>
              </Stack>
            }
          />
        </Box>
        <Box sx={{ width: mdUp ? '37%' : '100%' }}>
          <EarnCourse partnerCode={partnerDetails?.findPartner?.partner_code} />
        </Box>
      </Stack>

      <Stack lg={12} sx={{ marginTop: '1rem' }}>
        {location?.pathname === `${paths.dashboard.root}/app` ? (
          <AllCourseShare />
        ) : (
          <SaleItemListView partnerCode={partnerDetails?.findPartner?.partner_code} />
        )}
      </Stack>
    </>
  );
}
