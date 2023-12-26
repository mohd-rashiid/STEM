import moment from 'moment';
import PropTypes from 'prop-types';
import ReactSelect from 'react-select';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import List from '@mui/material/List';
import { LoadingButton } from '@mui/lab';
import Tooltip from '@mui/material/Tooltip';
import { grey } from '@mui/material/colors';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DateRangeIcon from '@mui/icons-material/DateRange';
import InputAdornment from '@mui/material/InputAdornment';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HomeTwoToneIcon from '@mui/icons-material/HomeTwoTone';
import FlagTwoToneIcon from '@mui/icons-material/FlagTwoTone';
import PinchTwoToneIcon from '@mui/icons-material/PinchTwoTone';
import SchoolTwoToneIcon from '@mui/icons-material/SchoolTwoTone';
import PublicTwoToneIcon from '@mui/icons-material/PublicTwoTone';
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
} from '@mui/material';

import { colors } from 'src/theme/colors';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllPartner } from 'src/server/api/partner';
import { getAllSaleItem } from 'src/server/api/saleItem';
import { getAllLabModel } from 'src/server/api/labModel';
import { updateSchoolDetails, getSchoolDetails, getAllSchool } from 'src/server/api/school';

// components
import Iconify from 'src/components/iconify';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';
// import { getAllSchool } from 'src/server/api/school';

