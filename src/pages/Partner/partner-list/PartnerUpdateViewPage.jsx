import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Box, TextField, Autocomplete } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useResponsive } from 'src/hooks/use-responsive';

import { getAllCountries } from 'src/server/api/country';
import { updatePartnerDetails } from 'src/server/api/partner';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function UpdatePartnerProfileEditForm({ setCurrentTab }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const mdUp = useResponsive('up', 'md');

  // const { enqueueSnackbar } = useSnackbar();

  const { partnerDetails, partnerTypesList, loading, stateList, districtList } = useSelector(
    (state) => ({
      partnerDetails: state.partner.partnerDetails,
      loading: state.partner.loading,
      partnerTypesList: state.partnerType.partnerType,
      countryList: state.country.country,
      stateList: state.address.state,
      districtList: state.address.district,
    })
  );

  const [searchPartnerTypeText, setSearchPartnerTypeText] = useState('');
  const [searchCountryText] = useState('');
  const [selectedCountryId, setSelectedCountryId] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');
  const [selectedStateId, setSelectedStateId] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  const defaultPartnertype = useMemo(
    () => ({
      label: partnerDetails?.partner_type?.title,
      value: partnerDetails?.partner_type?._id,
    }),
    [partnerDetails]
  );

  const defaultCountry = useMemo(
    () => ({
      label: partnerDetails?.country?.name,
      value: partnerDetails?.country?._id,
    }),
    [partnerDetails]
  );

  const defaultState = useMemo(
    () => ({
      label: partnerDetails?.address?.state?.name,
      value: partnerDetails?.address?.state?._id,
    }),
    [partnerDetails]
  );

  const defaultDistrict = useMemo(
    () => ({
      label: partnerDetails?.address?.district?.name,
      value: partnerDetails?.address?.district?._id,
    }),
    [partnerDetails]
  );

  useEffect(() => {
    setSelectedCountryId(partnerDetails?.country?._id);
    setSelectedStateId(partnerDetails?.district?._id);
  }, [partnerDetails]);

  useEffect(() => {
    const credentials = {
      page: 1,
      limit: 10,
      search: searchPartnerTypeText,
      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, searchPartnerTypeText]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchCountryText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchCountryText]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueState,
      limit: 10,
      dispatch,
      countryId: selectedCountryId,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, searchValueState, selectedCountryId]);

  // district
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueDistrict,
      limit: 10,
      dispatch,
      stateId: selectedStateId,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedStateId]);

  const NewJobSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.number(),
    qualification: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
      pincode: Yup.number(),
      state: Yup.object(),
      district: Yup.object(),
    }),
    partner_type: Yup.object(),
    // partner_type: Yup.object().shape({
    //   label: Yup.string,
    //   value: Yup.string,
    // }),
  });

  const defaultValues = useMemo(
    () => ({
      name: partnerDetails?.name || '',
      phone: partnerDetails?.phone || '',
      qualification: partnerDetails?.qualification || '',
      address: {
        address_line1: partnerDetails?.address?.address_line1,
        address_line2: partnerDetails?.address?.address_line2,
        pincode: partnerDetails?.address?.pincode,
        state: defaultState || {},
        district: defaultDistrict || {},
      },
      partner_type: partnerDetails?.partner_type !== null ? defaultPartnertype : {},
      country: defaultCountry || {},
    }),
    [partnerDetails, defaultPartnertype, defaultDistrict, defaultCountry, defaultState]
  );

  const methods = useForm({
    resolver: yupResolver(NewJobSchema),
    defaultValues,
  });

  const {
    reset,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (partnerDetails) {
      reset(defaultValues);
      if (partnerDetails?.partner_type !== null) {
        setValue('partner_type', defaultPartnertype);
      }
    }
  }, [partnerDetails, defaultValues, reset, setValue, defaultPartnertype]);

  const onSubmit = handleSubmit(async (data) => {
    const partnerId = partnerDetails?._id;
    const modifiedData = {
      ...data,
      address: {
        ...data.address,
        district: data?.address?.district?.value,
        state: data?.address?.state?.value,
      },
      phone: data?.phone?.toString(),
      country: data?.country?.value,
      partner_type: data?.partner_type?.value,
    };

    const credentials = {
      state: modifiedData,
      partnerId,
      dispatch,
      router,
      tabChange: setCurrentTab('profile'),
    };

    dispatch(updatePartnerDetails(credentials));
  });

  const optionPartnerType = [
    ...(partnerTypesList?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  // country
  // const optionCountry = [
  //   ...(countryList?.countries || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // sate
  const optionState = [
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  // district
  const optionDistrict = [
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  console.log(partnerDetails);

  const basicDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Partner Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Modify the details of the partner in this section
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack>
              {partnerDetails?.partner_type !== null || partnerDetails?.partner_type !== undefined ? (
                <Autocomplete
                  id="partner-type-select-demo"
                  sx={{ width: '100%' }}
                  options={optionPartnerType}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  defaultValue={defaultPartnertype}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Partner Type"
                      name="partner_type"
                      onChange={(e) => setSearchPartnerTypeText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                    />
                  )}
                />
              ) : (
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: '100%' }}
                  options={optionPartnerType}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Partner Type"
                      name="partner_type"
                      onChange={(e) => setSearchPartnerTypeText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                    />
                  )}
                />
              )}
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">name</Typography>
              <RHFTextField name="name" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Phone</Typography>
              <RHFTextField name="phone" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Qualification</Typography>
              <RHFTextField name="qualification" />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const addressDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Address
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Modify the address information if necessary.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line1</Typography>
              <RHFTextField
                name="address.address_line1"
                placeholder="Address Line 1"
                type="textarea"
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line2</Typography>

              <RHFTextField
                name="address.address_line2"
                type="textarea"
                placeholder="Address Line 2"
              />
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Pincode</Typography>

              <RHFTextField required name="address.pincode" type="number" placeholder="Pincode" />
            </Stack>

            {/* <Stack>
              <Autocomplete
                id="country-select-demo"
                sx={{ width: '100%' }}
                options={optionCountry}
                autoHighlight
                onChange={(e, v) => setSelectedCountryId(v?.value)}
                getOptionLabel={(option) => option.label}
                defaultValue={defaultCountry}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option?.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Country"
                    name="country"
                    onChange={(e) => setSearchCountryText(e.target.value)}
                    inputProps={{
                      ...params.inputProps,
                    }}
                  />
                )}
              />
            </Stack> */}

            <Stack>
              <Autocomplete
                id="state-select-demo"
                sx={{ width: '100%' }}
                options={optionState}
                autoHighlight
                onChange={(e, v) => setSelectedStateId(v?.value)}
                getOptionLabel={(option) => option.label}
                defaultValue={defaultState}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option?.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="State"
                    name="state"
                    onChange={(e) => setSearchValueSate(e.target.value)}
                    inputProps={{
                      ...params.inputProps,
                    }}
                  />
                )}
              />
            </Stack>

            <Stack>
              <Autocomplete
                id="district-select-demo"
                sx={{ width: '100%' }}
                options={optionDistrict}
                autoHighlight
                getOptionLabel={(option) => option.label}
                defaultValue={defaultDistrict}
                isOptionEqualToValue={(option, value) => option.value === value.value}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option?.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="District"
                    name="district"
                    onChange={(e) => setSearchValueDistrict(e.target.value)}
                    inputProps={{
                      ...params.inputProps,
                    }}
                  />
                )}
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderActions = (
    <>
      {mdUp && <Grid md={4} />}
      <Grid xs={12} md={8} sx={{ display: 'flex', alignItems: 'center' }}>
        <Stack sx={{ width: '100%' }} />
        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting || loading}
          sx={{ ml: 2, width: '250px' }}
        >
          Save Changes
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        {basicDetails}

        {addressDetails}

        {renderActions}
      </Grid>
    </FormProvider>
  );
}

UpdatePartnerProfileEditForm.propTypes = {
  setCurrentTab: PropTypes.func,
};
