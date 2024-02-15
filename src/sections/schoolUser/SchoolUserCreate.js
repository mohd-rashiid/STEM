import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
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
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

// components
import { colors } from 'src/theme/colors';
import { getAllSchool } from 'src/server/api/school';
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

  const defaultSchool = useMemo(
    () => ({
      label: isUpdate?.school?.name,
      value: isUpdate?.school?._id,
    }),
    [isUpdate]
  );

  // school
  const [selectedSchool, setSelectedSchool] = useState(defaultSchool);
  const [schoolSearchText, setSchoolSearchText] = useState('');

  const handleClose = () => {
    setOpen(false);
    setOpenSchoolUserId({});
  };
  const dispatch = useDispatch();

  const { loading, error, schoolList } = useSelector((state) => ({
    loading: state.country.loading,
    schoolList: state.school.school,
    error: state.country.error,
  }));

  const initial = {
    school: '',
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

  const handleClear = () => {
    reset(initial);
  };
  useEffect(() => {
    if (isUpdate?._id) {
      reset({
        email: isUpdate?.email,
        name: isUpdate?.name,
        phone: isUpdate?.phone,
      });
    } else {
      reset({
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
    const credentialsCreate = {
      state: {
        ...formData,
        school: selectedSchool?.value,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...formData,
          school: selectedSchool?.value,
          otp: (formData?.otp || isUpdate.otp).toString(),
        },
        schoolUserId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
      };

      dispatch(updateSchoolUserDetails(credentialsUpdate));
    } else {
      delete credentialsCreate.state.status;
      dispatch(createSchoolUser(credentialsCreate));
    }
  };

  // school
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

  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedSchool(newValue || '');
  };
  const optionSchool = [
    { label: 'All', value: '' },
    ...(schoolList?.schools || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  console.log(selectedSchool);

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

              <Stack direction="row" sx={{ marginBottom: 3, flexDirection: 'column' }}>
                <Autocomplete
                  id="school-select-demo"
                  options={optionSchool}
                  autoHighlight
                  size="small"
                  className="small-select"
                  getOptionLabel={(option) => option.label}
                  defaultValue={
                    selectedSchool?.value
                      ? selectedSchool
                      : {
                          label: 'select school...',
                          value: '',
                        }
                  }
                  onChange={handlePartnerAutocompleteChange}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="School"
                      onChange={handleEntersSchool}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                    />
                  )}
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

              <DialogActions sx={{ mt: 2, px: 0 }}>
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
