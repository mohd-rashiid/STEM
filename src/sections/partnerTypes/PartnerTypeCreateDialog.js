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

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllCountry } from 'src/server/api/country';
import { clearEnquiryError } from 'src/server/store/enquiry';
import {
  createPartnerType,
  getAllPartnerType,
  updatePartnerTypeDetails,
} from 'src/server/api/partnerType';

// components

CreatePartnerTypeDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenPartnerTypeId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreatePartnerTypeDialog({ open, setOpen, isUpdate, setOpenPartnerTypeId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setOpenPartnerTypeId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();

  const { loading, error, partnerTypesList, countryList, partnerDetails } = useSelector(
    (state) => ({
      loading: state.enquiry.loading,
      error: state.enquiry.error,
      countryList: state.country.country,
      partnerTypesList: state.partnerType.partnerType,
      partnerDetails: state.partner.profile,
    })
  );
  // country
  // const [country, setSelectedCountry] = useState('Search Country');
  const [selectedCountry, setSelectedCountry] = useState('Search Country');
  const { role } = useGetRoles();
  const [selectedCountryId, setSelectedCountryId] = useState();
  const [countrySearchText, setCountrySearchText] = useState('');

  const [partnerType, setPartnerType] = useState('Search Partner Type');
  const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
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
      search: countrySearchText,
      dispatch,
      limit: '',
    };
    dispatch(getAllCountry(credentials));
  }, [countrySearchText, dispatch]);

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
  const initial = {
    title: '',
    country: '',
    description: '',
    head_partner_type: '',
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: initial,
  });

  // const [status, setStatus] = useState('Search status');
  // const [statusValue, setStatusValue] = useState('');

  // function handlerFinalValueStatus(event) {
  //   setStatus(event?.label);
  //   setStatusValue(event?.value);
  // }

  // useEffect(() => {
  //   if (isUpdate?.status) {
  //     setStatus(isUpdate?.status);
  //     setStatusValue(isUpdate?.status);
  //   }
  // }, [isUpdate]);

  // console.log(status);

  // const [status, setStatus] = useState('new');
  // const statusOptions = [
  //   { label: 'New', value: 'new' },
  //   { label: 'Opened', value: 'opened' },
  //   { label: 'Closed', value: 'closed' },
  // ];

  // const handleStatusChange = (event) => {
  //   setStatus(event.target.value);
  // };

  // useEffect(() => {
  //   if (isUpdate?._id) {
  //     setStatus(isUpdate?.status);
  //   }
  // }, [isUpdate]);

  useEffect(() => {
    if (isUpdate?._id) {
      reset({
        country: selectedCountry || isUpdate?.country?.name,
        description: isUpdate?.description,
        head_partner_type: partnerType,
        title: isUpdate?.title,
        priority: isUpdate?.priority,
        // type: '',
      });
    } else {
      reset({
        country: '',
        description: '',
        head_partner_type: '',
        title: '',
        priority: '',
        // status: '',
        // type: '',
      });
    }
  }, [reset, isUpdate, selectedCountry, partnerType]);

  const handleClear = () => {
    reset(initial);
    setSelectedCountryId('');
    setSelectedCountry('');
    setSelectedPartnerTypeId('');
    setPartnerType('');
  };
  useEffect(() => {
    setSelectedCountry(isUpdate?.country?.name);
    setPartnerType(isUpdate?.head_partner_type?.title);
  }, [isUpdate]);

  useEffect(() => {
    reset({
      description: isUpdate?.description,
      head_partner_type: isUpdate?.head_partner_type,
      title: isUpdate?.title,
      priority: isUpdate?.priority,
      // type: isUpdate?.type,
    });
  }, [isUpdate, reset]);
  console.log(isUpdate);

  const onSubmit = async (formData, e) => {
    console.log(formData);
    e?.preventDefault();
    const credentials = {
      state: {
        ...formData,
        // type: formData.affiliateType,
        head_partner_type: selectedPartnerTypeId,
        country: selectedCountryId || partnerDetails?.country?._id,
        priority: parseInt(formData?.priority, 10),
      },
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      const updateCredentials = {
        state: { ...isUpdate, ...formData, head_partner_type: selectedPartnerTypeId },
        partnerTypeId: isUpdate?._id,
        country: selectedCountryId || partnerDetails?.country?._id,
        priority: parseInt(formData?.priority, 10),

        dispatch,
        handleClose,
        // navigate: isSaved === true ? navigate('/dashboard/partnerType') : '',
      };
      dispatch(updatePartnerTypeDetails(updateCredentials));
    } else {
      delete credentials.state.status;
      dispatch(createPartnerType(credentials));
    }
  };

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Partner Type' : 'Create Partner Type'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column">
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>

              {role === 'super_admin' && (
                <Stack
                  direction="row"
                  display="flex"
                  sx={{ marginBottom: '10px', flexDirection: 'column' }}
                >
                  <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
                    Select Country
                  </Typography>
                  <ReactSelect
                    onInputChange={handleEntersCountry}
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
                </Stack>
              )}

              <Stack
                direction="row"
                display="flex"
                sx={{ marginBottom: '10px', flexDirection: 'column' }}
              >
                <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
                  Select Header Partner Type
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

              <Stack spacing={2} direction="row" sx={{ mt: 2 }}>
                <TextField
                  name="title"
                  label="Title"
                  {...register('title', {
                    required: {
                      value: false,
                      message: 'title is required',
                    },
                  })}
                  sx={{
                    width: '100%',
                  }}
                  className="placeholder-sm"
                  error={!!errors?.title}
                  helperText={errors?.title?.message}
                  size="small"
                  type="text"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ mt: 2 }}>
                <TextField
                  name="priority"
                  label="Priority"
                  {...register('priority', {
                    required: {
                      value: false,
                      message: 'priority is required',
                    },
                  })}
                  sx={{
                    width: '100%',
                  }}
                  className="placeholder-sm"
                  error={!!errors?.priority}
                  helperText={errors?.priority?.message}
                  size="small"
                  type="number"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '10px', marginTop: '1rem' }}>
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
                  multiline // Enable multiline
                  rows={4}
                />
              </Stack>
              <DialogActions sx={{ mt: 2, px: 0 }}>
                <Button
                  autoFocus
                  onClick={handleClose}
                  size="medium"
                  sx={{
                    padding: '8px 25px',
                  }}
                >
                  Cancel
                </Button>
                <LoadingButton
                  sx={{
                    padding: '8px 25px',
                    color: 'white',
                  }}
                  size="medium"
                  type="submit"
                  variant="contained"
                  color="warning"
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
