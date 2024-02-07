import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Dialog,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
} from '@mui/material';

// import { useGetRoles } from 'src/hooks/useHandleSessions';

// components
import { getAllLabModel } from 'src/server/api/labModel';
import { clearEnquiryError } from 'src/server/store/enquiry';
import {
  createSupportMaterial,
  updateSupportMaterialDetails,
} from 'src/server/api/supportMaterial';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { PdfUploadCustom } from 'src/components/CustomFields/PdfUpload';

import MessageModal from './MessageModal'; 

CreateSupportMaterialDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenSupportMaterialId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateSupportMaterialDialog({
  open,
  setOpen,
  isUpdate,
  setOpenSupportMaterialId,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  // const { role } = useGetRoles();
  // console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setOpenSupportMaterialId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();
  // const { enqueueSnackbar } = useSnackbar();
  const { loading, labModelList } = useSelector((state) => ({
    loading: state.country.loading,
    error: state.country.error,
    stateList: state.address.state,
    labModelList: state.labModel.labModel,
  }));
  console.log(labModelList);
  const [flagImagePreview, setFlagImagePreview] = useState([]);

  //  Lab model
  const [selectedLabModel, setSelectedLabModel] = useState('');
  const [searchValueLabModel, setSearchValueLabModel] = useState('');

  const [message, setMessage] = useState('');
  const handleCloseModal = () => {
    setMessage('');
  };
  const defaultLabModel = useMemo(
    () => ({
      label: isUpdate?.lab_model?.title || '',
      value: isUpdate?.lab_model?._id || '',
    }),
    [isUpdate]
  );
  console.log('image :', flagImagePreview);

  const SupportMaterialSchema = Yup.object().shape({
    lab_model: Yup.object(),
    title: Yup.string(),
    description: Yup.string(),
    video_url: Yup.string(),
    // pdf_url: Yup.array().of(
    //   Yup.object().shape({
    //     url: Yup.string().required('PDF URL is required'),
    //     public_id: Yup.string().required('Public ID is required'),
    //   })
    // ),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        // country: isUpdate?.country_code || '',
        // lab_model: isUpdate?.lab_model || '',
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',

        // video_url: isUpdate?.video_url || '',
        video_url:
          isUpdate?.video_url && isUpdate.video_url.length > 0 ? isUpdate.video_url[0].url : '',
        lab_model: defaultLabModel || {},
      };
    }
    return {
      lab_model: {},

      title: '',
      description: '',
      pdf_url: '',
      video_url: '',
    };
  }, [isUpdate?._id, isUpdate?.title, isUpdate?.description, isUpdate?.video_url, defaultLabModel]);
  console.log(isUpdate);
  useEffect(() => {
    if (isUpdate?._id) {
      setSelectedLabModel(isUpdate?.lab_model?._id);
      // setFlagImagePreview(
      //   [{ public_id: isUpdate.pdf_url?.public_id, url: isUpdate.pdf_url?.url }] || []
      // );
      setFlagImagePreview(isUpdate.pdf_url || []);
    } else {
      setSelectedLabModel('');
    }
  }, [isUpdate]);
  // useEffect(() => {
  //   if (isUpdate?.status) {
  //     setSelectedLabModel(isUpdate?.country);
  //     setSearchValueLabModel(isUpdate?.lab_model);
  //     // setType(isUpdate?.type);
  //   }
  // }, [isUpdate]);
  const methods = useForm({
    resolver: yupResolver(SupportMaterialSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  console.log(errors);
  const handleClear = () => {
    reset(defaultValues);
  };

  const onSubmit = handleSubmit(async (data) => {
    const videoUrlArray = [{ url: data.video_url }];

    const modifiedData = {
      ...data,
      video_url: videoUrlArray,
      lab_model: selectedLabModel,
      pdf_url: flagImagePreview,
    };

    const CreateCredentials = {
      state: modifiedData,

      dispatch,
      handleClose,
      handleClear,
    };

    const UpdateCredentials = {
      state: modifiedData,
      supportMaterialId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateSupportMaterialDetails(UpdateCredentials));
    } else {
      // console.log('Creating with:', CreateCredentials);
      dispatch(createSupportMaterial(CreateCredentials));
    }

    handleClose();
    handleClear();
  });
  // ...

  // Assuming you are using react-hook-form's reset function
  // The reset function will reset the form to its default values
  useEffect(() => {
    reset({});
  }, [reset]);

  // lab model

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueLabModel,
      dispatch,
      limit: 10,
      school: '',
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchValueLabModel]);
  const handleAutocompleteChangePartnerType = (_, newValue) => {
    setSelectedLabModel(newValue?.value || '');
  };
  const handleTextFieldChangePartnerType = (event) => {
    setSearchValueLabModel(event.target.value);
  };
  const optionPartnerType = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  // console.log(isUpdate?.country?.name);
  const renderCommissionForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5}>
        <RHFTextField name="title" label="Title" type="text" placeholder="Title" />
      </Stack>
      <Stack>
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionPartnerType}
          autoHighlight
          getOptionLabel={(option) => option.label}
          defaultValue={defaultLabModel}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          onChange={handleAutocompleteChangePartnerType}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Lab model"
              onChange={handleTextFieldChangePartnerType}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
      </Stack>

      <Stack spacing={1.5}>
        <RHFTextField
          name="description"
          type="text"
          placeholder="Description"
          label="Description"
        />
      </Stack>
      <Stack lg={3} sx={{ width: '100%' }}>
        <RHFTextField name="video_url" type="text" placeholder="Video Url" label="Video Url" />
      </Stack>
      <Stack lg={3} sx={{ width: '100%' }}>
        <PdfUploadCustom
          uploadUrl="/stemxpert"
          setImagesPreview={setFlagImagePreview}
          imagesPreview={flagImagePreview}
          title="Upload Pdf"
          isMultiple
          // isLogo={true}
          imageSize={4}
        />
      </Stack>
      <Stack sx={{ marginBottom: '1rem' }}>
        <LoadingButton
          type="submit"
          variant="contained"
          size="small"
          loading={isSubmitting || loading}
          sx={{ px: 1, mx: 12, py: 3, color: 'white' }}
          color="success"
        >
          Submit Form
        </LoadingButton>
      </Stack>
      {/* <Stack>
        <Typography variant="subtitle2" fontWeight="600">
          School Address
        </Typography>
      </Stack> */}
    </Stack>
  );
  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Support Material' : 'Create Support Material'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCommissionForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
      <MessageModal message={message} onClose={handleCloseModal} />
    </div>
  );
}
