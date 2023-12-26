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
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HomeTwoToneIcon from '@mui/icons-material/HomeTwoTone';
import FlagTwoToneIcon from '@mui/icons-material/FlagTwoTone';
import PinchTwoToneIcon from '@mui/icons-material/PinchTwoTone';
import SchoolTwoToneIcon from '@mui/icons-material/SchoolTwoTone';
import PublicTwoToneIcon from '@mui/icons-material/PublicTwoTone';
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
import { getAllSchool } from 'src/server/api/school';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllPartner } from 'src/server/api/partner';
import { getAllSaleItem } from 'src/server/api/saleItem';
import { updateSaleDetails, getSaleDetails } from 'src/server/api/sale';

// components
import Iconify from 'src/components/iconify';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

export default function SaleDetailsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { loading, error, saleDetails, partnersList, saleItemList, schoolList } = useSelector(
    (state) => ({
      loading: state.partnerType.loading,
      saleDetails: state.sale.saleDetails,
      error: state.partnerType.error,
      schoolList: state.school.school,
      partnersList: state.partner.partner,
      saleItemList: state.saleItem.saleItem,
    })
  );
  console.log(schoolList);
  console.log(saleDetails);
  const Id = location.state;

  const [isDeleted, setIsDeleted] = useState(false);
  const [isFirstAccordionExpanded, setFirstAccordionExpanded] = useState(true);

  const [isSaved, setIsSaved] = useState(false);
  // saleItem
  const [saleItem, setSaleItem] = useState('Search saleItem');
  const [selectedSaleItemId, setSelectedSaleItemId] = useState();
  const [saleItemSearchText, setSaleItemSearchText] = useState('');

  const [saleStatus, setSaleStatus] = useState('');

  // partner
  const [partner, setPartner] = useState('Search Partner ');
  const [selectedPartnerId, setSelectedPartnerId] = useState();
  const [partnerSearchText, setPartnerSearchText] = useState('');

  // school
  const [school, setSchool] = useState('Search school ');
  const [selectedSchoolId, setSelectedSchoolId] = useState();
  const [schoolSearchText, setSchoolSearchText] = useState('');

  const handleFirstAccordionToggle = () => {
    setFirstAccordionExpanded(!isFirstAccordionExpanded);
  };
  const handleChangeDelete = (event) => {
    setIsDeleted(event.target.checked);
  };
  useEffect(() => {
    const credentials = {
      saleId: Id,
      dispatch,
    };
    dispatch(getSaleDetails(credentials));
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
      item_price: '',
      discount: '',
      total_price: '',
      commission_amount: '',
      sale_status: '',
    },
  });

  useEffect(() => {}, [saleDetails]);
  useEffect(() => {
    reset({
      item_price: saleDetails?.item_price,
      discount: saleDetails?.discount,
      total_price: saleDetails?.total_price,
      commission_amount: saleDetails?.commission_amount,
      sale_status: saleDetails?.sale_status,
    });
  }, [reset, saleDetails]);

  useEffect(() => {
    setSaleItem(saleDetails?.sale_item?.title);
    setPartner(saleDetails?.partner?.name);
    setSchool(saleDetails?.school?.name);
  }, [saleDetails]);
  console.log(saleDetails);
  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        ...saleDetails,
        partner: selectedPartnerId,
        sale_item: selectedSaleItemId,
        item_price: parseInt(formData?.item_price, 10),
        total_price: parseInt(formData?.total_price, 10),
        discount: parseInt(formData?.discount, 10),
        commission_amount: parseInt(formData?.commission_amount, 10),

        school: selectedSchoolId,
        sale_status: formData.sale_status,
      },
      dispatch,
      saleId: saleDetails?._id,
      navigate: isSaved === true ? navigate('/dashboard/sale') : '',
    };
    dispatch(updateSaleDetails(credentials));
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
  function handlerFinalValueSaleItem(event) {
    setSaleItem(event.label);
    setSelectedSaleItemId(event.value);
  }
  const optionSaleItem = [
    {
      options: (saleItemList?.saleItems || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersSaleItem = (textEntered) => {
    setSaleItemSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: saleItemSearchText,

      dispatch,
    };
    dispatch(getAllSaleItem(credentials));
  }, [saleItemSearchText, dispatch]);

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

  // school
  function handlerFinalValueSchool(event) {
    setSchool(event.label);
    setSelectedSchoolId(event.value);
  }

  const optionSchool = [
    {
      options: (schoolList?.schools || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersSchool = (textEntered) => {
    setSchoolSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: schoolSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllSchool(credentials));
  }, [dispatch, schoolSearchText]);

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
                Sale Details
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
            <Box>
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
                <Stack
                  direction="row"
                  spacing={2}
                  p={5}
                  lg={12}
                  sx={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  {/* 1st Column (25%) */}
                  <Grid
                    lg={3}
                    p={2}
                    sx={{
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItem: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      gutterBottom
                      sx={{
                        fontSize: '29px',
                        fontWeight: '700',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      Total Price
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '29px',
                      }}
                    >
                      <CurrencyRupeeTwoToneIcon sx={{ marginRight: '4px' }} />
                      {saleDetails?.total_price}
                    </Typography>
                  </Grid>

                  {/* 2nd Column (75%) */}
                  <Grid item lg={9} p={2} sx={{ width: '100%' }}>
                    {/* 1st Row */}
                    <Grid container spacing={2} sx={{ marginTop: '1rem' }}>
                      <Grid xs={6}>
                        <Typography
                          gutterBottom
                          sx={{
                            fontSize: '15px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: '600',
                          }}
                        >
                          Item Price
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '15px',
                          }}
                        >
                          <CurrencyRupeeTwoToneIcon sx={{ marginRight: '4px', fontSize: '15px' }} />
                          {saleDetails?.item_price}
                        </Typography>
                      </Grid>
                      <Grid xs={6}>
                        <Typography
                          gutterBottom
                          sx={{
                            fontSize: '15px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: '600',
                          }}
                        >
                          Discount
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '15px',
                          }}
                        >
                          <CurrencyRupeeTwoToneIcon sx={{ marginRight: '4px', fontSize: '15px' }} />
                          {saleDetails?.discount}
                        </Typography>
                      </Grid>
                    </Grid>

                    {/* 2nd Row */}
                    <Grid
                      container
                      spacing={2}
                      sx={{
                        marginTop: '.5rem',
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Grid
                        xs={12}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '0',
                        }}
                      >
                        <Badge
                          color="primary"
                          sx={{ backgroundColor: '#418e8c', borderRadius: '10px', color: 'white' }}

                          // badgeContent={}
                        >
                          <Typography sx={{ width: '100%', padding: '5px 20px', fontSize: '12px' }}>
                            Badge Text
                          </Typography>{' '}
                        </Badge>
                      </Grid>
                    </Grid>
                  </Grid>
                </Stack>
                <Stack className="custom-accordion">
                  <Accordion
                    expanded={isFirstAccordionExpanded}
                    onChange={handleFirstAccordionToggle}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1a-content"
                      id="panel1a-header"
                      sx={{ backgroundColor: 'rgba(145, 158, 171, 0.12)' }}
                    >
                      <Typography
                        variant="h6"
                        sx={{ color: '#418e8c', display: 'inline-flex', alignItems: 'center' }}
                      >
                        School
                        <SchoolTwoToneIcon sx={{ ml: 1, color: '#418e8c' }} />
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack
                        lg={12}
                        sx={{
                          display: 'flex',
                          flexDirection: 'row',
                          justifyContent: 'spaceBetween',
                          marginTop: '1rem',
                        }}
                      >
                        {/* First Card */}
                        <Card lg={6} sx={{ padding: '6px', width: '95%', margin: '8px' }}>
                          <List>
                            {saleDetails?.school?.name && (
                              <ListItem>
                                <ListItemIcon>
                                  <AccountCircleTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.name} />
                              </ListItem>
                            )}
                            {saleDetails?.school?.email && (
                              <ListItem>
                                <ListItemIcon>
                                  <EmailIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.email} />
                              </ListItem>
                            )}
                            {saleDetails?.school?.phone && (
                              <ListItem>
                                <ListItemIcon>
                                  <PhoneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.phone} />
                              </ListItem>
                            )}
                            {saleDetails?.school?.lab_model && (
                              <ListItem>
                                <ListItemIcon>
                                  <GroupWorkTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.lab_model} />
                              </ListItem>
                            )}
                          </List>
                        </Card>

                        {/* Second Card */}
                        <Card lg={6} sx={{ padding: '6px', width: '95%', margin: '8px' }}>
                          <List>
                            {saleDetails?.school?.address?.address_line1 && (
                              <ListItem>
                                <ListItemIcon>
                                  <HomeTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText
                                  primary={saleDetails?.school?.address?.address_line1}
                                />
                              </ListItem>
                            )}
                            {saleDetails?.school?.address?.address_line2 && (
                              <ListItem>
                                <ListItemIcon>
                                  <HouseboatTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText
                                  primary={saleDetails?.school?.address?.address_line2}
                                />
                              </ListItem>
                            )}
                            {saleDetails?.school?.address?.country && (
                              <ListItem>
                                <ListItemIcon>
                                  <PublicTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.address?.country} />
                              </ListItem>
                            )}
                            {saleDetails?.school?.address?.district && (
                              <ListItem>
                                <ListItemIcon>
                                  <FlagTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.address?.district} />
                              </ListItem>
                            )}
                            {saleDetails?.school?.address?.pincode && (
                              <ListItem>
                                <ListItemIcon>
                                  <PinchTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.address?.pincode} />
                              </ListItem>
                            )}
                            {saleDetails?.school?.address?.state && (
                              <ListItem>
                                <ListItemIcon>
                                  <LocationCityTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.school?.address?.state} />
                              </ListItem>
                            )}
                          </List>
                        </Card>
                      </Stack>
                    </AccordionDetails>
                  </Accordion>
                  {/* Second Accordion */}
                  <Accordion>
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel2a-content"
                      id="panel2a-header"
                      sx={{
                        borderTop: '1px solid #ccc',
                        backgroundColor: 'rgba(145, 158, 171, 0.12)',
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{ color: '#418e8c', display: 'inline-flex', alignItems: 'center' }}
                      >
                        Sale Item
                        <HistoryEduTwoToneIcon sx={{ ml: 1, color: '#418e8c' }} />
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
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
                              {saleDetails?.sale_item?.title}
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
                              sx={{
                                backgroundColor: '#418e8c',
                                borderRadius: '10px',
                                color: 'white',
                              }}

                              // badgeContent={}
                            >
                              <Typography
                                sx={{ width: '100%', padding: '5px 20px', fontSize: '12px' }}
                              >
                                {saleDetails?.sale_item?.sale_item_type}
                              </Typography>{' '}
                            </Badge>
                          </Grid>
                          <Grid
                            sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}
                          >
                            <Typography sx={{ fontWeight: '500', fontSize: '15px' }}>
                              {saleDetails?.sale_item?.description}
                            </Typography>
                          </Grid>
                          <Grid
                            sx={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItem: 'center',
                              justifyContent: 'center',
                              marginTop: '1rem',
                            }}
                            item
                          >
                            {saleDetails?.sale_item?.sale_item_images?.map((imageUrl, index) => (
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
                          <Grid
                            sx={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItem: 'center',
                              justifyContent: 'center',
                              marginTop: '1rem',
                            }}
                          >
                            <Typography sx={{ fontSize: '12px', fontWeight: '500' }}>
                              {saleDetails?.sale_item?.partner_type}
                            </Typography>
                          </Grid>
                          <Grid
                            sx={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItem: 'center',
                              justifyContent: 'center',
                              marginTop: '1rem',
                            }}
                          >
                            <Typography
                              sx={{ fontSize: '19px', fontWeight: '500', display: 'flex' }}
                            >
                              Commission Percentage :
                              <Typography sx={{ fontSize: '19px', marginLeft: '5px' }}>
                                {saleDetails?.sale_item?.commission_percentage} %
                              </Typography>
                            </Typography>
                          </Grid>
                          <Grid
                            sx={{
                              display: 'flex',
                              flexDirection: 'row',
                              alignItem: 'center',
                              justifyContent: 'center',
                              marginTop: '1rem',
                            }}
                          >
                            <Grid container spacing={2}>
                              <Grid item xs={6}>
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
                                      Price
                                    </Typography>
                                    <Typography
                                      variant="h5"
                                      component="div"
                                      sx={{
                                        display: 'flex',
                                        alignItem: 'center',
                                        justifyContent: 'center',
                                      }}
                                    >
                                      {saleDetails?.sale_item?.price}
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                              <Grid item xs={6}>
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
                                      Offer Price{' '}
                                    </Typography>
                                    <Typography
                                      variant="h5"
                                      component="div"
                                      sx={{
                                        display: 'flex',
                                        alignItem: 'center',
                                        justifyContent: 'center',
                                      }}
                                    >
                                      {saleDetails?.sale_item?.offer_price}
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                            </Grid>
                            <Grid container spacing={2}>
                              <Grid item xs={6}>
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
                                      Tax Amount
                                    </Typography>
                                    <Typography
                                      variant="h5"
                                      component="div"
                                      sx={{
                                        display: 'flex',
                                        alignItem: 'center',
                                        justifyContent: 'center',
                                      }}
                                    >
                                      {saleDetails?.sale_item?.tax_amount}
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                              <Grid item xs={6}>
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
                                      Tax Percentage
                                    </Typography>
                                    <Typography
                                      variant="h5"
                                      component="div"
                                      sx={{
                                        display: 'flex',
                                        alignItem: 'center',
                                        justifyContent: 'center',
                                      }}
                                    >
                                      {saleDetails?.sale_item?.tax_percentage} %
                                    </Typography>
                                  </CardContent>
                                </Card>
                              </Grid>
                            </Grid>
                          </Grid>
                        </Card>
                      </Stack>
                    </AccordionDetails>
                  </Accordion>

                  {/* Third Accordion */}
                  <Accordion>
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel3a-content"
                      id="panel3a-header"
                      sx={{
                        borderTop: '1px solid #ccc',
                        backgroundColor: 'rgba(145, 158, 171, 0.12)',
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{ color: '#418e8c', display: 'inline-flex', alignItems: 'center' }}
                      >
                        Partner
                        <HandshakeTwoToneIcon sx={{ ml: 1, color: '#418e8c' }} />
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack
                        lg={12}
                        sx={{
                          display: 'flex',
                          flexDirection: 'row',
                          justifyContent: 'spaceBetween',
                          marginTop: '1rem',
                        }}
                      >
                        {/* First Card */}
                        <Card lg={6} sx={{ padding: '6px', width: '95%', margin: '8px' }}>
                          <List>
                            {saleDetails?.partner?.name && (
                              <ListItem>
                                <ListItemIcon>
                                  <AccountCircleTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.name} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.email && (
                              <ListItem>
                                <ListItemIcon>
                                  <EmailIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.email} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.phone && (
                              <ListItem>
                                <ListItemIcon>
                                  <PhoneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.phone} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.partner_code && (
                              <ListItem>
                                <ListItemIcon>
                                  <GroupWorkTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.partner_code} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.qualification && (
                              <ListItem>
                                <ListItemIcon>
                                  <SchoolTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.qualification} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.type && (
                              <ListItem>
                                <ListItemIcon>
                                  <SupportAgentTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.type} />
                              </ListItem>
                            )}
                          </List>
                        </Card>

                        {/* Second Card */}
                        <Card lg={6} sx={{ padding: '6px', width: '95%', margin: '8px' }}>
                          <List>
                            {saleDetails?.partner?.address?.addressLine1 && (
                              <ListItem>
                                <ListItemIcon>
                                  <HomeTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText
                                  primary={saleDetails?.partner?.address?.addressLine1}
                                />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.address?.addressLine2 && (
                              <ListItem>
                                <ListItemIcon>
                                  <HouseboatTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText
                                  primary={saleDetails?.partner?.address?.addressLine2}
                                />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.address?.country && (
                              <ListItem>
                                <ListItemIcon>
                                  <PublicTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.address?.country} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.address?.district && (
                              <ListItem>
                                <ListItemIcon>
                                  <FlagTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.address?.district} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.address?.pincode && (
                              <ListItem>
                                <ListItemIcon>
                                  <PinchTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.address?.pincode} />
                              </ListItem>
                            )}
                            {saleDetails?.partner?.address?.state && (
                              <ListItem>
                                <ListItemIcon>
                                  <LocationCityTwoToneIcon />
                                </ListItemIcon>
                                <ListItemText primary={saleDetails?.partner?.address?.state} />
                              </ListItem>
                            )}
                          </List>
                        </Card>
                      </Stack>
                    </AccordionDetails>
                  </Accordion>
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
                <Stack spacing={2} direction="row" sx={{ marginBottom: '15px' }}>
                  <ReactSelect
                    onInputChange={handleEntersSaleItem}
                    placeholder={saleItem}
                    value={saleItem}
                    options={optionSaleItem}
                    classNamePrefix="select2-selection"
                    onChange={(e) => handlerFinalValueSaleItem(e)}
                    type="text"
                    isLoading={loading}
                    menuPortalTarget={document.body}
                    styles={{
                      container: (base) => ({ ...base, width: '100%' }),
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
                <Stack spacing={2} direction="row" sx={{ marginBottom: '15px' }}>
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
                      container: (base) => ({ ...base, width: '100%' }),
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

                <Stack spacing={2} direction="row" sx={{ marginBottom: '12px' }}>
                  <TextField
                    name="item_price"
                    required
                    label="Price"
                    {...register('item_price', {
                      required: { value: true, message: ' item_price is required' },
                    })}
                    error={!!errors.item_price}
                    helperText={errors?.item_price?.message}
                    sx={{ width: '100%', mb: 2 }}
                    size="small"
                    type="number"
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    required
                    name="total_price"
                    label="Total Price "
                    {...register('total_price', {
                      required: { value: false, message: 'Total Price  is required' },
                    })}
                    error={!!errors.total_price}
                    helperText={errors?.total_price?.message}
                    sx={{ width: '100%', mb: 2 }}
                    size="small"
                    type="number"
                    InputLabelProps={{ shrink: true }}
                  />
                </Stack>

                <Stack spacing={2} direction="row" sx={{ marginBottom: '12px', marginTop: '2rem' }}>
                  <TextField
                    required
                    name="discount"
                    label="Discount"
                    {...register('discount', {
                      required: { value: false, message: 'Discount is required' },
                    })}
                    error={!!errors.discount}
                    helperText={errors?.discount?.message}
                    sx={{ width: '100%', mb: 2 }}
                    size="small"
                    type="number"
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    required
                    name="commission_amount"
                    label="Commission amount"
                    {...register('commission_amount', {
                      required: { value: false, message: 'Commission amount is required' },
                    })}
                    error={!!errors.commission_amount}
                    helperText={errors?.commission_amount?.message}
                    sx={{ width: '100%', mb: 2 }}
                    size="small"
                    type="number"
                    InputLabelProps={{ shrink: true }}
                  />
                </Stack>
                <Stack spacing={2} direction="row" sx={{ marginBottom: '12px' }}>
                  <ReactSelect
                    onInputChange={handleEntersSchool}
                    placeholder={school}
                    value={school}
                    options={optionSchool}
                    classNamePrefix="select2-selection"
                    onChange={(e) => handlerFinalValueSchool(e)}
                    type="text"
                    isLoading={loading}
                    menuPortalTarget={document.body}
                    styles={{
                      container: (base) => ({ ...base, width: '100%' }),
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
                <Stack spacing={2} direction="row" sx={{ marginBottom: '12px' }}>
                  <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Controller
                      name="sale_status"
                      control={control}
                      defaultValue={saleDetails?.sale_status || ''}
                      rules={{ required: 'Sale Status  is required' }}
                      render={({ field }) => (
                        <Select
                          {...field}
                          label="Sale  Status Type"
                          value={saleDetails?.sale_status || ''}
                          error={!!errors.sale_status}
                          helperText={errors?.sale_status?.message}
                          sx={{ width: '100%', mb: 3 }}
                        >
                          <MenuItem value="pending">pending</MenuItem>
                          <MenuItem value="approved">approved</MenuItem>
                        </Select>
                      )}
                    />
                  </FormControl>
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