export default function SchoolDetailsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { loading, error, schoolDetails, partnersList, labModelList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    schoolDetails: state.school.schoolDetails,
    error: state.partnerType.error,
    labModelList: state.labModel.labModel,
    partnersList: state.partner.partner,
  }));
  console.log(schoolDetails);
  const Id = location.state;

  const [isDeleted, setIsDeleted] = useState(false);
  const [isFirstAccordionExpanded, setFirstAccordionExpanded] = useState(true);

  const [isSaved, setIsSaved] = useState(false);
  const [formattedDate, setFormattedDate] = useState('');
  const [saleStatus, setSaleStatus] = useState('');

  // partner
  const [partner, setPartner] = useState('Search Partner ');
  const [selectedPartnerId, setSelectedPartnerId] = useState();
  const [partnerSearchText, setPartnerSearchText] = useState('');

  // LabModel
  const [labModel, setLabModel] = useState('Search Lab Model');
  const [selectedLabModelId, setSelectedLabModelId] = useState();
  const [labModelSearchText, setLabModelSearchText] = useState('');

  const handleFirstAccordionToggle = () => {
    setFirstAccordionExpanded(!isFirstAccordionExpanded);
  };
  const handleChangeDelete = (event) => {
    setIsDeleted(event.target.checked);
  };
  useEffect(() => {
    const credentials = {
      schoolId: Id,
      dispatch,
    };
    dispatch(getSchoolDetails(credentials));
  }, [dispatch, Id]);
  // console.log(selectedCountry);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      address_line1: '',
      address_line2: '',
      pincode: '',
      district: '',
      state: '',
      country: '',
    },
  });
  const formattedInstallationDate = schoolDetails?.installation_date
    ? moment(schoolDetails?.installation_date).format('YYYY-MM-DD')
    : '';
  useEffect(() => {
    reset({
      name: schoolDetails?.name,
      phone: schoolDetails?.phone,
      email: schoolDetails?.email,
      installation_date: formattedInstallationDate,
      address_line1: schoolDetails?.address?.address_line1,
      address_line2: schoolDetails?.address?.address_line2,
      pincode: schoolDetails?.address?.pincode,
      district: schoolDetails?.address?.district,
      state: schoolDetails?.address?.state,
      country: schoolDetails?.address?.country,
    });
  }, [formattedInstallationDate, reset, schoolDetails]);
  console.log(moment(schoolDetails?.installation_date || null).format('DD-MM-YYYY'));
  useEffect(() => {
    // setFormattedDate(moment(schoolDetails?.installation_date).format('DD-MM-YYYY'));

    setPartner(schoolDetails?.partner?.name);
    setLabModel(schoolDetails?.lab_model?.title);
  }, [schoolDetails]);
  console.log(schoolDetails);
  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        // ...formData,
        ...schoolDetails,
        name: formData?.name,
        phone: formData?.phone,
        email: formData?.email,
        installation_date: formData?.installation_date,
        address: {
          address_line1: formData?.address_line1,
          address_line2: formData?.address_line2,
          pincode: formData?.pincode,
          district: formData?.district,
          country: formData?.country,
          state: formData?.state,
        },
        partner: selectedPartnerId || schoolDetails?.partner?._id,
        lab_model: selectedLabModelId || schoolDetails?.lab_model?._id,
        // installation_date: formattedDate,
      },
      dispatch,
      schoolId: schoolDetails?._id,
      navigate: isSaved === true ? navigate('/dashboard/school') : '',
    };
    dispatch(updateSchoolDetails(credentials));
  };

  const [values, setValues] = useState(0);

  const handleChange = (event, newValue) => {
    setValues(newValue);
  };

  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  // PARTNER
  function handlerFinalValuePartner(event) {
    setPartner(event.label);
    setSelectedPartnerId(event.value);
  }
  const optionPartner = [
    {
      options: (partnersList?.partners || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersPartner = (textEntered) => {
    setPartnerSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartner(credentials));
  }, [dispatch, partnerSearchText]);

  function handlerFinalValueLabModel(event) {
    setLabModel(event.label);
    setSelectedLabModelId(event.value);
  }
  const optionLabModel = [
    {
      options: (labModelList?.labModels || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersLabModel = (textEntered) => {
    setLabModelSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: labModelSearchText,

      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [labModelSearchText, dispatch]);

  return (
    <>
      <MetaHelmet title="sale-item-update" />
      <Container>
        <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
            <Stack direction="row" alignItems="center">
              <KeyboardBackspace
                onClick={() => navigate(-1)}
                sx={{ cursor: 'pointer', mr: 2, mb: 1 }}
              />
              <Typography variant="h4" gutterBottom>
                School Details
              </Typography>
            </Stack>
            <Button
              variant="contained"
              color="inherit"
              sx={{ backgroundColor: colors.green, color: 'white' }}
              startIcon={<Iconify icon="eva:save-fill" />}
              type="submit"
              onClick={() => setIsSaved(true)}
            >
              Save
            </Button>
          </Stack>
          <Stack
            sx={{ width: '100%', mb: 2 }}
            direction="row-reverse"
            alignSelf="center"
            justifyContent="space-between"
            className="single-view-taps"
          >
            <Box className="" sx={{ marginLeft: '1rem' }}>
              <Tabs
                value={values}
                onChange={handleChange}
                className="single-view-tab"
                aria-label="basic tabs example"
              >
                <Tab label="Details" {...a11yProps(0)} />
                <Tab label="Update" {...a11yProps(1)} />
              </Tabs>
            </Box>

            <TabPanel value={values} index={0} style={{ width: '100%' }}>
              <Card
                sx={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexDirection: 'column',
                }}
              >
                <Stack>
                  <Card sx={{ padding: '6px', paddingBottom: '1rem' }}>
                    <Grid
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItem: 'center',
                        marginTop: '1rem',
                      }}
                    >
                      <Typography sx={{ fontWeight: '700', fontSize: '20px' }}>
                        {schoolDetails?.sale_item?.title}
                      </Typography>
                    </Grid>

                    <Grid
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItem: 'center',
                        justifyContent: 'center',
                        padding: '1rem',
                      }}
                    >
                      <Grid
                        container
                        spacing={2}
                        sx={{ display: 'flex', alignContent: 'center', marginLeft: '0px' }}
                      >
                        <Grid xs={12}>
                          <Card>
                            <CardContent>
                              <Typography
                                variant="body2"
                                color="textSecondary"
                                component="p"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <AccountBalanceIcon />
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {' '}
                                  {schoolDetails?.name}
                                </Typography>
                              </Typography>
                              <Typography
                                variant="body2"
                                color="textSecondary"
                                component="p"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <EmailIcon />
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {' '}
                                  {schoolDetails?.email}
                                </Typography>
                              </Typography>
                              <Typography
                                variant="body2"
                                color="textSecondary"
                                component="p"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <PhoneIcon />
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {' '}
                                  {schoolDetails?.phone}
                                </Typography>
                              </Typography>
                              <Typography
                                variant="body2"
                                color="textSecondary"
                                component="p"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                Date :
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {moment(schoolDetails?.installation_date).format('YYYY-MM-DD')}
                                  {/* {schoolDetails?.phone} */}
                                </Typography>
                              </Typography>
                            </CardContent>
                          </Card>
                        </Grid>
                      </Grid>
                      <Grid
                        container
                        spacing={2}
                        sx={{ display: 'flex', flexDirection: 'row-reverse', marginLeft: '1rem' }}
                      >
                        <Grid xs={12}>
                          <Card>
                            <CardContent>
                              <Typography
                                variant="body2"
                                component="p"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'center',
                                  fontSize: '18px',
                                  fontWeight: '600',
                                }}
                              >
                                Partner Details
                              </Typography>
                              <Typography
                                color="textSecondary"
                                component="div"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'start',
                                  fontWeight: '400',
                                  fontSize: '15px',
                                }}
                              >
                                Name :
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {' '}
                                  {schoolDetails?.partner?.name}
                                </Typography>
                              </Typography>
                              <Typography
                                color="textSecondary"
                                component="div"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'start',
                                  fontWeight: '400',
                                  fontSize: '15px',
                                }}
                              >
                                Partner Code :
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {' '}
                                  {schoolDetails?.partner?.partner_code}
                                </Typography>
                              </Typography>
                            </CardContent>
                          </Card>
                        </Grid>
                        <Grid xs={12} marginTop="1rem">
                          <Card>
                            <CardContent>
                              <Typography
                                variant="body2"
                                component="p"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'center',
                                  fontSize: '18px',
                                  fontWeight: '600',
                                }}
                              >
                                Lab Model Details
                              </Typography>
                              <Typography
                                color="textSecondary"
                                component="div"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'start',
                                  fontWeight: '400',
                                  fontSize: '15px',
                                }}
                              >
                                title :
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {' '}
                                  {schoolDetails?.lab_model?.title}
                                </Typography>
                              </Typography>
                              <Typography
                                color="textSecondary"
                                component="div"
                                sx={{
                                  display: 'flex',
                                  alignItem: 'center',
                                  justifyContent: 'start',
                                  fontWeight: '400',
                                  fontSize: '15px',
                                }}
                              >
                                Lab Cost :
                                <Typography
                                  component="div"
                                  color="textSecondary"
                                  sx={{
                                    display: 'flex',
                                    alignItem: 'center',
                                    justifyContent: 'start',
                                    marginLeft: '12px',
                                    fontWeight: '400',
                                    fontSize: '15px',
                                  }}
                                >
                                  {' '}
                                  {schoolDetails?.lab_model?.lab_cost}
                                </Typography>
                              </Typography>
                            </CardContent>
                          </Card>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Card>
                </Stack>
              </Card>
            </TabPanel>
            <TabPanel value={values} index={1} style={{ width: '100%' }}>
              <Card sx={{ width: '100%', p: 3 }}>
                <Typography variant="p" gutterBottom>
                  Edit Details
                </Typography>
                <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                  {error.message && <Alert severity="error">{error?.message}</Alert>}
                </Stack>
                <Stack
                  spacing={2}
                  direction="row"
                  sx={{ marginBottom: '10px', flexDirection: 'column' }}
                >
                  <Typography
                    gutterBottom
                    sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                  >
                    Select Partner
                  </Typography>
                  <ReactSelect
                    onInputChange={handleEntersPartner}
                    placeholder={partner}
                    value={partner}
                    options={optionPartner}
                    classNamePrefix="select2-selection"
                    onChange={(e) => handlerFinalValuePartner(e)}
                    type="text"
                    isLoading={loading}
                    menuPortalTarget={document.body}
                    styles={{
                      container: (base) => ({
                        ...base,
                        width: '100%',
                        marginLeft: '0px !important',
                      }),
                      valueContainer: (base) => ({ ...base, width: '100%' }),
                      menuPortal: (base) => ({
                        ...base,
                        // Set the width to 100%
                        borderRadius: '4px',
                        zIndex: 9999,
                      }),
                    }}
                  />
                </Stack>
                <Stack
                  spacing={2}
                  direction="row"
                  sx={{ marginBottom: '10px', flexDirection: 'column' }}
                >
                  <Typography
                    gutterBottom
                    sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                  >
                    Select Lab Model
                  </Typography>
                  <ReactSelect
                    onInputChange={handleEntersLabModel}
                    placeholder={labModel}
                    value={labModel}
                    options={optionLabModel}
                    classNamePrefix="select2-selection"
                    onChange={(e) => handlerFinalValueLabModel(e)}
                    type="text"
                    isLoading={loading}
                    menuPortalTarget={document.body}
                    styles={{
                      container: (base) => ({
                        ...base,
                        width: '100%',
                        marginLeft: '0px !important',
                      }),
                      valueContainer: (base) => ({ ...base, width: '100%' }),
                      menuPortal: (base) => ({
                        ...base,
                        // Set the width to 100%
                        borderRadius: '4px',
                        zIndex: 9999,
                      }),
                    }}
                  />
                </Stack>

                <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                  <TextField
                    name="name"
                    required
                    label="Name"
                    {...register('name', {
                      required: { value: true, message: ' Name is required' },
                    })}
                    error={!!errors.name}
                    helperText={errors?.name?.message}
                    sx={{ width: '100%', mb: 2 }}
                    size="small"
                    type="text"
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    name="phone"
                    label="Phone "
                    {...register('phone', {
                      // required: {
                      //   value: false,
                      //   message: 'Phone is required',
                      // },
                      required: { value: false, message: 'Phone is required' },
                      maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                      minLength: { value: 9, message: 'Phone number must be 9 characters' },
                    })}
                    error={!!errors.phone}
                    helperText={errors?.phone?.message}
                    sx={{ width: '100%', mb: 2 }}
                    size="small"
                    type="number"
                    InputLabelProps={{ shrink: true }}
                  />
                </Stack>

                <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                  <TextField
                    name="email"
                    label="Email"
                    {...register('email', {
                      required: {
                        value: false,
                        message: 'Email  is required',
                      },
                    })}
                    sx={{ width: '100%', mb: 2 }}
                    error={!!errors?.email}
                    helperText={errors?.email?.message}
                    size="small"
                    type="email"
                    InputLabelProps={{ shrink: true }}
                  />

                  <TextField
                    name="installation_date"
                    label="Installation Date"
                    type="date"
                    {...register('installation_date', {
                      required: {
                        value: false,
                        message: 'Installation Date is required',
                      },
                    })}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    sx={{ width: '100%', mb: 2 }}
                    error={!!errors?.installation_date}
                    helperText={errors?.installation_date?.message}
                    size="small"
                  />
                </Stack>
                <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                  <TextField
                    name="address_line1"
                    label="Address Line1"
                    {...register('address_line1', {
                      required: {
                        value: false,
                        message: 'Address Line1 is required',
                      },
                    })}
                    sx={{
                      width: '100%',
                      mb: 2,
                      '& .MuiInputBase-root': {
                        minHeight: '100px', // Adjust this value as needed
                        display: 'flex',
                        alignItems: 'flex-start', // Align the text to the top
                        flexWrap: 'wrap',
                      },
                      '& .MuiInputBase-input': {
                        fontSize: '12px', // Remove padding
                      },
                    }}
                    error={!!errors?.address_line1}
                    helperText={errors?.address_line1?.message}
                    size="small"
                    type="text"
                    multiline
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    name="address_line2"
                    label="Address Line2 "
                    {...register('address_line2', {
                      required: {
                        value: false,
                        message: 'Address Line2 is required',
                      },
                      // required: { value: false, message: 'Phone is required' },
                      // maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                      // minLength: { value: 9, message: 'Phone number must be 9 characters' },
                    })}
                    error={!!errors.address_line2}
                    helperText={errors?.address_line2?.message}
                    sx={{
                      width: '100%',
                      mb: 2,
                      '& .MuiInputBase-root': {
                        minHeight: '100px', // Adjust this value as needed
                        display: 'flex',
                        alignItems: 'flex-start', // Align the text to the top
                        flexWrap: 'wrap',
                      },
                      '& .MuiInputBase-input': {
                        fontSize: '12px', // Remove padding
                      },
                    }}
                    size="small"
                    multiline
                    type="text"
                    InputLabelProps={{ shrink: true }}
                  />
                </Stack>
                <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                  <TextField
                    name="pincode"
                    label="Pin-code"
                    {...register('pincode', {
                      required: {
                        value: false,
                        message: 'pin-code head is required',
                      },
                    })}
                    sx={{ width: '100%', mb: 2 }}
                    error={!!errors?.pincode}
                    helperText={errors?.pincode?.message}
                    size="small"
                    type="number"
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    name="district"
                    label="District "
                    {...register('district', {
                      required: {
                        value: false,
                        message: 'district is required',
                      },
                    })}
                    error={!!errors.district}
                    helperText={errors?.district?.message}
                    sx={{ width: '100%', mb: 2 }}
                    size="small"
                    type="text"
                    InputLabelProps={{ shrink: true }}
                  />
                </Stack>
                <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                  <TextField
                    name="state"
                    label="State"
                    {...register('state', {
                      required: {
                        value: false,
                        message: 'State head is required',
                      },
                    })}
                    sx={{ width: '100%', mb: 2 }}
                    error={!!errors?.state}
                    helperText={errors?.state?.message}
                    size="small"
                    type="text "
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    name="country"
                    label="Country"
                    {...register('country', {
                      required: {
                        value: false,
                        message: 'country head is required',
                      },
                    })}
                    sx={{ width: '100%', mb: 2 }}
                    error={!!errors?.country}
                    helperText={errors?.country?.message}
                    size="small"
                    type="text "
                    InputLabelProps={{ shrink: true }}
                  />
                </Stack>

                <Stack direction="row" alignItems="center" justifyContent="end">
                  <LoadingButton
                    sx={{
                      backgroundColor: colors.green,
                      color: 'white',
                      mt: 2,
                      px: 4,
                    }}
                    size="medium"
                    type="submit"
                    variant="contained"
                    color="info"
                    loading={loading}
                  >
                    Update
                  </LoadingButton>
                </Stack>
              </Card>
            </TabPanel>
          </Stack>
        </form>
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
//
