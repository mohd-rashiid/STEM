import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Box, MenuItem, TextField, Autocomplete } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useResponsive } from 'src/hooks/use-responsive';
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllTaluk } from 'src/server/api/taluk';
import { getAllCountries } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { getAllPartner, updatePartnerDetails } from 'src/server/api/partner';

import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';
import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function UpdatePartnerProfileEditForm({ setCurrentTab }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { role } = useGetRoles();

  const mdUp = useResponsive('up', 'md');

  const {
    partnerDetails,
    partnerTypesList,
    loading,
    stateList,
    districtList,
    partnersList,
    partnerData,
    talukList,
    countryList,
  } = useSelector((state) => ({
    partnerDetails: state.partner.partnerDetails,
    loading: state.partner.loading,
    partnerTypesList: state.partnerType.partnerType,
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
    partnersList: state.partner.partner,
    partnerData: state.partner.profile?.findPartner,
    talukList: state.taluk.taluk,
  }));

  const [searchCountryText] = useState('');
  const [selectedCountryId, setSelectedCountryId] = useState('');
  const [selectedCountry, setSelectedCountry] = useState({
    label: '',
    value: '',
  });
  const [searchValueState, setSearchValueSate] = useState('');
  const [selectedStateId, setSelectedStateId] = useState({
    label: '',
    value: '',
  });
  const [searchValueDistrict, setSearchValueDistrict] = useState('');
  const [selectedDistrictId, setSelectedDistrictId] = useState({
    label: '',
    value: '',
  });

  const [selectedTaluk, setSelectedTaluk] = useState({
    label: '',
    value: '',
  });
  const [searchTextTaluk, setSearchvalueTaluk] = useState('');

  const [selectedPartner, setSelectedPartner] = useState({
    label: '',
    value: '',
  });
  const [searchValue, setSearchValue] = useState('');

  const [partnerSearchText, setPartnerSearchText] = useState('');

  const UAE_COUNTRY_ID = partnerDetails?.country?._id === '660f7c95ca0f7e05752a3820';

  // partner type
  // const defaultPartnerType = useMemo(
  //   () => ({
  //     label: partnerDetails?.partner_type?.title || '',
  //     value: partnerDetails?.partner_type?._id || '',
  //   }),
  //   [partnerDetails]
  // );

  const [searchPartnerTypeText, setSearchPartnerTypeText] = useState('');
  const [selectedPartnerType, setSelectedPartnerType] = useState({
    label: '',
    value: '',
  });

  const [selectedCode, setSelectedCode] = useState('91');

  const handlePhoneInputChange = (value, inputName) => {
    const country_code = getCountryCallingCode(value);
    setSelectedCode(country_code);
  };

  const headPartnerType = partnerTypesList?.partnerTypes?.find(
    (item) => item?._id === selectedPartnerType?.value
  );

  useEffect(() => {
    setSelectedPartnerType({
      label: partnerDetails?.partner_type?.title || '',
      value: partnerDetails?.partner_type?._id || '',
    });
  }, [partnerDetails]);

  useEffect(() => {
    const credentials = {
      page: 1,
      limit: 10,
      search: searchPartnerTypeText,
      country: partnerDetails?.country?._id,
      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerDetails?.country?._id, searchPartnerTypeText]);

  const optionPartnerType = [
    ...(partnerTypesList?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handlePartnerTypeAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };

  const defaultCountry = useMemo(() => {
    if (!partnerDetails?.other_country) {
      return {
        label: partnerDetails?.country?.name || '',
        value: partnerDetails?.country?._id || '',
      };
    }
    return {
      label: 'Other',
      value: '',
    };
  }, [partnerDetails]);

  const defaultState = useMemo(
    () => ({
      label: partnerDetails?.address?.state?.name || '',
      value: partnerDetails?.address?.state?._id || '',
    }),
    [partnerDetails]
  );

  const defaultDistrict = useMemo(
    () => ({
      label: partnerDetails?.address?.district?.name || '',
      value: partnerDetails?.address?.district?._id || '',
    }),
    [partnerDetails]
  );

  const defaultTaluk = useMemo(
    () => ({
      label: partnerDetails?.address?.taluk?.name || '',
      value: partnerDetails?.address?.taluk?._id || '',
    }),
    [partnerDetails]
  );

  useEffect(() => {
    setSelectedCountryId({
      label: partnerDetails?.country?.name || '',
      value: partnerDetails?.country?._id || '',
    });
    setSelectedStateId({
      label: partnerDetails?.address?.state?.name || '',
      value: partnerDetails?.address?.state?._id || '',
    });
    setSelectedDistrictId({
      label: partnerDetails?.address?.district?.name || '',
      value: partnerDetails?.address?.district?._id || '',
    });
    setSelectedTaluk({
      label: partnerDetails?.address?.taluk?.name || '',
      value: partnerDetails?.address?.taluk?._id || '',
    });
    setSelectedPartner({
      label: partnerDetails?.head_partner?.name || '',
      value: partnerDetails?.head_partner?._id || '',
    });
  }, [partnerDetails]);

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedStateId({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrictId({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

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
      countryId: selectedCountryId?.value,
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
      stateId: selectedStateId?.value,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedStateId?.value]);

  const NewJobSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.string().required('Phone required'),
    qualification: Yup.string(),
    partner_type: Yup.object(),
    partner_looking_area: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
      pincode: Yup.number().required('Pincode is required'),
      state: Yup.object(),
      district: Yup.object(),
      taluk: Yup.object(),
    }),
  });

  const countryCode = partnerDetails?.countryCode || '91';
  const phone = `+${countryCode}${partnerDetails?.phone?.replace(/\s+/g, '')}` || '';

  const defaultValues = useMemo(
    () => ({
      name: partnerDetails?.name || '',
      phone,
      qualification: partnerDetails?.qualification || '',
      address: {
        address_line1: partnerDetails?.address?.address_line1,
        address_line2: partnerDetails?.address?.address_line2,
        pincode: partnerDetails?.address?.pincode,
        state: defaultState || null,
        district: defaultDistrict || null,
        taluk: defaultTaluk || null,
      },
      partner_type: partnerDetails?.partner_type !== null ? selectedPartnerType : {},
      // type: partnerDetails?.type === 'country_head' ? 'Partner' : partnerDetails?.type || '',
      type: partnerDetails?.type,
      country: defaultCountry || {},
      partner_looking_area: partnerDetails?.partner_looking_area,
    }),
    [
      partnerDetails?.name,
      partnerDetails?.qualification,
      partnerDetails?.address?.address_line1,
      partnerDetails?.address?.address_line2,
      partnerDetails?.address?.pincode,
      partnerDetails?.partner_type,
      partnerDetails?.type,
      partnerDetails?.partner_looking_area,
      phone,
      defaultState,
      defaultDistrict,
      defaultTaluk,
      selectedPartnerType,
      defaultCountry,
    ]
  );

  const methods = useForm({
    resolver: yupResolver(NewJobSchema),
    defaultValues,
  });

  const {
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const type = watch('type');

  const typeValue = type === 'affiliate' ? '' : type;

  // useEffect(() => {
  //   if (partnerDetails) {
  //     reset(defaultValues);
  //   }
  // }, [partnerDetails, defaultValues, reset, setValue, selectedPartnerType]);

  const onSubmit = handleSubmit(async (data) => {
    const partnerId = partnerDetails?._id;
    const modifiedData = {
      ...data,
      address: {
        ...data.address,
        state: selectedCountryId?.label === 'Other' ? null : selectedStateId?.value || null,
        district: selectedCountryId?.label === 'Other' ? null : selectedDistrictId?.value || null,
        taluk: selectedCountryId?.label === 'Other' ? null : selectedTaluk?.value || null,
        other_state: selectedCountryId?.label !== 'Other' ? '' : data?.address?.other_state,
        other_district: selectedCountryId?.label !== 'Other' ? '' : data?.address?.other_district,
      },
      phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
      country_code: selectedCode,
      country: selectedCountry?.value || data?.country?.value || null,
      other_country: selectedCountryId?.value ? '' : data?.other_country,
      head_partner: selectedPartner?.value || null,
      partner_type: (type !== 'affiliate' && selectedPartnerType?.value) || null,
      type:
        role === 'partner' && partnerDetails?.type === 'country_head'
          ? partnerDetails?.type
          : data?.type,
    };

    const credentials = {
      state: modifiedData,
      partnerId,
      dispatch,
      router,
      tabChange: setCurrentTab('profile'),
    };
    // console.log("credentials", credentials);

    console.log('formDats', modifiedData);

    dispatch(updatePartnerDetails(credentials));
  });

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

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedPartner({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };
  const optionPartner = [
    // {
    //   label: 'Direct under me',
    //   value: partnerData?._id,
    // },
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  if (role === 'partner') {
    optionPartner.unshift({
      label: 'Direct under me',
      value: partnerData?._id,
    });
  }

  // const handleEntersPartner = (textEntered) => {
  //   setPartnerSearchText(textEntered);
  // };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: partnerSearchText,
      dispatch,
      limit: 10,
      type: '',
      partner_type: headPartnerType?.head_partner_type?._id || '',
      // partner_type: selectedPartnerType?.value,
      country: partnerDetails?.country?._id,
    };
    dispatch(getAllPartner(credentials));
  }, [
    dispatch,
    partnerSearchText,
    role,
    selectedPartnerType.value,
    type,
    partnerDetails?.country?._id,
    headPartnerType?.head_partner_type?._id,
    typeValue,
  ]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchTextTaluk,
      dispatch,
      limit: 10,
      district: selectedDistrictId?.value,
    };
    dispatch(getAllTaluk(credentials));
  }, [dispatch, searchTextTaluk, selectedDistrictId?.value]);

  const handleAutocompleteChangeTaluk = (_, newValue) => {
    setSelectedTaluk({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };
  const handleTextFieldChangeTaluk = (event) => {
    setSearchvalueTaluk(event.target.value);
  };

  const optionTaluk = [
    ...(talukList?.taluks || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  console.log(selectedCountry);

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
            <Stack direction="row" spacing={2}>
              <RHFTextField name="name" required label="Name" />
              {role === 'partner' && partnerDetails?.type === 'country_head' ? (
                <TextField disabled name="type" label="Type" defaultValue="Partner" />
              ) : (
                <RHFSelect name="type" label="Type">
                  <MenuItem value="affiliate">Company Promoter</MenuItem>
                  <MenuItem value="franchise">Learning Center</MenuItem>
                  {role === 'super_admin' && <MenuItem value="country_head">Partner</MenuItem>}
                  <MenuItem value="sub_head">Sub Partner</MenuItem>
                </RHFSelect>
              )}
            </Stack>
            <Stack direction="row" spacing={2}>
              {type && (type === 'sub_head' || type === 'country_head') && (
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
                  onChange={handlePartnerTypeAutocompleteChange}
                  value={selectedPartnerType}
                  // defaultValue={
                  //   selectedPartnerType?.value
                  //     ? selectedPartnerType
                  //     : {
                  //         label: 'select partner type...',
                  //         value: '',
                  //       }
                  // }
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
              {(type === 'affiliate' || type === 'sub_head') && (
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: '100%' }}
                  options={optionPartner}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  value={selectedPartner}
                  onChange={handlePartnerAutocompleteChange}
                  // defaultValue={
                  //   selectedPartnerType?.value
                  //     ? selectedPartnerType
                  //     : {
                  //         label: 'select partner type...',
                  //         value: '',
                  //       }
                  // }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Head Partner"
                      name="head_partner"
                      onChange={(e) => setPartnerSearchText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                    />
                  )}
                />
              )}
            </Stack>
            <Stack direction="row" spacing={2}>
              {/* <RHFTextField name="phone" required label="Phone" /> */}
              <RHFPhoneInput
                name="phone"
                label="Phone"
                placeholder="Enter Phone"
                setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
                required
              />
              <RHFTextField name="qualification" label="Qualification" />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                name="partner_looking_area"
                type="text"
                placeholder="Partner Looking For"
                label="Looking For"
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const optionCountry = [
    { label: 'Other', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValue,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchValue]);

  const handleAutocompleteChange = (_, newValue) => {
    setSelectedCountry({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };

  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
  };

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
              <RHFTextField
                name="address.address_line1"
                placeholder="Address Line 1"
                type="textarea"
                required
                label="Address Line 1"
              />
            </Stack>
            <Stack spacing={1.5}>
              <RHFTextField
                name="address.address_line2"
                type="textarea"
                placeholder="Address Line 2"
                label="Address Line 2"
              />
            </Stack>

            <Stack direction="row" spacing={2}>
              <RHFTextField
                required
                name="address.pincode"
                label="Pincode"
                type="number"
                placeholder="Pincode"
                sx={{ width: '50%' }}
              />
              {partnerDetails?.country?.name || partnerDetails?.other_country ? (
                <TextField
                  name="country"
                  label="Country"
                  value={partnerDetails?.country?.name || partnerDetails?.other_country || ''}
                  sx={{ width: '50%' }}
                  disabled
                />
              ) : (
                <Autocomplete
                  id="country-select-demo"
                  options={optionCountry}
                  autoHighlight
                  value={selectedCountry}
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChange}
                  sx={{ width: '50%' }}
                  renderOption={(props, option) => (
                    <Box component="li" {...props}>
                      {option.label}
                    </Box>
                  )}
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Country"
                      // required={!otherCountry}
                      name="country"
                      value={selectedCountry}
                      onChange={handleTextFieldChange}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                    />
                  )}
                />
              )}
            </Stack>
            <Stack spacing={2}>
              <Stack direction="row" spacing={2}>
                {selectedCountryId?.value || selectedCountry?.value ? (
                  <Autocomplete
                    id="state-select-demo"
                    sx={{ width: '34%' }}
                    options={optionState}
                    autoHighlight
                    onChange={handleAutocompleteChangeState}
                    getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    value={selectedStateId}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="State/Emirates/Province"
                        required={selectedCountryId?.value && !UAE_COUNTRY_ID}
                        name="state"
                        onChange={(e) => setSearchValueSate(e.target.value)}
                        inputProps={{
                          ...params.inputProps,
                        }}
                      />
                    )}
                  />
                ) : (
                  ''
                )}
                {!UAE_COUNTRY_ID && selectedStateId?.value && (
                  <Autocomplete
                    id="district-select-demo"
                    sx={{ width: '33%' }}
                    options={optionDistrict}
                    autoHighlight
                    onChange={handleAutocompleteChangeDistrict}
                    getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    value={selectedDistrictId}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="District"
                        required={selectedCountryId?.value && !UAE_COUNTRY_ID}
                        name="district"
                        onChange={(e) => setSearchValueDistrict(e.target.value)}
                        inputProps={{
                          ...params.inputProps,
                        }}
                      />
                    )}
                  />
                )}

                {selectedDistrictId?.value && (
                  <Autocomplete
                    id="taluk-select-demo"
                    sx={{ width: '33%' }}
                    options={optionTaluk}
                    autoHighlight
                    onChange={handleAutocompleteChangeTaluk}
                    getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    value={selectedTaluk}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Taluk"
                        required={selectedCountryId?.value && !UAE_COUNTRY_ID}
                        name="taluk"
                        onChange={(e) => handleTextFieldChangeTaluk(e.target.value)}
                        inputProps={{
                          ...params.inputProps,
                        }}
                      />
                    )}
                  />
                )}
              </Stack>

              {!selectedCountryId?.label === 'Other' && (
                <RHFTextField
                  name="address.other_state"
                  label="Other State/Emirates/Province"
                  type="text"
                />
              )}
              {!selectedCountryId?.label === 'Other' && (
                <RHFTextField name="address.other_district" label="Other District" type="text" />
              )}
            </Stack>
            {/* <Stack direction="row" spacing={2}>
              {selectedStateId?.label === 'Other' && (
                <RHFTextField name="address.other_state" label="Other State" type="text" />
              )}
              {(selectedStateId?.label === 'Other' || selectedDistrictId?.label === 'Other') && (
                <RHFTextField name="address.other_district" label="Other District" type="text" />
              )}
            </Stack> */}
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
