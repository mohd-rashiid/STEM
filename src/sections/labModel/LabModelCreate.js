import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, useFieldArray } from 'react-hook-form';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Alert,
  Dialog,
  TextField,
  Typography,
  IconButton,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

// components
import { colors } from 'src/theme/colors';
import { getAllSessions } from 'src/server/api/session';
import { createLabModel, updateLabModelDetails } from 'src/server/api/labModel';

import Iconify from 'src/components/iconify';
import FormProvider from 'src/components/hook-form/form-provider';
import { RHFEditor, RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

import SupportMaterial from './SupportMaterial';

CreateLabModelDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenLabModelId: PropTypes.func,
  isUpdate: PropTypes.object,
};

const initial = {
  description: '',
  curriculum_data: '',
  // lab_cost: '',
  name: '',
  base_price: '',
  price: '',
  offer_price: '',
  equipment_list: [
    {
      name: '',
      description: '',
    },
  ],
};

export default function CreateLabModelDialog({ open, setOpen, isUpdate, setOpenLabModelId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useDispatch();
  const [labImagePreview, setLabImagePreview] = useState([]);
  // const [labEquipmentImagePreview, setLabEquipmentImagePreview] = useState([]);

  // const setLabEquipmentImagePreviews = (index, imageUrl) => {
  //   setLabEquipmentImagePreview(prevState => {
  //     const updatedPreviews = [...prevState];
  //     updatedPreviews[index] = imageUrl;
  //     return updatedPreviews;
  //   });
  // };

  const validateBasePrice = (value, context) => {
    const { price } = context.parent;
    return value <= price;
  };

  const validatePrice = (value, context) => {
    const { base_price } = context.parent;
    return value >= base_price;
  };

  const validateOfferPrice = (value, context) => {
    const { base_price, price } = context.parent;
    return value >= base_price && value <= price;
  };

  const LabModelSchema = Yup.object().shape({
    description: Yup.string(),
    priority: Yup.number(),
    base_price: Yup.number()
      .required('Base Price is required')
      .test(
        'is-less-than-or-equal-to-price',
        'Base Price must be less than or equal to Price',
        validateBasePrice
      ),
    price: Yup.number()
      .required('Price is required')
      .test(
        'is-greater-than-or-equal-to-base-price',
        'Price must be greater than or equal to Base Price',
        validatePrice
      ),
    offer_price: Yup.number()
      .required('Offer Price is required')
      .test(
        'is-between-base-price-and-price',
        'Offer Price must be between Base Price and Price',
        validateOfferPrice
      ),
    curriculum_data: Yup.string(),
    title: Yup.string().nullable().required('Title is required'),
    lab_cost: Yup.string().nullable().required('Lab Cost is required'),
    equipment_list: Yup.lazy(() =>
      Yup.array().of(
        Yup.object({
          name: Yup.string().required('Equipment Name is required'),
          description: Yup.string(),
        })
      )
    ),
  });

  const handleClose = () => {
    setOpen(false);
    setOpenLabModelId({});
    handleClear();
  };

  const { loading, error } = useSelector((state) => ({
    loading: state.country.loading,
    error: state.country.error,
  }));

  const defaultSession = useMemo(
    () => ({
      label: `${isUpdate?.default_session?.title} (${isUpdate?.default_session?.count})`,
      value: isUpdate?.default_session?._id,
    }),
    [isUpdate]
  );

  const [selectedSession, setSelectedSession] = useState(defaultSession || '');

  const methods = useForm({
    resolver: yupResolver(LabModelSchema),
    defaultValues: initial,
  });

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  console.log('errors', errors);

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'equipment_list',
  });

  const handleAdd = () => {
    append({
      name: '',
      description: '',
    });
  };

  const handleRemove = (index) => {
    remove(index);
  };

  const handleClear = () => {
    reset(initial);
  };

  useEffect(() => {
    if (isUpdate?._id) {
      reset({
        description: isUpdate?.description,
        curriculum_data: isUpdate?.curriculum_data,
        lab_cost: isUpdate?.lab_cost,
        base_price: isUpdate?.base_price,
        price: isUpdate?.price,
        offer_price: isUpdate?.offer_price,
        title: isUpdate?.title,
        priority: isUpdate?.priority,
        equipment_list: isUpdate?.equipment_list,
      });
    } else {
      reset(initial);
    }
  }, [reset, isUpdate]);

  useEffect(() => {
    setLabImagePreview(isUpdate?.images || []);
  }, [isUpdate?.images]);

  useEffect(() => {
    if (isUpdate?._id) {
      setSelectedSession({
        label: `${isUpdate?.default_session?.title} (${isUpdate?.default_session?.count})`,
        value: isUpdate?.default_session?._id,
      });
    }
  }, [isUpdate]);

  const onSubmit = async (formData, e) => {
    e?.preventDefault();

    const credentialsCreate = {
      state: {
        ...formData,
        images: labImagePreview,
        default_session: selectedSession?.value,
      },
      dispatch,
      handleClose,
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...formData,
          images: labImagePreview,
          default_session: selectedSession?.value,
        },
        labModelId: isUpdate?._id,
        dispatch,
        handleClose,
      };
      dispatch(updateLabModelDetails(credentialsUpdate));
    } else {
      dispatch(createLabModel(credentialsCreate));
    }
  };

  const { sessionList } = useSelector((state) => ({
    sessionList: state.session.sessions,
  }));

  const [searchSession, setSearchSession] = useState('');

  const handleAutocompleteChangeSession = (_, newValue) => {
    setSelectedSession(newValue || '');
  };

  const handleTextFieldChangeSession = (event) => {
    setSearchSession(event.target.value);
  };

  const optionSession = [
    ...(sessionList?.sessions || []).map((results) => ({
      label: `${results?.title} (${results?.count})`,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchSession,
      limit: 10,
      dispatch,
    };
    dispatch(getAllSessions(credentials));
  }, [dispatch, searchSession]);

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        // onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        className="width-full-modal"
      >
        <DialogTitle
          id="responsive-dialog-title"
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          {isUpdate?._id ? 'Update Lab Model' : 'Create Lab Model'}
          {/* {isUpdate?._id && (
            <Stack spacing={2} display="flex" alignItems="center" flexDirection="row">
              <Button autoFocus onClick={handleClose}>
                Close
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
                loading={loading || isSubmitting}
                autoFocus
              >
                Save Changes
              </LoadingButton>
            </Stack>
          )} */}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px', pb: isUpdate?._id ? 5 : 0 }}>
          <FormProvider methods={methods} onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column">
              {error.message && (
                <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                  <Alert severity="error">{error?.message}</Alert>
                </Stack>
              )}

              {isUpdate?._id && (
                <Stack
                  spacing={2}
                  display="flex"
                  alignItems="center"
                  flexDirection="row"
                  position="absolute"
                  top={20}
                  right={30}
                >
                  <Button autoFocus onClick={handleClose}>
                    Close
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
                    loading={loading || isSubmitting}
                    autoFocus
                  >
                    Save Changes
                  </LoadingButton>
                </Stack>
              )}

              <Box sx={{ overflowY: 'auto', height: '500px', pt: 1 }}>
                <Stack
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    mb: 2,
                    justifyContent: 'space-between',
                  }}
                >
                  <Stack spacing={2} direction="column" width="100%">
                    <RHFTextField
                      required
                      size="small"
                      name="title"
                      label="Title"
                      InputLabelProps={{ shrink: true }}
                    />
                    <RHFTextField
                      size="small"
                      name="priority"
                      label="Priority"
                      type="number"
                      InputLabelProps={{ shrink: true }}
                    />
                    <RHFTextField
                      required
                      size="small"
                      name="lab_cost"
                      label="Lab Cost"
                      InputLabelProps={{ shrink: true }}
                    />

                    <Stack spacing={1.5}>
                      <Autocomplete
                        id="session-select-demo"
                        sx={{ width: '100%' }}
                        options={optionSession}
                        autoHighlight
                        getOptionLabel={(option) => option.label}
                        onChange={handleAutocompleteChangeSession}
                        isOptionEqualToValue={(option, value) => option.value === value.value}
                        defaultValue={
                          selectedSession?.value
                            ? selectedSession
                            : {
                                label: 'select default session...',
                                value: '',
                              }
                        }
                        renderOption={(props, option) => (
                          <Box
                            component="li"
                            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                            {...props}
                          >
                            {option.label}
                          </Box>
                        )}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Default Session"
                            size="small"
                            onChange={handleTextFieldChangeSession}
                            inputProps={{
                              ...params.inputProps,
                              autoComplete: 'new-password',
                            }}
                          />
                        )}
                      />
                    </Stack>
                  </Stack>

                  <Stack spacing={2} direction="column" width="100%" sx={{ px: 4 }}>
                    <Typography variant="subtitle2" sx={{ mb: 0, pb: 0 }}>
                      Images
                    </Typography>
                    <FileUploadCustom
                      uploadUrl="stemxpert"
                      setImagesPreview={setLabImagePreview}
                      imagesPreview={labImagePreview}
                      title="Upload Image"
                      isMultiple
                      // isLogo={true}
                      imageSize={4}
                      // isUpdate={isUpdateData}
                    />
                  </Stack>
                </Stack>

                <Stack
                  direction={{ xs: 'column', md: 'row' }}
                  spacing={2}
                  sx={{ width: 1, mt: 2, mb: 2 }}
                >
                  <RHFTextField
                    size="small"
                    name="base_price"
                    type="Number"
                    label="Country Partner Base Price"
                    InputLabelProps={{ shrink: true }}
                    sx={{ width: '30%' }}
                    error={!!errors.base_price}
                    helperText={errors.base_price?.message}
                  />

                  <RHFTextField
                    size="small"
                    name="price"
                    label="MRP for User"
                    type="Number"
                    InputLabelProps={{ shrink: true }}
                    sx={{ width: '30%' }}
                    error={!!errors.price}
                    helperText={errors.price?.message}
                  />
                  <RHFTextField
                    size="small"
                    name="offer_price"
                    label="Offer Price for User"
                    type="Number"
                    InputLabelProps={{ shrink: true }}
                    sx={{ width: '30%' }}
                    error={!!errors.offer_price}
                    helperText={errors.offer_price?.message}
                  />
                </Stack>

                <Stack spacing={1.5} mb={2}>
                  <Typography variant="subtitle2">Content</Typography>
                  <RHFEditor simple name="description" />
                </Stack>

                <Stack spacing={1.5}>
                  <Typography variant="subtitle2">Curriculum</Typography>
                  <RHFEditor simple name="curriculum_data" />
                </Stack>

                <Typography sx={{ marginY: '1rem', fontWeight: '600' }}>
                  Equipment Details
                </Typography>

                <Box sx={{ py: 1 }}>
                  <Stack
                    divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />}
                    spacing={2.5}
                  >
                    {fields?.length >= 1 &&
                      fields?.map((item, index) => (
                        <Stack key={item.id} alignItems="flex-end" p={0}>
                          <Stack
                            direction={{ xs: 'column', md: 'row' }}
                            spacing={2}
                            sx={{ width: 1 }}
                          >
                            <RHFTextField
                              size="small"
                              name={`equipment_list[${index}].name`}
                              label="Name"
                              InputLabelProps={{ shrink: true }}
                              sx={{ width: '35%' }}
                            />

                            <RHFTextField
                              size="small"
                              name={`equipment_list[${index}].description`}
                              label="Description"
                              InputLabelProps={{ shrink: true }}
                              sx={{ width: '35%' }}
                            />
                            {/* <FileUploadCustom
                              key={`fileUpload-${index}`} // Key added to ensure proper rendering
                              uploadUrl="stemxpert"
                              setImagesPreview={(imageUrl) => setLabEquipmentImagePreviews(index, imageUrl)}
                              imagesPreview={labEquipmentImagePreview[index]}
                              title="Upload Image"
                              isMultiple
                              // isLogo={true}
                              imageSize={4}
                              // isUpdate={isUpdateData}
                            /> */}

                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleRemove(index)}
                            >
                              <Iconify icon="solar:trash-bin-trash-bold" />
                            </IconButton>
                          </Stack>
                        </Stack>
                      ))}
                  </Stack>

                  <Divider sx={{ my: 3, borderStyle: 'dashed' }} />

                  <Stack
                    spacing={3}
                    direction={{ xs: 'column', md: 'row' }}
                    alignItems={{ xs: 'flex-end', md: 'center' }}
                  >
                    <Button
                      size="small"
                      color="primary"
                      startIcon={<Iconify icon="mingcute:add-line" />}
                      onClick={handleAdd}
                      sx={{ flexShrink: 0 }}
                    >
                      Add Equipment
                    </Button>
                  </Stack>
                </Box>
                <Divider sx={{ py: 2 }} />
              </Box>

              {!isUpdate?._id && (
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
                    loading={loading || isSubmitting}
                    autoFocus
                  >
                    {isUpdate?._id ? 'Update ' : 'Create '}
                  </LoadingButton>
                </DialogActions>
              )}
            </Stack>
          </FormProvider>
          {isUpdate?._id && <SupportMaterial lab_model={isUpdate?._id} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
