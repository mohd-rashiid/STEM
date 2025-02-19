import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import AddIcon from '@mui/icons-material/Add';
import Badge from '@mui/icons-material/Badge';
import Grid from '@mui/material/Unstable_Grid2';
import PhoneIcon from '@mui/icons-material/Phone';
import LoadingButton from '@mui/lab/LoadingButton';
import PersonIcon from '@mui/icons-material/Person';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import { Paper, Button, TextField, IconButton, Typography, Autocomplete } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { updateStudentProfile } from 'src/server/api/auth';
import { getAllGradesPublic } from 'src/server/api/student';
import { updatePartnerProfile } from 'src/server/api/partner';
import { updateSchoolUserProfile } from 'src/server/api/schoolUser';
import { getAllbillingAddress, deleteBlillingAddress } from 'src/server/api/courses';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

import AddAddressModal from 'src/sections/lms/courses/CourseCheckout/AddAddressModal';

// ----------------------------------------------------------------------

export default function AccountGeneral() {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const { role } = useGetRoles();
  const { loading, grades, schoolUserProfile, studentProfile, partnerProfile, billingAddresses } =
    useSelector((state) => ({
      partnerProfile: state.partner.profile?.findPartner,
      loading: state.auth.loading,
      grades: state.student.grades,
      schoolUserProfile: state.schoolUser.schoolUserProfile,
      studentProfile: state.auth.profile,
      billingAddresses: state.Course.billingAddresses,
    }));
  const [gradeSearchValue, setGradeSearchValue] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');

  const [isUpdate, setIsUpdate] = useState(false);
  const [addressForEdit, setAddressEdit] = useState({});

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addresses, setAddresses] = useState([]);
  useEffect(() => {
    if (billingAddresses?.billingAddresses) {
      setAddresses(billingAddresses?.billingAddresses);
    }
  }, [billingAddresses?.billingAddresses]);
  useEffect(() => {
    dispatch(getAllbillingAddress({ dispatch }));
  }, [dispatch, isModalOpen]);

  const handleAddNewAddress = (newAddress) => {
    setAddresses([...addresses, newAddress]);
    setIsModalOpen(false);
  };
  const handleAddAddress = () => {
    setIsModalOpen(true);
    setAddressEdit({});
  };

  const handleDelete = (Id) => {
    const credentials = {
      addressId: Id,
      dispatch,
    };
    dispatch(deleteBlillingAddress(credentials));
  };

  const handleEdit = (index) => {
    setIsModalOpen(true);
    const addressEdit = addresses[index];
    setAddressEdit(addressEdit);
    setIsUpdate(true);
  };

  useEffect(() => {
    const credentials = {
      search: gradeSearchValue,
      dispatch,
    };
    dispatch(getAllGradesPublic(credentials));
  }, [dispatch, gradeSearchValue]);

  const optionGrades = [
    ...(grades?.grades || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (newValue) => {
    setSelectedGrade(newValue || '');
    methods.setValue('grade', newValue?.value || '');
  };

  const handleTextFieldChange = (event) => {
    setGradeSearchValue(event.target.value);
  };

  useEffect(() => {
    if (role === 'student' && studentProfile?.grade) {
      setSelectedGrade({
        label: studentProfile?.grade?.title || '',
        value: studentProfile?.grade?._id || '',
      });
    }
  }, [
    schoolUserProfile?.grade?.title,
    schoolUserProfile?.grade?._id,
    schoolUserProfile,
    studentProfile?.grade,
    role,
  ]);
  const UpdateUserSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().required('Email is required').email('Email must be a valid email address'),
    phone: Yup.string().required('Phone required'),
    grade: Yup.string().required('Grade is required'),
  });

  const [selectedCode, setSelectedCode] = useState('91');
  const handlePhoneInputChange = (value, inputName) => {
    const country_code = getCountryCallingCode(value);
    setSelectedCode(country_code);
  };

  const handleProfileData = () => {
    if (role === 'partner') {
      return {
        name: partnerProfile?.name,
        email: partnerProfile?.email,
        phone: partnerProfile?.phone,
        countryCode: studentProfile?.country_code || '91',
      };
    }
    if (role === 'school_user') {
      return {
        name: schoolUserProfile?.name,
        email: schoolUserProfile?.email,
        phone: schoolUserProfile?.phone,
        countryCode: studentProfile?.country_code || '91',
      };
    }
    if (role === 'student') {
      return {
        name: studentProfile?.name,
        email: studentProfile?.email,
        phone: studentProfile?.phone,
        grade: studentProfile?.grade?.title,
        countryCode: studentProfile?.country_code || '91',
      };
    }
    return '';
  };

  const name = handleProfileData()?.name || '';
  const email = handleProfileData()?.email || '';
  const phone =
    `+${handleProfileData()?.countryCode}${handleProfileData()?.phone?.replace(/\s+/g, '')}` || '';

  const defaultValues = {
    name,
    email,
    phone,
    grade: selectedGrade?.label || '',
  };

  const methods = useForm({
    resolver: yupResolver(UpdateUserSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const credentials = {
      state: {
        ...data,
        phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
        country_code: selectedCode,
        grade: selectedGrade?.value,
      },
      dispatch,
      enqueueSnackbar,
    };

    const studentCredentials = {
      state: {
        ...data,
        phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
        country_code: selectedCode,
        grade: selectedGrade?.value,
      },
      dispatch,
      enqueueSnackbar,
    };

    if (role === 'partner') {
      dispatch(updatePartnerProfile(credentials));
    } else if (role === 'student') {
      dispatch(updateStudentProfile(studentCredentials));
    } else {
      dispatch(updateSchoolUserProfile(credentials));
    }
  });

  useEffect(() => {
    reset({
      name,
      email,
      phone,
      grade: selectedGrade?.label || '',
    });
  }, [reset, name, email, phone, selectedGrade]);

  const phoneNumber = partnerProfile?.head_partner?.country_code
    ? `+${partnerProfile?.head_partner?.country_code} ${partnerProfile?.head_partner?.phone}`
    : partnerProfile?.head_partner?.phone;

  const headPartnerDetails = [
    {
      label: 'Partner ID',
      value: partnerProfile?.head_partner?.partner_code || '',
      icon: <Badge sx={{ color: '#808080' }} />,
    },
    {
      label: 'Phone',
      value: phoneNumber || '',
      icon: <PhoneIcon sx={{ color: '#808080' }} />,
    },
    {
      label: 'Email',
      value: partnerProfile?.head_partner?.email || '',
      icon: <MailOutlineIcon sx={{ color: '#808080' }} />,
    },
  ];

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid spacing={3} mb={5} alignItems="stretch">
        {/* Left side - Form Section */}
        <Grid xs={12} md={12}>
          <Card sx={{ p: 3, width: 700, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <RHFTextField name="name" label="Name" />
              {/* <RHFTextField name="phone" label="Phone Number" /> */}
              <RHFTextField disabled name="email" label="Email Address" />

              <RHFPhoneInput
                name="phone"
                label="Phone"
                placeholder="Enter Phone"
                setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
              />
              <Autocomplete
                id="grade-select"
                sx={{ width: '100%' }}
                options={optionGrades}
                autoHighlight
                value={selectedGrade}
                getOptionLabel={(option) => option.label}
                onChange={(event, newValue) => handleAutocompleteChange(newValue)}
                renderOption={(props, option) => (
                  <Box component="li" {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Grades"
                    name="grade"
                    value={selectedGrade}
                    required
                    onChange={handleTextFieldChange}
                    error={!!errors.grade}
                    helperText={errors.grade?.message}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password',
                    }}
                  />
                )}
              />
            </Box>

            <Stack spacing={3} alignItems="flex-end" sx={{ mt: 2 }}>
              <LoadingButton
                type="submit"
                sx={{ backgroundColor: '#1A447B' }}
                variant="contained"
                loading={isSubmitting || loading}
              >
                Save
              </LoadingButton>
            </Stack>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {/* Map through the addresses */}
              {addresses.map((address, index) => (
                <Grid item xs={12} sm={6} md={6} key={index}>
                  <Box
                    sx={{
                      position: 'relative',
                      width: '100%',
                      paddingTop: '90%',
                    }}
                  >
                    <Paper
                      elevation={3}
                      // sx={{
                      //   position: 'absolute',
                      //   top: 0,
                      //   left: 0,
                      //   width: '100%',
                      //   height: '80%',
                      //   padding: '1.5rem',
                      //   borderRadius: '10px',
                      //   display: 'flex',
                      //   flexDirection: 'column',
                      //   justifyContent: 'space-between',
                      //   alignItems: 'flex-start',
                      // }}
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '80%',
                        padding: '1.5rem',
                        borderRadius: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between', // Ensures buttons stick to the bottom
                      }}
                    >
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontSize: '14px' }}>
                          {address?.full_name}
                        </Typography>
                        <Typography color="gray" sx={{ fontSize: '14px' }} mt={2}>
                          +{address?.country_code} {address?.phone}
                        </Typography>
                        <Typography color="gray" sx={{ fontSize: '14px' }} mt={1.5}>
                          {address?.address}
                        </Typography>
                        <Typography color="gray" sx={{ fontSize: '14px' }}>
                          {address?.state?.name}, {address?.district?.name} - {address?.pincode}
                        </Typography>
                        <Typography color="gray" sx={{ fontSize: '14px' }}>
                          {address?.email}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <Button
                          variant="text"
                          color="error"
                          sx={{ textTransform: 'none', fontWeight: 'bold' }}
                          onClick={() => handleDelete(address?._id)}
                        >
                          Delete
                        </Button>
                        <Button
                          variant="outlined"
                          sx={{ textTransform: 'none', fontWeight: 'bold' }}
                          onClick={() => handleEdit(index)}
                        >
                          Edit
                        </Button>
                      </Box>
                    </Paper>
                  </Box>
                </Grid>
              ))}

              {/* Add new address button */}
              <Grid item xs={12} sm={6} md={6}>
                <Box
                  sx={{
                    position: 'relative',
                    width: '100%',
                    paddingTop: '80%', // Matches the address card height
                  }}
                >
                  <Paper
                    elevation={3}
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '90%',
                      borderRadius: '10px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Button
                      sx={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#1A447B',
                      }}
                      onClick={handleAddAddress}
                    >
                      <AddIcon fontSize="large" sx={{ mb: 1 }} />
                      <Typography sx={{ color: 'gray', fontWeight: 'bold' }}>
                        Add new address
                      </Typography>
                    </Button>
                  </Paper>
                </Box>
              </Grid>

              <AddAddressModal
                open={isModalOpen}
                isUpdate={isUpdate}
                email={studentProfile?.email}
                addressForEdit={addressForEdit}
                handleClose={() => setIsModalOpen(false)}
                handleAddNewAddress={handleAddNewAddress}
              />
            </Grid>
          </Card>
        </Grid>

        {role === 'partner' && partnerProfile?.head_partner && (
          <Grid xs={12} md={4}>
            <Card
              sx={{
                p: 2,
                borderRadius: 2,
                boxShadow: 2,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
            >
              <Typography variant="body2" fontWeight="bold" gutterBottom>
                Head Partner Information
              </Typography>

              <Stack direction="row" alignItems="center" spacing={2} mb={1}>
                <PersonIcon
                  sx={{
                    fontSize: 40,
                    color: '#808080',
                    background: '#A9A9A9',
                    borderRadius: '50%',
                    paddingTop: '10px',
                  }}
                />
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {partnerProfile?.head_partner?.name}
                  </Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {partnerProfile?.head_partner?.partner_type?.title || ''}
                  </Typography>
                </Box>
              </Stack>

              {headPartnerDetails.map(({ label, value, icon }) => (
                <Stack key={label} direction="row" alignItems="center" spacing={2} mb={1}>
                  <IconButton
                    sx={{
                      border: '1px solid #F1F1F1',
                      borderRadius: '4px',
                      padding: '4px',
                    }}
                  >
                    {icon}
                  </IconButton>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                      {value || '---'}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Card>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
}
