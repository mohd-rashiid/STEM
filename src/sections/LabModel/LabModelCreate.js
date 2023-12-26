/* eslint-disable react/button-has-type */
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';

import { LoadingButton } from '@mui/lab';
// @mui
import {
  Stack,
  Alert,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Box,
  MenuItem,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

// import ReactDragListView from 'react-drag-listview';

// components
import { colors } from 'src/theme/colors';
import { clearEnquiryError } from 'src/server/store/enquiry';
import { createLabModel, updateLabModelDetails } from 'src/server/api/labModel';

import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateLabModelDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenLabModelId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateLabModelDialog({ open, setOpen, isUpdate, setOpenLabModelId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    setOpen(false);
    setOpenLabModelId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => ({
    loading: state.country.loading,

    error: state.country.error,
  }));

  // const [bottomValues, setBottomValues] = useState([
  //   {
  //     name: '',
  //     description: '',
  //     images: [],
  //   },
  // ]);
  // console.log(bottomValues);
  // const dragProps2 = {
  //   onDragEnd(fromIndex, toIndex) {
  //     const modifiedData = [...bottomValues];
  //     const item = modifiedData.splice(fromIndex, 1)[0];
  //     modifiedData.splice(toIndex, 0, item);
  //     setBottomValues(modifiedData);
  //   },
  //   nodeSelector: 'tr',
  //   handleSelector: 'tr',
  // };
  const [imagePreview, setImagePreview] = useState([]);
  const initial = {
    description: '',
    lab_cost: '',
    name: '',
    // name: '',
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: initial,
  });

  console.log('image :', imagePreview);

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

  const [status, setStatus] = useState('new');
  const statusOptions = [
    { label: 'New', value: 'new' },
    { label: 'Opened', value: 'opened' },
    { label: 'Closed', value: 'closed' },
  ];

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
  };

  useEffect(() => {
    if (isUpdate?._id) {
      setStatus(isUpdate?.status);
    }
  }, [isUpdate]);

  // useEffect(() => {
  //   setImagePreview([{ public_id: isUpdate?.flag_image?.public_id, url: isUpdate?.flag_image?.url }] ?? []);
  // }, [isUpdate]);
  useEffect(() => {
    if (isUpdate?._id) {
      setImagePreview(isUpdate?.equipment_list?.images);
    }
  }, [isUpdate?._id, isUpdate?.equipment_list?.images]);
  console.log(isUpdate?._id);
  const handleClear = () => {
    reset(initial);
  };

  // useEffect(() => {
  //   if (isUpdate) {
  //     setBottomValues(
  //       isUpdate?.equipment_list?.length > 0
  //         ? isUpdate?.equipment_list
  //         : [
  //             {
  //               name: '',
  //               images: '',
  //               description: '',
  //             },
  //           ]
  //     );
  //   }
  // }, [isUpdate]);
  useEffect(() => {
    if (isUpdate?._id) {
      reset({
        description: isUpdate?.description,
        lab_cost: isUpdate?.lab_cost,
        title: isUpdate?.title,

        'enq-name': isUpdate?.equipment_list?.name,
        'enq-description': isUpdate?.equipment_list?.description,
      });
    } else {
      reset({
        description: '',
        lab_cost: '',
        title: '',
        'enq-name': '',
        'enq-description': '',
        // name: '',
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
        equipment_list: {
          name: formData?.['enq-name'],
          description: formData?.['enq-description'],
          images: imagePreview,
        },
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
          equipment_list: {
            name: formData?.['enq-name'],
            description: formData?.['enq-description'],
            images: imagePreview,
          },
          //  flag_image: imagesPreview.length > 0 ? imagesPreview[0] : null
        },
        labModelId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
        // Other update-specific properties...
      };

      dispatch(updateLabModelDetails(credentialsUpdate));
    } else {
      delete credentialsCreate.state.status;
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
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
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
              <Stack spacing={2} direction="row" sx={{ marginBottom: '0rem' }}>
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
              <Typography sx={{ marginY: '1rem', fontWeight: '600' }}>Equipment Details</Typography>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '1rem' }}>
                <TextField
                  required
                  name="enq-name"
                  label="Name"
                  {...register('enq-name', {
                    required: { value: false, message: 'Name  is required' },
                  })}
                  error={!!errors['enq-name']}
                  helperText={errors?.['enq-name']?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '1rem' }}>
                <TextField
                  name="enq-description"
                  label="Description"
                  {...register('enq-description', {
                    required: {
                      value: false,
                      message: 'Description is required',
                    },
                  })}
                  sx={{
                    width: '100%',
                    mb: 2,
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
                  error={!!errors['enq-description']}
                  helperText={errors?.['enq-description']?.message}
                  size="small"
                  type="text"
                  multiline
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction="row">
                <FileUploadCustom
                  uploadUrl="/stemxpert"
                  setImagesPreview={setImagePreview}
                  imagesPreview={imagePreview}
                  title="Upload Image"
                  isMultiple
                  // isLogo={true}
                  imageSize={4}
                />
              </Stack>
              {/* array sending */}
              {/* <Stack>
                <Box
                  className="col-12 mt-3 p-3"
                  style={{
                    border: '1px solid #f2f2f2',
                    borderRadius: '15px',
                  }}
                >
                  <h5 className="mb-4 text_deals_green">Equipment Details</h5>

              
                  <Stack className="col-12 mb-4">
                    <Stack>
                      <Box md="4" className="m-2 mb-4">
                        <button
                          className="mx-2 btn btn-success"
                          onClick={(e) => {
                            e.preventDefault();
                            setBottomValues((currentProductInput) => [
                              ...currentProductInput,
                              {
                                title: '',
                                icon: '',
                                link: '',
                                iconSVG: [],
                              },
                            ]);
                          }}
                        >
                          ADD{' '}
                          <AddIcon
                            style={{
                              fontSize: '20px',
                            }}
                          />
                        </button>
                      </Box>
                    </Stack>

                    <Stack>
                      <ReactDragListView {...dragProps2} style={{ width: '100%' }}>
                        {bottomValues?.map((s, index) => (
                          <tr key={index} className="" style={{ width: '100%' }}>
                            <Stack
                              className="mb-4  w-100 rounded drag-pointer grabbable "
                              sx={{
                                width: '100%',
                                backgroundColor: '#c5e4e6',
                                position: 'relative',
                                flexDirection: 'column',
                                marginBottom: '1rem',
                                justifyContent: 'space-between',
                                padding: '5px',
                              }}
                            >
                              <Stack className="modal-input" sx={{ display: 'flex', flexDirection: 'row' }}>
                           
                                <Grid lg={3}>
                                  <TextField
                                    type="text"
                                    name="name"
                                    value={s?.name}
                                    placeholder="name"
                                    onChange={(e) => {
                                      const name = e.target.value;
                                      setBottomValues((currentProductInput) =>
                                        currentProductInput.map((x) =>
                                          x === s
                                            ? {
                                                ...x,
                                                name,
                                              }
                                            : x
                                        )
                                      );
                                    }}
                                    style={{
                                      backgroundColor: 'white',
                                      borderRadius: '6px',
                                    }}
                                  />
                                </Grid>
                                <Grid lg={3}>
                                  <TextField
                                    type="text"
                                    name="description"
                                    value={s?.description}
                                    placeholder="description"
                                    onChange={(e) => {
                                      const description = e.target.value;
                                      setBottomValues((currentProductInput) =>
                                        currentProductInput.map((x) =>
                                          x === s
                                            ? {
                                                ...x,
                                                description,
                                              }
                                            : x
                                        )
                                      );
                                    }}
                                    style={{
                                      backgroundColor: 'white',
                                      borderRadius: '6px',
                                    }}
                                  />
                                </Grid>
                                <Grid lg={3}>
                                  <button
                                    className="mx-2 btn"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setBottomValues((currentProductInput) =>
                                        currentProductInput.filter((x) => x !== s)
                                      );
                                    }}
                                  >
                                    <DeleteIcon
                                      style={{
                                        fontSize: '20px',
                                      }}
                                    />
                                  </button>
                                </Grid>
                              </Stack>
                              <Stack>
                                <Grid lg={3}>
                                  <Typography sx={{ fontSize: '10px' }}>SVG Icon</Typography>
                                  <FileUploadCustom
                                    imageSize={4}
                                    imagesPreview={s.images}
                                    setImagesPreview={(selectedValue) =>
                                      setBottomValues((currentProductInput) =>
                                        currentProductInput.map((x) =>
                                          x === s
                                            ? {
                                                ...x,
                                                images: selectedValue,
                                              }
                                            : x
                                        )
                                      )
                                    }
                                    uploadUrl={'/stemxpert'}
                                    isMultiple
                                  />
                                </Grid>
                              </Stack>
                            </Stack>
                           
                          </tr>
                        ))}
                      </ReactDragListView>
                    </Stack>
                  </Stack>
                
                </Box>
              </Stack> */}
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
