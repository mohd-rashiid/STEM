import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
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
  DialogContent,
  DialogActions,
} from '@mui/material';

import Iconify from 'src/components/iconify';
import { RHFTextField } from 'src/components/hook-form';

// import ReactDragListView from 'react-drag-listview';

import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// components
import { colors } from 'src/theme/colors';
import { createLabModel, updateLabModelDetails } from 'src/server/api/labModel';

import FormProvider from 'src/components/hook-form/form-provider';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateLabModelDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenLabModelId: PropTypes.func,
  isUpdate: PropTypes.object,
};

const initial = {
  description: '',
  lab_cost: '',
  name: '',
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
  console.log("labImagePreview", labImagePreview);

  const LabModelSchema = Yup.object().shape({
    description: Yup.string(),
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

  const methods = useForm({
    resolver: yupResolver(LabModelSchema),
    defaultValues: initial,
  });

  const {
    register,
    reset,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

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
        lab_cost: isUpdate?.lab_cost,
        title: isUpdate?.title,
        equipment_list: isUpdate?.equipment_list,
      });
    } else {
      reset(initial);
    }
  }, [reset, isUpdate]);

  useEffect(() => {
    setLabImagePreview(isUpdate?.images || []);
  }, [isUpdate?.images]);

  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentialsCreate = {
      state: {
        ...formData,
        images: labImagePreview,
      },
      dispatch,
      handleClose,
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...formData,
          images: labImagePreview,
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

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Lab Model' : 'Create Lab Model'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column">
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>

              <Stack spacing={2} direction="row" sx={{ marginBottom: '1rem' }}>
                <TextField
                  required
                  name="title"
                  label="Title"
                  {...register('title', {
                    required: {
                      value: false,
                      message: 'Title is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.title}
                  helperText={errors?.title?.message}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  type="text"
                />

                <TextField
                  required
                  name="lab_cost"
                  label="Lab Cost"
                  {...register('lab_cost', {
                    required: { value: false, message: 'Lab Cost is required' },
                  })}
                  error={!!errors.lab_cost}
                  helperText={errors?.lab_cost?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="number"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>

              <Stack spacing={2} direction="row" sx={{ marginBottom: '1rem' }}>
                <TextField
                  name="description"
                  label="Description"
                  {...register('description', {
                    required: {
                      value: false,
                      message: 'Description is required',
                    },
                  })}
                  sx={{
                    width: '100%',
                    mb: 1,
                    '& .MuiInputBase-root': {
                      minHeight: '90px', // Adjust this value as needed
                      display: 'flex',
                      alignItems: 'flex-start', // Align the text to the top
                      flexWrap: 'wrap',
                    },
                    '& .MuiInputBase-input': {
                      fontSize: '12px', // Remove padding
                    },
                  }}
                  error={!!errors?.description}
                  helperText={errors?.description?.message}
                  size="small"
                  type="text"
                  multiline
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction="column" sx={{ marginBottom: '1rem' }}>
                <Typography variant="body2" sx={{ mb: 0, pb: 0 }}>
                  Lab Image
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

              <Box>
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
                            />

                            <RHFTextField
                              size="small"
                              name={`equipment_list[${index}].description`}
                              label="Description"
                              InputLabelProps={{ shrink: true }}
                            />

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
              </Box>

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
            </Stack>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
