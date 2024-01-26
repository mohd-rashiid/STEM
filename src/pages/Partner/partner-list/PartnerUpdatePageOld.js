import PropTypes from 'prop-types';
import ReactSelect from 'react-select';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import { LoadingButton } from '@mui/lab';
import Typography from '@mui/material/Typography';
// import { KeyboardBackspace } from '@mui/icons-material';
// @mui
import { Box, Card, Grid, Stack, Alert, TextField } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { colors } from 'src/theme/colors';
import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllCountry } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllPartner, getPartnerDetails, updatePartnerDetails } from 'src/server/api/partner';

// components

export default function PartnerDetailsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { loading, error, partnerDetails, countryList, partnersList, partnerTypesList } =
    useSelector((state) => ({
      loading: state.partnerType.loading,
      partnerDetails: state.partner.partnerDetails,
      error: state.partnerType.error,
      countryList: state.country.country,
      partnerTypesList: state.partnerType.partnerType,
      partnersList: state.partner.partner,
    }));
  const Id = location.state;

  const [isActive, setIsActive] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const [isSaved, setIsSaved] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Search Country');
  const [selectedCountryId, setSelectedCountryId] = useState();
  const [countrySearchText, setCountrySearchText] = useState('');

  const [partnerType, setPartnerType] = useState(' Partner Type');
  const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

  const [partner, setPartner] = useState('Search Partner ');
  const [selectedPartnerId, setSelectedPartnerId] = useState();
  const [partnerSearchText, setPartnerSearchText] = useState('');

  useEffect(() => {
    const credentials = {
      partnerId: Id,
      dispatch,
    };
    dispatch(getPartnerDetails(credentials));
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
      country: selectedCountry,
      partner_type: selectedPartnerTypeId,
      description: '',
      head_partner_type: partner,
      title: '',
      type: '',
    },
  });

  useEffect(() => {
    setSelectedCountry(partnerDetails?.country?.name);
    setIsActive(partnerDetails?.is_active);
    setIsDeleted(partnerDetails?.is_deleted);
    setPartnerType(partnerDetails?.partner_type?.title);
    setPartner(partnerDetails?.head_partner?.name);
  }, [partnerDetails]);

  useEffect(() => {
    reset({
      // head_partner: partnerDetails?.head_partner,
      name: partnerDetails?.name,
      phone: partnerDetails?.phone,
      email: partnerDetails?.email,
      qualification: partnerDetails?.qualification,
      partner_code: partnerDetails?.partner_code,
      addressLine1: partnerDetails?.address?.addressLine1,
      addressLine2: partnerDetails?.address?.addressLine2,
      district: partnerDetails?.address?.district,
      pincode: partnerDetails?.address?.pincode,
      state: partnerDetails?.address?.state,
      country: partnerDetails?.address?.country,
    });
  }, [partnerDetails, reset]);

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

  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        ...partnerDetails,
        type: formData.affiliateType,
        head_partner: selectedPartnerId,
        name: formData?.name,
        phone: formData?.phone,
        email: formData?.email,
        address: {
          addressLine1: formData?.addressLine1,
          addressLine2: formData?.addressLine2,
          pincode: formData?.pincode,
          district: formData?.district,
          country: formData?.country,
          state: formData?.state,
        },
        qualification: formData?.qualification,
        partner_code: formData?.partner_code,
        partner_type: selectedPartnerTypeId,
        is_active: isActive,
        is_deleted: isDeleted,
        country: selectedCountryId,
      },
      dispatch,
      partnerId: partnerDetails?._id,
      navigate: isSaved === true ? navigate(paths.dashboard.partner) : '',
    };
    dispatch(updatePartnerDetails(credentials));
  };

  function handlerFinalValueSession(event) {
    setSelectedCountry(event.label);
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

  const handleEntersSession = (textEntered) => {
    setCountrySearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: countrySearchText,
      dispatch,
      limit: '',
    };
    dispatch(getAllCountry(credentials));
  }, [countrySearchText, dispatch]);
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

  return (
    <>
      <MetaHelmet title="partner" />
      <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
        <Stack
          sx={{
            width: '100%',
            mb: 2,
            mt: '1rem',
            flexDirection: { xs: 'column', md: 'row-reverse' },
          }}
          alignSelf="center"
          justifyContent="space-between"
          className="single-view-taps"
        >
          <Card sx={{ width: '100%', p: 3 }}>
            <Stack>
              <Typography
                variant="p"
                gutterBottom
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItem: 'center',
                  fontWeight: '700',
                  // textDecoration: 'underLine',
                }}
              >
                Edit Details
              </Typography>
            </Stack>
            <Stack>
              <Typography variant="p" gutterBottom sx={{ fontWeight: '800', marginTop: '1rem' }}>
                Partner:
              </Typography>
            </Stack>
            <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
              {error.message && <Alert severity="error">{error?.message}</Alert>}
            </Stack>

            <Stack sx={{ marginBottom: '2rem', display: 'flex', flexDirection: 'row' }}>
              <Grid
                sm={6}
                spacing={2}
                direction="row"
                sx={{ flexDirection: 'column', marginRight: '2px' }}
              >
                <Typography
                  gutterBottom
                  sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '' }}
                >
                  Select Country
                </Typography>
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
                    container: (base) => ({
                      ...base,
                      width: '100%',
                      marginBottom: '10px',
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
              </Grid>
              <Grid
                sm={6}
                spacing={2}
                direction="row"
                sx={{ flexDirection: 'column', marginLeft: '2px' }}
              >
                <Typography
                  gutterBottom
                  sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                >
                  Select Partner Type
                </Typography>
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
              </Grid>
            </Stack>
            {/* <Grid spacing={2} lg={6} direction="row">
              <FormControl fullWidth className="custom-select-ui">
                <InputLabel sx={{ fontSize: '13px' }}>Type</InputLabel>
                <Controller
                  name="affiliateType"
                  control={control}
                  defaultValue={partnerDetails?.type || ''}
                  rules={{ required: 'Affiliate Type is required' }}
                  render={({ field }) => (
                    <Select
                      {...field}
                      label="Affiliate Type"
                      value={partnerDetails?.type || ''}
                      error={!!errors.affiliateType}
                      helperText={errors?.affiliateType?.message}
                      sx={{ width: '100%' }}
                    >
                      <MenuItem value="affiliate">Affiliate</MenuItem>
                      <MenuItem value="franchise">Franchise</MenuItem>
                      <MenuItem value="country_head">Country Head</MenuItem>
                    </Select>
                  )}
                />
              </FormControl>
            </Grid> */}
            <Stack
              spacing={2}
              direction="row"
              sx={{ marginBottom: '1rem', flexDirection: 'column' }}
            >
              <Typography
                gutterBottom
                sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
              >
                Select Head Partner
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
                  container: (base) => ({ ...base, width: '100%', marginLeft: '0px !important' }),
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
            {/* <Stack spacing={2} direction="row" sx={{ marginBottom: '1.5rem' }}>
              <TextField
                required
                name="partner_code"
                label="Partner Code"
                {...register('partner_code', {
                  required: { value: false, message: 'Partner Code is required' },
                })}
                error={!!errors.partner_code}
                helperText={errors?.partner_code?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                type="text"
                InputLabelProps={{ shrink: true }}
              />
            </Stack> */}
            {/* //second section */}
            <Stack>
              <Typography
                variant="p"
                gutterBottom
                sx={{ fontWeight: '800', marginTop: '.5rem', marginBottom: '1rem' }}
              >
                Profile:
              </Typography>
            </Stack>
            <Stack spacing={2} direction="row" sx={{ marginBottom: '1.5rem' }}>
              <TextField
                required
                name="name"
                label="Name "
                {...register('name', {
                  required: { value: false, message: 'Name  is required' },
                })}
                error={!!errors.name}
                helperText={errors?.name?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                type="text"
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                required
                name="qualification"
                label="Qualification"
                {...register('qualification', {
                  required: {
                    value: false,
                    message: 'Qualification is required',
                  },
                })}
                sx={{ width: '100%', mb: 2 }}
                error={!!errors?.qualification}
                helperText={errors?.qualification?.message}
                size="small"
                InputLabelProps={{ shrink: true }}
                type="text"
              />
            </Stack>
            <Stack spacing={2} direction="row" sx={{ marginBottom: '1.5rem' }}>
              <TextField
                required
                name="phone"
                label="Phone"
                {...register('phone', {
                  // required: { value: false, message: 'head Partner Type is required' },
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
              <TextField
                required
                name="email"
                label="Email"
                {...register('email', {
                  required: { value: false, message: 'Email is required' },
                })}
                error={!!errors.email}
                helperText={errors?.email?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                type="email"
                InputLabelProps={{ shrink: true }}
              />
            </Stack>

            {/* third section */}
            <Stack>
              <Typography
                variant="p"
                gutterBottom
                sx={{ fontWeight: '800', marginTop: '.5rem', marginBottom: '1rem' }}
              >
                Address:
              </Typography>
            </Stack>
            <Stack spacing={2} direction="row" sx={{ marginBottom: '1.5rem' }}>
              <TextField
                required
                name="addressLine1"
                label="Address Line1"
                {...register('addressLine1', {
                  required: { value: false, message: 'Address Line1 is required' },
                })}
                error={!!errors.addressLine1}
                helperText={errors?.addressLine1?.message}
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
                    // padding: '16', // Remove padding
                    fontSize: '12px',
                  },
                }}
                size="small"
                type="text"
                // InputLabelProps={{ shrink: true }}
                multiline
              />
              <TextField
                required
                name="addressLine2"
                label="Address Line2"
                {...register('addressLine2', {
                  required: { value: false, message: 'Address Line2 is required' },
                })}
                error={!!errors.addressLine2}
                helperText={errors?.addressLine2?.message}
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
                type="text"
                multiline
                // InputLabelProps={{ shrink: true }}
              />
            </Stack>
            <Stack spacing={2} direction="row" sx={{ marginBottom: '1.5rem' }}>
              <TextField
                required
                name="pincode"
                label="Pin-code"
                {...register('pincode', {
                  required: {
                    value: false,
                    message: 'Pin-code is required',
                  },
                })}
                sx={{ width: '100%', mb: 2 }}
                error={!!errors?.pincode}
                helperText={errors?.pincode?.message}
                size="small"
                InputLabelProps={{ shrink: true }}
                type="number"
              />
              <TextField
                required
                name="district"
                label="District"
                {...register('district', {
                  required: { value: false, message: 'District is required' },
                })}
                error={!!errors.district}
                helperText={errors?.district?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                type="text"
                InputLabelProps={{ shrink: true }}
              />
            </Stack>
            <Stack spacing={2} direction="row" sx={{ marginBottom: '1.5rem' }}>
              <TextField
                required
                name="state"
                label="State"
                {...register('state', {
                  required: {
                    value: false,
                    message: 'State is required',
                  },
                })}
                sx={{ width: '100%', mb: 2 }}
                error={!!errors?.state}
                helperText={errors?.state?.message}
                size="small"
                InputLabelProps={{ shrink: true }}
                type="text"
              />
              <TextField
                required
                name="country"
                label="Country"
                {...register('country', {
                  required: { value: false, message: 'Country is required' },
                })}
                error={!!errors.country}
                helperText={errors?.country?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                type="text"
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
        </Stack>
      </form>
      /Users/ameenarshadnediya/Desktop/BackUp/Minimals/minimal-cra-full/src/sections/product/product-new-edit-form.jsx{' '}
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
