import PropTypes from 'prop-types';
import ReactSelect from 'react-select';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Stack,
  Alert,
  Dialog,
  Select,
  MenuItem,
  TextField,
  InputLabel,
  DialogTitle,
  FormControl,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { colors } from 'src/theme/colors';
// components
import { getAllCountry } from 'src/server/api/country';
import { getAllCourses } from 'src/server/api/courses';
import { createSaleItem } from 'src/server/api/saleItem';
import { getAllPartnerType } from 'src/server/api/partnerType';

import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateSaleItemDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function CreateSaleItemDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();

  const { loading, error, countryList, partnerTypesList, courseList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    error: state.partnerType.error,
    countryList: state.country.country,
    partnerTypesList: state.partnerType.partnerType,
    courseList: state.Course.courses,
  }));

  console.log(countryList);
  const [imagesPreview, setImagesPreview] = useState([]);
  // country
  const [country, setCountry] = useState('Search Country');
  const [selectedCountryId, setSelectedCountryId] = useState();
  const [countrySearchText, setCountrySearchText] = useState('');
  // partner type
  const [partnerType, setPartnerType] = useState('Search Partner Type');
  const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
  // Courses
  const [Courses, setCourses] = useState('Search Courses ');
  const [selectedCoursesId, setSelectedCoursesId] = useState();
  const [coursesSearchText, setCoursesSearchText] = useState('');

  // useEffect(() => {
  //   const credentials = {
  //     search: countrySearchText,
  //     dispatch,
  //   };
  //   dispatch(getAllSession(credentials));
  // }, [countrySearchText, dispatch]);
  console.log(selectedCountryId);
  function handlerFinalValueCountry(event) {
    setCountry(event.label);
    setSelectedCountryId(event.value);
  }
  const optionSession = [
    {
      options: (countryList?.countries || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersCountry = (textEntered) => {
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
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {},
  });

  const handleClose = () => {
    setOpen(false);
  };

  const handleClear = () => {
    reset();
  };

  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        ...formData,
        type: formData.type,
        country: selectedCountryId,
        course: selectedCoursesId,
        partner_type: selectedPartnerTypeId,
        // price: parseInt(formData?.price, 10),
        // offer_price: parseInt(formData?.offer_price, 10),
        // tax_percentage: parseInt(formData?.tax_percentage, 10),
        // tax_amount: parseInt(formData?.tax_amount, 10),
        // commission_percentage: parseInt(formData?.commission_percentage, 10),
        sale_item_images: imagesPreview,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    dispatch(createSaleItem(credentials));
  };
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
  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerTypeSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);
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
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">Create Sale Item</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column" spacing={2}>
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>
              <Stack spacing={2} direction="row">
                {/* <TextField
                  required
                  name="country"
                  label="Country"
                  {...register('country', {
                    required: { value: true, message: 'country is required' },
                  })}
                  error={!!errors.country}
                  helperText={errors?.country?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                /> */}
                <ReactSelect
                  onInputChange={handleEntersCountry}
                  placeholder={country}
                  value={country}
                  options={optionSession}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValueCountry(e)}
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

              <Stack spacing={2} direction="row">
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
              <Stack spacing={2} direction="row">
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
              <Stack spacing={2} direction="row">
                <TextField
                  name="title"
                  label="Title"
                  {...register('title', {
                    required: {
                      value: false,
                      message: 'title is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.title}
                  helperText={errors?.title?.message}
                  size="small"
                  type="text"
                />
                <TextField
                  name="description"
                  label="Description "
                  {...register('description', {
                    required: {
                      value: false,
                      message: 'description is required',
                    },
                    // required: { value: false, message: 'Phone is required' },
                    // maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                    // minLength: { value: 9, message: 'Phone number must be 9 characters' },
                  })}
                  error={!!errors.description}
                  helperText={errors?.description?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                />
              </Stack>
              <Stack spacing={2} direction="row">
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
              {/* <Stack spacing={2} direction={'row'}>
                <TextField
                  name="price"
                  label="Price"
                  {...register('price', {
                    required: {
                      value: false,
                      message: 'price  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.price}
                  helperText={errors?.price?.message}
                  size="small"
                  type="number"
                />
                <TextField
                  name="offer_price"
                  label="Offer Price"
                  {...register('offer_price', {
                    required: {
                      value: false,
                      message: 'Offer Price  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.offer_price}
                  helperText={errors?.offer_price?.message}
                  size="small"
                  type="number"
                />
              </Stack>
              <Stack spacing={2} direction={'row'}>
                <TextField
                  name="tax_percentage"
                  label="Tax Percentage"
                  {...register('tax_percentage', {
                    required: {
                      value: false,
                      message: 'Tax Percentage  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.tax_percentage}
                  helperText={errors?.tax_percentage?.message}
                  size="small"
                  type="number"
                />
                <TextField
                  name="tax_amount"
                  label="Tax Amount"
                  {...register('tax_amount', {
                    required: {
                      value: false,
                      message: 'Tax Amount  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.tax_amount}
                  helperText={errors?.tax_amount?.message}
                  size="small"
                  type="number"
                />
              </Stack>
              <Stack spacing={2} direction={'row'}>
                <TextField
                  name="commission_percentage"
                  label="Commission Percentage"
                  {...register('commission_percentage', {
                    required: {
                      value: false,
                      message: 'Commission Percentage  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.commission_percentage}
                  helperText={errors?.commission_percentage?.message}
                  size="small"
                  type="number"
                />
                <TextField
                  name="link"
                  label="Link"
                  {...register('link', {
                    required: {
                      value: false,
                      message: 'Link  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.link}
                  helperText={errors?.link?.message}
                  size="small"
                  type="text"
                />
              </Stack> */}
              <Stack spacing={2} direction="row">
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
              <Stack spacing={2} direction="row">
                <TextField
                  name="kit"
                  label="Kit"
                  {...register('kit', {
                    required: {
                      value: false,
                      message: 'kit  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.kit}
                  helperText={errors?.kit?.message}
                  size="small"
                  type="text"
                />
              </Stack>
              <DialogActions>
                <Button autoFocus onClick={handleClose}>
                  Cancel
                </Button>
                <LoadingButton
                  sx={{
                    backgroundColor: colors.green,
                    color: 'white',
                    padding: '5px 20px',
                  }}
                  size="small"
                  type="submit"
                  variant="contained"
                  color="info"
                  loading={loading}
                  autoFocus
                >
                  Create
                </LoadingButton>
              </DialogActions>
            </Stack>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
