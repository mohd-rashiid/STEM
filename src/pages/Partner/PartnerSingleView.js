// import moment from 'moment';
// import PropTypes from 'prop-types';
// import ReactSelect from 'react-select';
import { useEffect, useState } from 'react';
// import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
// import { LoadingButton } from '@mui/lab';
// import Tooltip from '@mui/material/Tooltip';
// import { grey } from '@mui/material/colors';
import Typography from '@mui/material/Typography';
// import Person4Icon from '@mui/icons-material/Person4';
import Person3Icon from '@mui/icons-material/Person3';
// import { KeyboardBackspace } from '@mui/icons-material';
// import StorefrontIcon from '@mui/icons-material/Storefront';
// import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
// @mui
import { Grid, Container } from '@mui/material';

import { colors } from 'src/theme/colors';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
// import { getAllCountry } from 'src/server/api/country';
// import { getAllPartnerType, getPartnerTypeDetails } from 'src/server/api/partnerType';
import { getPartnerDetails } from 'src/server/api/partner';

// components
import Iconify from 'src/components/iconify';

import PartnerDetailsPage from './PartnerUpdatePage';

export default function PartnerSingleViewPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const Id = location.state;
  const { loading, error, partnerDetails, countryList, partnersList, partnerTypesList } =
    useSelector((state) => ({
      loading: state.partnerType.loading,
      partnerDetails: state.partner.partnerDetails,
      error: state.partnerType.error,
      countryList: state.country.country,
      partnerTypesList: state.partnerType.partnerType,
      partnersList: state.partner.partner,
    }));
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };
  // console.log(Id);
  console.log('partner:', partnerDetails);
  useEffect(() => {
    const credentials = {
      partnerId: Id,
      dispatch,
    };
    dispatch(getPartnerDetails(credentials));
  }, [dispatch, Id]);
  return (
    <>
      <MetaHelmet title="partner" />
      <Container>
        <Grid container spacing={2}>
          {/* First Column */}
          {/* <Grid
            xs={12}
            sm={3}
            sx={{ borderRadius: '8px', paddingLeft: '0px', paddingTop: '0px', border: '1px solid #d3d3d3' }}
          >
            <Grid
              item
              sx={{
                position: 'relative',
                height: '110px', 
                backgroundColor: ' purple ',
                borderRadius: ' 8px 8px 0 0', 
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '60%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '100px', 
                  height: '100px',
                  backgroundColor: 'pink', 
                  borderRadius: '50%', 
                  display: 'flex',
                  border: '3px solid white',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Typography sx={{ fontSize: '30px', color: 'black', fontWeight: '800' }}>
                  <AcUnitIcon />
                </Typography>
              </div>
            </Grid>
            <Grid sx={{ padding: '16px', textAlign: 'center', justifyItem: 'center' }}>
              <Grid sx={{ marginTop: '3rem' }}>
                <Typography sx={{ fontSize: '25px', color: 'black', fontWeight: '600' }}>
                  {partnerDetails?.name}
                </Typography>
               
                <Grid
                  container={false} 
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <LocalPhoneIcon sx={{ fontSize: '15px', color: 'grey', marginRight: '5px' }} />
                  <Typography sx={{ fontSize: '15px', color: 'grey', marginX: '9px' }}>
                    {partnerDetails?.phone}
                  </Typography>
                </Grid>
                <Grid sx={{ justifyContent: 'center', display: 'flex' }}>
                  <Grid
                    container={false} 
                    sx={{
                      backgroundColor: '#b0fcb0',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 'fit-content', 
                      padding: '8px',
                    }}
                  >
                    <EmailIcon sx={{ fontSize: '10px', color: 'green', marginRight: '5px' }} />
                    <Typography sx={{ fontSize: '10px', color: 'green', marginX: '9px' }}>
                      {partnerDetails?.email}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>

              <Grid sx={{ marginTop: '1rem' }}>
                <Button
                  variant="contained"
                  onClick={() => setSelectedTab(0)}
                  sx={{
                    backgroundColor: 'white',
                    color: '#d3d3d3',
                    border: '1px solid #d3d3d3',
                    width: '100%',
                    marginBottom: '5px',
                    boxShadow: 'unset',
                  }}
                  startIcon={<StorefrontIcon />}
                >
                  Sale
                </Button>
                <Button
                  variant="contained"
                  onClick={() => setSelectedTab(1)}
                  sx={{
                    backgroundColor: 'white',
                    color: '#d3d3d3',
                    border: '1px solid #d3d3d3',
                    boxShadow: 'unset',
                    width: '100%',
                  }}
                  startIcon={<Person4Icon />}
                >
                  Profile
                </Button>
              </Grid>
            </Grid>
          </Grid> */}

          {/* Second Column */}
          <Grid xs={12} sm={12} sx={{ marginTop: '1.5rem' }}>
            <Grid
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                border: '1px solid rgba(145, 158, 171, 0.24)',
                borderRadius: '8px',
                padding: '10px',
                position: 'relative',
              }}
            >
              <Grid>
                <Tabs value={selectedTab} onChange={handleTabChange}>
                  <Tab label="Sale" />
                  <Tab label="Profile" />
                </Tabs>
              </Grid>
              <Grid sx={{ position: 'absolute', bottom: '22%', right: '5%' }}>
                <div
                  style={{
                    transform: 'translateX(-50%)',

                    width: '60px',
                    height: '60px',
                    backgroundColor: 'pink',
                    borderRadius: '50%',
                    display: 'flex',
                    border: '3px solid white',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Typography sx={{ fontSize: '30px', color: 'black', fontWeight: '800' }}>
                    <Person3Icon />
                  </Typography>
                </div>
                <Typography fontWeight={700} sx={{ marginLeft: '-1rem' }}>
                  {partnerDetails?.name}
                </Typography>
              </Grid>
            </Grid>
            {/* Content for Tab1 */}
            {selectedTab === 0 && (
              <div>
                {/* Add content for Tab1 */}
                <p>Sale details</p>
              </div>
            )}

            {/* Content for Tab2 */}
            {selectedTab === 1 && <PartnerDetailsPage />}
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
