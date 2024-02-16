import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Alert,
  Dialog,
  Select,
  MenuItem,
  TextField,
  InputLabel,
  DialogTitle,
  FormControl,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { colors } from 'src/theme/colors';
import { createSale } from 'src/server/api/sale';
// components
import { getAllCountry } from 'src/server/api/country';
import { getAllCoursesList } from 'src/server/api/courses';
import { getAllPartnerType } from 'src/server/api/partnerType';

import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateSaleDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function CreateSaleDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();

  const { loading, error, countryList, partnerType, courseList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    error: state.partnerType.error,
    countryList: state.country.country,
    courseList: state.Course.courses,
    partnerType: state.partnerType.partnerType,
  }));

  console.log(countryList);

  const [imagesPreview, setImagesPreview] = useState([]);
  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [countrySearchText, setCountrySearchText] = useState('');

  // course
  const [courseSearchText, setCourseSearchText] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');

  // partner type
  const [selectedPartnerType, setSelectedPartnerType] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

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
        country: selectedCountry?.value,
        course: selectedCourse?.values,
        partner_type: selectedPartnerType?.value,
        price: parseInt(formData?.price, 10),
        offer_price: parseInt(formData?.offer_price, 10),
        tax_percentage: parseInt(formData?.tax_percentage, 10),
        tax_amount: parseInt(formData?.tax_amount, 10),
        commission_percentage: parseInt(formData?.commission_percentage, 10),
        sale_item_images: imagesPreview,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    dispatch(createSale(credentials));
  };

  // partner type
  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerType?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType(newValue || '');
  };

  const handleTextFieldChange = (event) => {
    setPartnerTypeSearchText(event.target.value);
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

  // course
  const optionCourse = [
    { label: 'All', value: '' },
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCourse = (e, newValue) => {
    setSelectedCourse(newValue || '');
  };

  const handleTextFieldChangeCourse = (event) => {
    setCourseSearchText(event.target.value);
  };
  useEffect(() => {
    const credentials = {
      page: 1,
      search: courseSearchText,

      limit: 10,
      school: '',
      dispatch,
    };
    dispatch(getAllCoursesList(credentials));
  }, [dispatch, courseSearchText]);

  // country
  const handleAutocompleteChangeCountry = (newValue) => {
    setSelectedCountry(newValue || '');
  };

  const optionCountry = [
    { label: 'All', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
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
                <Autocomplete
                  id="country-select-demo"
                  sx={{ width: 200 }}
                  options={optionCountry}
                  autoHighlight
                  size="small"
                  className="small-select"
                  getOptionLabel={(option) => option.label}
                  onChange={(e, v) => handleAutocompleteChangeCountry(v)}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Country"
                      onChange={handleEntersCountry}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                    />
                  )}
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
                <Autocomplete
                  id="partnerType-select-demo"
                  sx={{ width: 200 }}
                  options={optionPartnerType}
                  autoHighlight
                  size="small"
                  className="small-select"
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChange}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Partner Type"
                      onChange={handleTextFieldChange}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                    />
                  )}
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
              <Stack spacing={2} direction="row">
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
              <Stack spacing={2} direction="row">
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
              <Stack spacing={2} direction="row">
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
              </Stack>
              <Stack spacing={2} direction="row">
                <Autocomplete
                  id="course-select-demo"
                  sx={{ width: 250 }}
                  options={optionCourse}
                  autoHighlight
                  size="small"
                  className="small-select"
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChangeCourse}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Course"
                      onChange={handleTextFieldChangeCourse}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                    />
                  )}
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
