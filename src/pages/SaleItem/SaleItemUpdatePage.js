import moment from 'moment';
import PropTypes from 'prop-types';
import ReactSelect from 'react-select';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { LoadingButton } from '@mui/lab';
import Tooltip from '@mui/material/Tooltip';
import { grey } from '@mui/material/colors';
import Typography from '@mui/material/Typography';
import { EmailRounded, KeyboardBackspace, PhoneRounded } from '@mui/icons-material';
// @mui
import {
  Box,
  Card,
  Chip,
  Grid,
  Stack,
  Alert,
  Button,
  Avatar,
  Select,
  Switch,
  MenuItem,
  Container,
  TextField,
  CardMedia,
  InputLabel,
  FormControl,
  FormControlLabel,
} from '@mui/material';

import { colors } from 'src/theme/colors';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllCountry } from 'src/server/api/country';
import { getAllCourses } from 'src/server/api/Courses';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getSaleItemDetails, updateSaleItemDetails } from 'src/server/api/saleItem';

// components
import Iconify from 'src/components/iconify';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

export default function SaleItemDetailsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { loading, error, saleItemDetails, countryList, partnerTypesList, courseList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    saleItemDetails: state.saleItem.saleItemDetails,
    error: state.partnerType.error,
    countryList: state.country.country,
    partnerTypesList: state.partnerType.partnerType,
    courseList: state.Course.courses,
  }));
  console.log(saleItemDetails);
  const Id = location.state;

  const [isDeleted, setIsDeleted] = useState(false);

  const [isSaved, setIsSaved] = useState(false);
  const [editAvatar, setEditAvatar] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Search Country');
  const [selectedCountryId, setSelectedCountryId] = useState();
  const [countrySearchText, setCountrySearchText] = useState('');

  const [partnerType, setPartnerType] = useState(' Partner Type');
  const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

  // Courses
  const [Courses, setCourses] = useState('Search Courses ');
  const [selectedCoursesId, setSelectedCoursesId] = useState();
  const [coursesSearchText, setCoursesSearchText] = useState('');

  const [imagesPreview, setImagesPreview] = useState([]);
  console.log(imagesPreview);
  const handleChangeDelete = (event) => {
    setIsDeleted(event.target.checked);
  };
  useEffect(() => {
    const credentials = {
      saleItemId: Id,
      dispatch,
    };
    dispatch(getSaleItemDetails(credentials));
  }, [dispatch, Id]);
  console.log(selectedCountry);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      country: selectedCountry,
      course: Courses,
      partner_type: selectedPartnerTypeId,
      type: '',
      title: '',
      description: '',
      // price: '',
      // offer_price: '',
      // tax_percentage: '',
      // tax_amount: '',
      // commission_percentage: '',
      kit: '',
    },
  });

  useEffect(() => {
    setSelectedCountry(saleItemDetails?.country?.name);
    setImagesPreview(saleItemDetails?.sale_item_images);
    setPartnerType(saleItemDetails?.partner_type?.title);
    setCourses(saleItemDetails?.course?.title);
  }, [saleItemDetails]);
  useEffect(() => {}, [saleItemDetails]);
  useEffect(() => {
    reset({
      type: saleItemDetails?.sale_item_type,
      name: saleItemDetails?.name,
      title: saleItemDetails?.title,
      description: saleItemDetails?.description,
      // price: saleItemDetails?.price,
      // offer_price: saleItemDetails?.offer_price,
      // tax_percentage: saleItemDetails?.tax_percentage,
      // tax_amount: saleItemDetails?.tax_amount,
      // link: saleItemDetails?.link,
      commission_percentage: saleItemDetails?.commission_percentage,
      kit: saleItemDetails?.kit,
    });
  }, [reset, saleItemDetails]);
  console.log(saleItemDetails);
  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        ...saleItemDetails,
        course: selectedCoursesId,
        partner_type: selectedPartnerTypeId,
        country: selectedCountryId,
        sale_item_images: imagesPreview,
        // link: formData?.link,
        sale_item_type: formData?.type,
        title: formData?.title,
        description: formData?.description,
        // price: parseInt(formData?.price, 10),
        // offer_price: parseInt(formData?.offer_price, 10),
        // tax_percentage: parseInt(formData?.tax_percentage, 10),
        // tax_amount: parseInt(formData?.tax_amount, 10),
        // commission_percentage: parseInt(formData?.commission_percentage, 10),
        kit: formData?.kit,
      },
      dispatch,
      saleItemId: saleItemDetails?._id,
      navigate: isSaved === true ? navigate('/dashboard/saleItem') : '',
    };
    dispatch(updateSaleItemDetails(credentials));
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
  // country

  // useEffect(() => {
  //   const credentials = {
  //     search: countrySearchText,
  //     dispatch,
  //   };
  //   dispatch(getAllSession(credentials));
  // }, [countrySearchText, dispatch]);
  console.log(selectedCountryId);
  function handlerFinalValueSession(event) {
    setSelectedCountry(event.label);
    setSelectedCountryId(event.value);
  }
  const optionSession = [
    {
      options: (countryList?.countrys || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersSession = (textEntered) => {
    setCountrySearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: countrySearchText,

      dispatch,
    };
    dispatch(getAllCountry(credentials));
  }, [countrySearchText, dispatch]);
  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: partnerTypeSearchText,
      sort: '',

      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);
  // partner type
  function handlerFinalValuePartnerType(event) {
    setPartnerType(event.label);
    setSelectedPartnerTypeId(event.value);
  }
  const optionPartnerType = [
    {
      options: (partnerTypesList?.partnerTypes || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersPartnerType = (textEntered) => {
    setPartnerTypeSearchText(textEntered);
  };
  // courses
  function handlerFinalValueCourses(event) {
    setCourses(event.label);
    setSelectedCoursesId(event.value);
  }
  const optionCourses = [
    {
      options: (courseList?.courses || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersCourses = (textEntered) => {
    setCoursesSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: coursesSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllCourses(credentials));
  }, [dispatch, coursesSearchText]);
  return (
    <>
      <MetaHelmet title="sale-item-update" />
      <Container>
        <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
            <Stack direction="row" alignItems="center">
              <KeyboardBackspace onClick={() => navigate(-1)} sx={{ cursor: 'pointer', mr: 2, mb: 1 }} />
              <Typography variant="h4" gutterBottom>
                Sale Item Update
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

          <TabPanel>
            <Card sx={{ width: '100%', p: 3 }}>
              <Typography variant="p" gutterBottom>
                Edit Details
              </Typography>
              <Stack sx={{ width: '100%', marginBottom: '15px' }}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '17px' }}>
                <ReactSelect
                  onInputChange={handleEntersSession}
                  placeholder={selectedCountry}
                  value={selectedCountry}
                  options={optionSession}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValueSession(e)}
                  type="text"
                  isLoading={loading}
                  menuPortalTarget={document.body}
                  styles={{
                    container: (base) => ({ ...base, width: '100%', marginBottom: '10px' }),
                    valueContainer: (base) => ({ ...base, width: '100%' }),
                    menuPortal: (base) => ({
                      ...base,
                      // Set the width to 100%
                      borderRadius: '4px',
                      zIndex: 9999,
                    }),
                  }}
                />
                <ReactSelect
                  onInputChange={handleEntersPartnerType}
                  placeholder={partnerType}
                  value={partnerType}
                  options={optionPartnerType}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValuePartnerType(e)}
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
                  <InputLabel>Type</InputLabel>
                  <Controller
                    name="type"
                    control={control}
                    defaultValue="Type"
                    rules={{ required: 'Type is required' }}
                    render={({ field }) => (
                      <Select
                        {...field}
                        label="Type"
                        value={field.value || 'type'}
                        error={!!errors.type}
                        helperText={errors?.type?.message}
                        sx={{ width: '100%', mb: 2 }}
                        defaultValue="type"
                      >
                        <MenuItem value="course">Course</MenuItem>
                        <MenuItem value="school">School</MenuItem>
                        <MenuItem value="kit">Kit</MenuItem>
                      </Select>
                    )}
                  />
                </FormControl>
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '15px' }}>
                <TextField
                  name="title"
                  required
                  label="Title"
                  {...register('title', {
                    required: { value: true, message: ' Title is required' },
                  })}
                  error={!!errors.title}
                  helperText={errors?.title?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  required
                  name="description"
                  label="Description "
                  {...register('description', {
                    required: { value: false, message: 'Description  is required' },
                  })}
                  error={!!errors.description}
                  helperText={errors?.description?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '15px' }}>
                <FileUploadCustom
                  uploadUrl="/stemxpert"
                  setImagesPreview={setImagesPreview}
                  imagesPreview={imagesPreview}
                  title="Upload Image"
                  isMultiple
                  // isLogo={true}
                  imageSize={4}
                />
              </Stack>
              {/* <Stack spacing={2} direction={'row'} sx={{ marginBottom: '15px' }}>
                <TextField
                  required
                  name="price"
                  label="Price"
                  {...register('price', {
                    required: { value: false, message: 'Price is required' },
                  })}
                  error={!!errors.price}
                  helperText={errors?.price?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="number"
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  required
                  name="offer_price"
                  label="Offer Price"
                  {...register('offer_price', {
                    required: { value: false, message: 'Offer Price is required' },
                  })}
                  error={!!errors.offer_price}
                  helperText={errors?.offer_price?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="number"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction={'row'} sx={{ marginBottom: '15px' }}>
                <TextField
                  required
                  name="tax_percentage"
                  label="Tax Percentage"
                  {...register('tax_percentage', {
                    required: {
                      value: false,
                      message: 'Tax Percentage is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.tax_percentage}
                  helperText={errors?.tax_percentage?.message}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  type="number"
                />
                <TextField
                  required
                  name="tax_amount"
                  label="Tax Amount "
                  {...register('tax_amount', {
                    required: { value: false, message: 'Tax Amount  is required' },
                  })}
                  error={!!errors.tax_amount}
                  helperText={errors?.tax_amount?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="number"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction={'row'} sx={{ marginBottom: '15px' }}>
                <TextField
                  required
                  name="commission_percentage"
                  label="Commission Percentage"
                  {...register('commission_percentage', {
                    required: { value: false, message: 'Commission Percentage is required' },
                  })}
                  error={!!errors.commission_percentage}
                  helperText={errors?.commission_percentage?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="number"
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  required
                  name="link"
                  label="Link"
                  {...register('link', {
                    required: { value: false, message: 'Link is required' },
                  })}
                  error={!!errors.link}
                  helperText={errors?.link?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack> */}
              <Stack spacing={2} direction="row" sx={{ marginBottom: '15px' }}>
                <TextField
                  required
                  name="kit"
                  label="Kit"
                  {...register('kit', {
                    required: {
                      value: false,
                      message: 'Kit is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.kit}
                  helperText={errors?.kit?.message}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  type="text"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '15px' }}>
                <ReactSelect
                  onInputChange={handleEntersCourses}
                  placeholder={Courses}
                  value={Courses}
                  options={optionCourses}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValueCourses(e)}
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
