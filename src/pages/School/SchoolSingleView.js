import moment from 'moment';
import PropTypes from 'prop-types';
import ReactSelect from 'react-select';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import List from '@mui/material/List';
import { LoadingButton } from '@mui/lab';
import Tooltip from '@mui/material/Tooltip';
import { grey } from '@mui/material/colors';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { alpha, useTheme } from '@mui/material/styles';
import DateRangeIcon from '@mui/icons-material/DateRange';
import InputAdornment from '@mui/material/InputAdornment';
import TableContainer from '@mui/material/TableContainer';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HomeTwoToneIcon from '@mui/icons-material/HomeTwoTone';
import FlagTwoToneIcon from '@mui/icons-material/FlagTwoTone';
import PinchTwoToneIcon from '@mui/icons-material/PinchTwoTone';
import SchoolTwoToneIcon from '@mui/icons-material/SchoolTwoTone';
import PublicTwoToneIcon from '@mui/icons-material/PublicTwoTone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import BusinessTwoToneIcon from '@mui/icons-material/BusinessTwoTone';
import HandshakeTwoToneIcon from '@mui/icons-material/HandshakeTwoTone';
import HouseboatTwoToneIcon from '@mui/icons-material/HouseboatTwoTone';
import GroupWorkTwoToneIcon from '@mui/icons-material/GroupWorkTwoTone';
import HistoryEduTwoToneIcon from '@mui/icons-material/HistoryEduTwoTone';
import LocationCityTwoToneIcon from '@mui/icons-material/LocationCityTwoTone';
import SupportAgentTwoToneIcon from '@mui/icons-material/SupportAgentTwoTone';
import AccountCircleTwoToneIcon from '@mui/icons-material/AccountCircleTwoTone';
import CurrencyRupeeTwoToneIcon from '@mui/icons-material/CurrencyRupeeTwoTone';
import { EmailRounded, KeyboardBackspace, PhoneRounded } from '@mui/icons-material';
// @mui
import {
  Card,
  Stack,
  Badge,
  Button,
  Container,
  Avatar,
  Chip,
  Box,
  Alert,
  TextField,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Select,
  Switch,
  FormControlLabel,
  Grid,
  InputLabel,
  FormControl,
  CardMedia,
  CardContent,
  IconButton,
} from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';
import { useMockedUser } from 'src/hooks/use-mocked-user';

import { colors } from 'src/theme/colors';
import { bgGradient } from 'src/theme/css';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllPartner } from 'src/server/api/partner';
import { getAllCourses } from 'src/server/api/Courses';
import { getAllSaleItem } from 'src/server/api/saleItem';
import { getAllLabModel } from 'src/server/api/labModel';
import { getSchoolDetails } from 'src/server/api/school';
// import { getAllSchool } from 'src/server/api/school';
import {
  BookingIllustration,
  CheckInIllustration,
  CheckoutIllustration,
  SeoIllustration,
  UpgradeStorageIllustration,
} from 'src/assets/illustrations';
import {
  _invoices,
  _userAbout,
  _userFeeds,
  _appFeatured,
  _userFriends,
  _userGallery,
  _userFollowers,
  INVOICE_SERVICE_OPTIONS,
} from 'src/_mock';

