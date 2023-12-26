import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import { grey } from '@mui/material/colors';
import Typography from '@mui/material/Typography';
import { KeyboardBackspace } from '@mui/icons-material';
// @mui
import { Box, Card, Grid, Stack, Alert, Badge, Button, Container, CardMedia } from '@mui/material';

import { colors } from 'src/theme/colors';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getSaleItemDetails } from 'src/server/api/saleItem';

// components
import Iconify from 'src/components/iconify';

// import PartnerCommunication from '../PartnerCommission/PartnerCommission';

export default function SaleItemDetailsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { loading, error, saleItemDetails } = useSelector((state) => ({
    loading: state.partnerType.loading,
    saleItemDetails: state.saleItem.saleItemDetails,
    error: state.partnerType.error,
    countryList: state.country.country,
    partnerTypesList: state.partnerType.partnerType,
    courseList: state.Course.courses,
  }));
  console.log(saleItemDetails);
  const Id = location.state;

  useEffect(() => {
    const credentials = {
      saleItemId: Id,
      dispatch,
    };
    dispatch(getSaleItemDetails(credentials));
  }, [dispatch, Id]);

  return (
    <>
      <MetaHelmet title="sale-item-update" />
      <Container>
        <Stack direction="Grid" alignItems="center" justifyContent="space-between" mb={5}>
          <Stack direction="Grid" alignItems="center">
            <KeyboardBackspace
              onClick={() => navigate(-1)}
              sx={{ cursor: 'pointer', mr: 2, mb: 1 }}
            />
            <Typography variant="h4" gutterBottom>
              Sale Item Details
            </Typography>
          </Stack>
        </Stack>

        <TabPanel>
          <Card sx={{ width: '100%', p: 3 }}>
            <Stack sx={{ width: '100%', marginBottom: '15px' }}>
              {error.message && <Alert severity="error">{error?.message}</Alert>}
            </Stack>

            <Grid
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItem: 'center',
                marginTop: '1rem',
              }}
            >
              <Typography sx={{ fontWeight: '700', fontSize: '20px' }}>
                {saleItemDetails?.title}
              </Typography>
            </Grid>
            <Grid
              xs={12}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem 0',
              }}
            >
              <Badge
                color="primary"
                sx={{ backgroundColor: '#418e8c', borderRadius: '10px', color: 'white' }}

                // badgeContent={}
              >
                <Typography sx={{ width: '100%', padding: '5px 20px', fontSize: '12px' }}>
                  {saleItemDetails?.sale_item_type}
                </Typography>{' '}
              </Badge>
            </Grid>
            {saleItemDetails?.description && (
              <Grid sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
                <Typography sx={{ fontWeight: '500', fontSize: '15px' }}>
                  {saleItemDetails?.description}
                </Typography>
              </Grid>
            )}

            <Grid
              sx={{
                display: 'flex',
                flexDirection: 'Grid',
                alignItem: 'center',
                justifyContent: 'center',
                marginTop: '1rem',
              }}
              item
            >
              {saleItemDetails?.sale_item_images?.map((imageUrl, index) => (
                <Card key={index} style={{ marginRight: '10px' }}>
                  <CardMedia
                    component="img"
                    alt={`Image ${index + 1}`}
                    height="140"
                    image={imageUrl?.url}
                  />
                </Card>
              ))}
            </Grid>

            {saleItemDetails?.partner_type?.title && (
              <Grid
                sx={{
                  display: 'flex',
                  flexDirection: 'Grid',
                  alignItem: 'center',
                  justifyContent: 'center',
                  marginTop: '1rem',
                }}
              >
                <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
                  {saleItemDetails?.partner_type?.title}
                </Typography>
              </Grid>
            )}

            {saleItemDetails?.kit && (
              <Grid
                sx={{
                  display: 'flex',
                  flexDirection: 'Grid',
                  alignItem: 'center',
                  justifyContent: 'center',
                  marginTop: '1rem',
                }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  <Typography
                    sx={{
                      color: grey[500],
                      mb: '-3px',
                      fontSize: '14px',
                      mr: '3px',
                      minWidth: '50px',
                    }}
                  >
                    {'Kit : '}
                  </Typography>
                  {saleItemDetails?.kit}
                </Typography>
              </Grid>
            )}
          </Card>
          {/* <Card sx={{ width: '100%', p: 3 }}>
            <PartnerCommunication />
          </Card> */}
        </TabPanel>
      </Container>
    </>
  );
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};
export const UnitsList = ['kg', 'g'];
