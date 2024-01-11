import PropTypes from 'prop-types';
import ReactSelect from 'react-select';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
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
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

// components
import { colors } from 'src/theme/colors';
import { getAllSchool } from 'src/server/api/school';
import { clearEnquiryError } from 'src/server/store/enquiry';
import { createSchoolUser, updateSchoolUserDetails } from 'src/server/api/schoolUser';

CreateSchoolUserDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenSchoolUserId: PropTypes.func,

  isUpdate: PropTypes.object,
};

export default function CreateSchoolUserDialog({ open, setOpen, isUpdate, setOpenSchoolUserId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  // school
  const [school, setSchool] = useState('Search school ');
  const [selectedSchoolId, setSelectedSchoolId] = useState();
  const [schoolSearchText, setSchoolSearchText] = useState('');

  const handleClose = () => {
    setOpen(false);
    setOpenSchoolUserId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();

  const { loading, error, schoolList } = useSelector((state) => ({
    loading: state.country.loading,
    schoolList: state.school.school,
    error: state.country.error,
  }));

  const initial = {
    password: '',
    otp: '',
    email: '',
    name: '',
    phone: '',
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: initial,
  });

  // const [status, setStatus] = useState('new');
  // const statusOptions = [
  //   { label: 'New', value: 'new' },
  //   { label: 'Opened', value: 'opened' },
  //   { label: 'Closed', value: 'closed' },
  // ];

  // const handleStatusChange = (event) => {
  //   setStatus(event.target.value);
  // };

  useEffect(() => {
    if (isUpdate?._id) {
      // setStatus(isUpdate?.status);
      setSchool(isUpdate?.school?.name);
    }
  }, [isUpdate]);

  // useEffect(() => {
  //   setFlagImagePreview([{ public_id: isUpdate?.flag_image?.public_id, url: isUpdate?.flag_image?.url }] ?? []);
  // }, [isUpdate]);

  const handleClear = () => {
    reset(initial);
  };
  useEffect(() => {
    if (isUpdate?._id) {
      reset({
        password: isUpdate?.password,
        otp: isUpdate?.otp,
        email: isUpdate?.email,
        name: isUpdate?.name,
        phone: isUpdate?.phone,
      });
    } else {
      reset({
        password: '',
        otp: '',
        email: '',
        name: '',
        phone: '',
      });
    }
  }, [reset, isUpdate]);

  console.log(isUpdate);

  const onSubmit = async (formData, e) => {
    console.log(formData);
    e?.preventDefault();
    // const credentials = {
    //   state: formData,
    //   dispatch,
    //   handleClose,
    // };
    const credentialsCreate = {
      state: {
        ...formData,
        school: selectedSchoolId,
        //  otp: parseInt(formData?.otp)
      },
      dispatch,
      handleClose,
      handleClear,
      // Other create-specific properties...
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...formData,
          school: selectedSchoolId || isUpdate?.school?._id,
          otp: (formData?.otp || isUpdate.otp).toString(),
          //  flag_image: imagesPreview.length > 0 ? imagesPreview[0] : null
        },
        schoolUserId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
        // Other update-specific properties...
      };

      dispatch(updateSchoolUserDetails(credentialsUpdate));
    } else {
      delete credentialsCreate.state.status;
      dispatch(createSchoolUser(credentialsCreate));
    }
  };
  console.log(isUpdate?.school?._id);
  console.log(`'${isUpdate?.otp}'`);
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
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update School User' : 'Create School User'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column">
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>

              <Stack
                spacing={2}
                direction="row"
                sx={{ marginBottom: '1rem', flexDirection: 'column' }}
              >
                <Typography
                  gutterBottom
                  sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                >
                  Select School
                </Typography>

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
              <Stack spacing={2} direction="row" sx={{ marginBottom: '1rem' }}>
                <TextField
                  required
                  name="name"
                  label="Name"
                  {...register('name', {
                    required: {
                      value: false,
                      message: 'name is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.name}
                  helperText={errors?.name?.message}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  type="text"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '1rem' }}>
                <TextField
                  required
                  name="phone"
                  label="phone"
                  {...register('phone', {
                    // required: {
                    //   value: false,
                    //   message: 'Phone is required',
                    // },
                    required: { value: false, message: 'Phone is required' },
                    maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                    minLength: { value: 9, message: 'Phone number must be 9 characters' },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.phone}
                  helperText={errors?.phone?.message}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  type="number"
                />
                <TextField
                  name="password"
                  required
                  label="Password"
                  {...register('password', {
                    required: { value: true, message: 'Password is required' },
                  })}
                  error={!!errors.password}
                  helperText={errors?.password?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '1rem' }}>
                <TextField
                  required
                  name="otp"
                  label="Otp"
                  {...register('otp', {
                    required: { value: false, message: 'Otp is required' },
                  })}
                  error={!!errors.otp}
                  helperText={errors?.otp?.message}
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

              <DialogActions sx={{ mt: 2 }}>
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
                  {isUpdate?._id ? 'Update ' : 'Create '}
                </LoadingButton>
              </DialogActions>
            </Stack>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