import Label from 'src/components/label';
// components
import Iconify from 'src/components/iconify';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';
import {
  useTable,
  emptyRows,
  TableNoData,
  getComparator,
  TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table'; // Import an example MUI icon

import InvoiceAnalytic from 'src/sections/invoice/invoice-analytic';
import InvoiceTableRow from 'src/sections/invoice/invoice-table-row';
import InvoiceTableToolbar from 'src/sections/invoice/invoice-table-toolbar';
import InvoiceTableFiltersResult from 'src/sections/invoice/invoice-table-filters-result';
import AppWelcome from 'src/sections/app/app-welcome';
import AppFeatured from 'src/sections/app/app-featured';
import ProfileCover from 'src/sections/user/profile-cover-modified';
import BookingWidgetSummary from 'src/sections/overview/booking/booking-widget-summary';
// import { IconButton } from 'yet-another-react-lightbox';
import Scrollbar from 'src/components/scrollbar';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { isAfter, isBetween } from 'src/utils/format-time';
import { getAllClasses } from 'src/server/api/Class';

export default function SchoolDetailsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useMockedUser();

  const confirm = useBoolean();
  const theme = useTheme();
  const { loading, error, schoolDetails, courseList, classList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    schoolDetails: state.school.schoolDetails,
    error: state.partnerType.error,
    labModelList: state.labModel.labModel,
    partnersList: state.partner.partner,
    courseList: state.Course.courses,
    classList: state.class.classes,
  }));

  console.log(classList);
  const Id = location.state;

  useEffect(() => {
    const credentials = {
      schoolId: Id,
      dispatch,
    };
    dispatch(getSchoolDetails(credentials));
  }, [dispatch, Id]);
  const SPACING = 1;
  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllCourses(credentials));
  }, [dispatch]);
  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllClasses(credentials));
  }, [dispatch]);
  return (
    <>
      <MetaHelmet title="sale-item-update" />
      <Container>
        <Grid container spacing={3} sx={{ marginTop: '1rem' }}>
          <Grid xs={12} md={8}>
            <AppWelcome
              title="School Name"
              description="School Phone"
              address="address"
              details="other details"
              img={<SeoIllustration />}
              action={
                <Button variant="contained" color="primary">
                  Go Now
                </Button>
              }
            />
          </Grid>

          <Grid
            xs={12}
            md={4}
            sx={{ paddingLeft: '1rem', display: 'flex', flexDirection: 'column' }}
          >
            <Card
              sx={{
                mb: '1rem',
                height: 210,
              }}
            >
              <ProfileCover
                role={_userAbout.role}
                name={user?.displayName}
                avatarUrl={user?.photoURL}
                coverUrl={_userAbout.coverUrl}
              />
            </Card>
            <Card
              sx={{
                p: 3,
                mb: 0,
                height: 50,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Button
                sx={{
                  border: '1px solid lightblue',
                  padding: '1px 13px',
                  minHeight: '35px',
                  borderRadius: '15px',
                }}
              >
                Edit Profile
              </Button>
              <Button
                sx={{
                  border: '1px solid lightblue',
                  padding: '1px 13px',
                  minHeight: '35px',
                  borderRadius: '15px',
                  marginLeft: '5px',
                }}
              >
                View Profile
              </Button>
            </Card>
          </Grid>
        </Grid>
        <Grid container spacing={SPACING} marginTop="1rem" disableEqualOverflow>
          <Grid xs={12} md={4}>
            <BookingWidgetSummary
              title="Total Booking"
              total={714000}
              icon={<BookingIllustration />}
            />
          </Grid>

          <Grid xs={12} md={4} paddingX="1rem">
            <BookingWidgetSummary title="Sold" total={311000} icon={<CheckInIllustration />} />
          </Grid>

          <Grid xs={12} md={4}>
            <BookingWidgetSummary title="Canceled" total={124000} icon={<CheckoutIllustration />} />
          </Grid>
        </Grid>
        <Grid container sx={{ marginTop: '1rem' }}>
          <Grid xs={12} md={8}>
            <Typography variant="h4" sx={{ color: 'primary.darker' }}>
              Class
            </Typography>
            <Stack sx={{ paddingRight: '1rem' }}>
              <Card
                sx={{
                  mb: { xs: 3, md: 5 },
                }}
              >
                <Scrollbar>
                  <Stack
                    direction="row"
                    divider={
                      <Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />
                    }
                    sx={{ py: 2 }}
                  >
                    <InvoiceAnalytic
                      title="Total"
                      total={50}
                      percent={100}
                      price={52}
                      icon="solar:bill-list-bold-duotone"
                      color={theme.palette.info.main}
                    />

                    <InvoiceAnalytic
                      title="Paid"
                      total={850}
                      // percent={getPercentByStatus('paid')}
                      price={85}
                      icon="solar:file-check-bold-duotone"
                      color={theme.palette.success.main}
                    />

                    <InvoiceAnalytic
                      title="Pending"
                      total={452}
                      // percent={getPercentByStatus('pending')}
                      price={63}
                      icon="solar:sort-by-time-bold-duotone"
                      color={theme.palette.warning.main}
                    />
                  </Stack>
                </Scrollbar>
              </Card>
            </Stack>

            <Typography variant="h4" sx={{ color: 'primary.darker' }}>
              Division
            </Typography>
            <Stack sx={{ paddingRight: '1rem' }}>
              <Card
                sx={{
                  mb: { xs: 3, md: 5 },
                }}
              >
                <Scrollbar>
                  <Stack
                    direction="row"
                    divider={
                      <Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />
                    }
                    sx={{ py: 2 }}
                  >
                    <InvoiceAnalytic
                      title="Total"
                      total={50}
                      percent={100}
                      price={52}
                      icon="solar:bill-list-bold-duotone"
                      color={theme.palette.info.main}
                    />

                    <InvoiceAnalytic
                      title="Paid"
                      total={850}
                      // percent={getPercentByStatus('paid')}
                      price={85}
                      icon="solar:file-check-bold-duotone"
                      color={theme.palette.success.main}
                    />

                    <InvoiceAnalytic
                      title="Pending"
                      total={452}
                      // percent={getPercentByStatus('pending')}
                      price={63}
                      icon="solar:sort-by-time-bold-duotone"
                      color={theme.palette.warning.main}
                    />
                  </Stack>
                </Scrollbar>
              </Card>
            </Stack>
            <Typography variant="h4" sx={{ color: 'primary.darker' }}>
              School Course
            </Typography>
            {courseList?.courses?.map((course, index) => (
              <Stack sx={{ paddingRight: '1rem' }}>
                <Card
                  key={index}
                  sx={{
                    mb: { xs: 3, md: 5 },
                  }}
                >
                  <Scrollbar>
                    <Stack
                      direction="row"
                      divider={
                        <Divider orientation="vertical" flexItem sx={{ borderStyle: 'dashed' }} />
                      }
                      sx={{ py: 2 }}
                    >
                      {/* InvoiceAnalytic for title */}
                      <InvoiceAnalytic
                        title={course.title}
                        percent={course.is_active ? 100 : 0}
                        // icon={<AccountCircleIcon />}
                        icon="solar:bill-list-bold-duotone"
                        color={theme.palette.info.main}
                        // Other properties based on your course data
                      />

                      {/* InvoiceAnalytic for comments */}
                      <InvoiceAnalytic
                        title={course.description}
                        percent={course.is_active ? 100 : 0}
                        icon="solar:file-check-bold-duotone"
                        color={theme.palette.success.main}
                        // Other properties based on your course data
                      />

                      {/* InvoiceAnalytic for isActive */}
                      <InvoiceAnalytic
                        title={course.is_active ? 'Active' : 'Inactive'}
                        percent={course.is_active ? 100 : 0}
                        icon="solar:sort-by-time-bold-duotone"
                        color={theme.palette.warning.main}
                        // Other properties based on your course data
                      />
                    </Stack>
                  </Scrollbar>
                </Card>
              </Stack>
            ))}
          </Grid>
          <Grid xs={12} md={4}>
            <Stack
              alignItems="center"
              sx={{
                ...bgGradient({
                  direction: '135deg',
                  startColor: alpha(theme.palette.primary.light, 0.2),
                  endColor: alpha(theme.palette.primary.main, 0.2),
                }),
                p: 5,
                borderRadius: 2,
                backgroundColor: 'common.white',
                // eslint-disable-next-line no-undef
                // ...sx,
              }}
              // eslint-disable-next-line no-undef
              // {...other}
            >
              <Typography variant="h4" sx={{ color: 'primary.darker', textAlign: 'center' }}>
                School title
              </Typography>
              <Typography variant="caption" sx={{ color: 'primary.dark', textAlign: 'center' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut
              </Typography>
              <Typography
                variant="h4"
                sx={{ color: 'primary.darker', textAlign: 'center', marginTop: '.5rem' }}
              >
                School title
              </Typography>
              <Typography variant="caption" sx={{ color: 'primary.dark', textAlign: 'center' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut
              </Typography>
            </Stack>
            <Stack sx={{ marginTop: '1rem' }}>
              <Card sx={{ p: 3 }}>
                <Typography sx={{ color: 'black', fontSize: '14px', fontWeight: '700' }}>
                  LabModel
                </Typography>
                <Typography
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    minWidth: '150px',
                    color: 'black',
                    fontSize: '12px',
                    fontWeight: '400',
                    marginTop: '5px',
                  }}
                >
                  Order total
                  <Typography sx={{ color: 'black', fontSize: '12px', fontWeight: '400' }}>
                    523
                  </Typography>
                </Typography>
                <Typography
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    minWidth: '150px',
                    color: 'black',
                    fontSize: '12px',
                    fontWeight: '400',
                    marginTop: '5px',
                  }}
                >
                  Earning
                  <Typography sx={{ color: 'black', fontSize: '12px', fontWeight: '400' }}>
                    58456
                  </Typography>
                </Typography>
                <Typography
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    minWidth: '150px',
                    color: 'black',
                    fontSize: '12px',
                    fontWeight: '400',
                    marginTop: '5px',
                  }}
                >
                  Refunded
                  <Typography sx={{ color: 'black', fontSize: '12px', fontWeight: '400' }}>
                    2364
                  </Typography>
                </Typography>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
