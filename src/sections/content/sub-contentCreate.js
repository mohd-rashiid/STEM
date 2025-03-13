import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Grid,
  Stack,
  Dialog,
  Button,
  Switch,
  Typography,
  DialogTitle,
  DialogContent,
} from '@mui/material';

// components

import { createContent, updateContentDetails } from 'src/server/api/content';

import { PdfUploadCustom } from 'src/components/CustomFields/pdfUploadNew';
import FormProvider, { RHFEditor, RHFCheckbox, RHFTextField } from 'src/components/hook-form';

CreateSubContentDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenContentId: PropTypes.func,
  isUpdate: PropTypes.object,
  contentId: PropTypes.any,
  handleToggleCollabse: PropTypes.any,
};

export default function CreateSubContentDialog({
  open,
  setOpen,
  isUpdate,
  setOpenContentId,
  contentId,
  handleToggleCollabse,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const params = useParams();

  const { loading } = useSelector((state) => ({
    loading: state.country.loading,
  }));

  const handleClose = () => {
    setOpen(false);
    setOpenContentId({});
  };
  const dispatch = useDispatch();

  // partner type
  // const [selectedCourse, setSelectedCourse] = useState('');
  // const [searchValueCourse, setSearchValueCourse] = useState('');

  const [pdfPreview, setPdfPreview] = useState([]);
  const [trainingPdfPreview, setTrainingPdfPreview] = useState([]);
  const [isFree, setIsFree] = useState(true);

  console.log(isFree);

  const handleStatusChange = () => {
    setIsFree(!isFree);
  };

  const ContentSchema = Yup.object().shape({
    title: Yup.string().required(),
    description: Yup.string(),
    priority: Yup.number(),
    type: Yup.string(),
    video_url: Yup.string(),
    is_youtube: Yup.bool(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
        priority: isUpdate?.priority || 0,
        type: isUpdate?.type || '',
        video_url: isUpdate?.video_url || '',
        is_youtube: isUpdate?.is_youtube || true,
        is_free: isFree || true,
      };
    }
    return {
      title: '',
      description: '',
      priority: 0,
      type: '',
      video_url: '',
      is_youtube: true,
      is_free: true,
    };
  }, [
    isUpdate?._id,
    isUpdate?.title,
    isUpdate?.description,
    isUpdate?.priority,
    isUpdate?.type,
    isUpdate?.video_url,
    isUpdate?.is_youtube,
    isFree,
  ]);

  useEffect(() => {
    setIsFree(isUpdate?.is_free);
  }, [isUpdate?.is_free]);
  // const defaultCourse = useMemo(
  //   () => ({
  //     label: isUpdate?.partner_type?.title || '',
  //     value: isUpdate?.partner_type?._id || '',
  //   }),
  //   [isUpdate]
  // );
  // useEffect(() => {
  //   if (isUpdate?._id) {
  //     // setSelectedCourse(isUpdate?.course?._id);
  //   } else {
  //     // setSelectedCourse('');
  //     /* empty */
  //   }
  // }, [isUpdate]);

  const methods = useForm({
    resolver: yupResolver(ContentSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleClear = () => {
    reset(defaultValues);
  };

  useEffect(() => {
    if (isUpdate?._id) {
      setPdfPreview(isUpdate?.pdf_url);
      setTrainingPdfPreview(isUpdate?.training_pdf_url);
    }
  }, [isUpdate]);

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
    const CreateCredentials = {
      state: {
        ...data,
        is_free: isFree,
        training_pdf_url: trainingPdfPreview,
        pdf_url: pdfPreview,
        course: params?.id,
        main_content: contentId?._id,
        is_sub_content: true,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    const UpdateCredentials = {
      state: {
        ...data,
        is_free: isFree,
        training_pdf_url: trainingPdfPreview,
        pdf_url: pdfPreview,
        course: params?.id,
        main_content: contentId?._id,
        is_sub_content: true,
      },
      ContentId: isUpdate?._id,
      is_sub_content: true,
      dispatch,
      handleClose,
      handleClear,
      handleToggleCollabse,
    };

    if (isUpdate?._id) {
      dispatch(updateContentDetails(UpdateCredentials));
    } else {
      dispatch(createContent(CreateCredentials));
    }

    handleClose();
    handleClear();
  });

  useEffect(() => {
    reset({});
  }, [reset]);

  const is_preview = watch('is_preview');

  const isUpdateData = !!isUpdate?._id;
  const updateContentWhenFileChange = (newFileId, type, newImageObj) => {
    if (type === 'remove') {
      const newFile = pdfPreview?.filter((i) => i?.public_id !== newFileId);
      if (newFileId) {
        const credential = {
          state: {
            ...isUpdate,
            is_free: isFree,
            training_pdf_url: trainingPdfPreview || [],
            course: params?.id,
            pdf_url: newFile?.length > 0 ? newFile : [],
          },
          ContentId: isUpdate?._id,
          dispatch,
        };
        dispatch(updateContentDetails(credential));
      }
    }
  };
  const updateContentWhenMaterialChange = (newFileId, type, newImageObj) => {
    if (type === 'remove') {
      const newFile = trainingPdfPreview?.filter((i) => i?.public_id !== newFileId);
      if (newFileId) {
        const credential = {
          state: {
            ...isUpdate,
            is_free: isFree,
            training_pdf_url: newFile?.length > 0 ? newFile : [],
            course: params?.id,
            pdf_url: pdfPreview || [],
          },
          ContentId: isUpdate?._id,
          dispatch,
        };
        dispatch(updateContentDetails(credential));
      }
    }
  };
  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: searchValueCourse,
  //     limit: 10,
  //     school: '',
  //     dispatch,

  //     // countryId: selectedCountry,
  //   };
  //   // console.log('Credentials:', credentials);
  //   dispatch(getAllCoursesList(credentials));
  // }, [dispatch, searchValueCourse]);
  // const handleAutocompleteChangeCourse = (_, newValue) => {
  //   setSelectedCourse(newValue?.value || '');
  // };
  // const handleTextFieldChangePartnerType = (event) => {
  //   setSearchValueCourse(event.target.value);
  // };
  // const optionCourse = [
  //   ...(courseList?.courses || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];
  // is_free
  // is_youtube

  const renderCourseForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5}>
        <Stack flexDirection="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" alignItems="center">
            <Typography>Free Content</Typography>
            <Switch
              name="is_free"
              label="Free Content"
              checked={isFree}
              onChange={handleStatusChange}
            />
          </Stack>
          <Stack direction="row" alignItems="center" justifyContent="center" spacing={0.5}>
            <RHFCheckbox name="is_preview" sx={{ p: 0, m: 0, width: 'auto' }} />
            <Typography variant="body2" color="text.primary">
              Is Preview
            </Typography>
          </Stack>
        </Stack>

        {/* <Stack sx={{ flexDirection: 'row', alignItems: 'center' }}>
        <Typography>Youtube</Typography>
          <Switch name="is_youtube" label="Youtube" disabled />
        </Stack> */}
      </Stack>

      {is_preview ? (
        <>
          <Stack spacing={1.5} sx={{ flexDirection: 'row' }}>
            <RHFTextField name="title" label="Title" type="text" required placeholder="Title" />
          </Stack>
          <Stack>
            <RHFTextField
              name="video_url"
              label="Youtube Video Id"
              type="text"
              placeholder="Youtube video url"
              required
            />
          </Stack>
        </>
      ) : (
        <>
          <Stack spacing={1.5} sx={{ flexDirection: 'row' }}>
            <RHFTextField name="title" label="Title" type="text" required placeholder="Title" />
          </Stack>
          <Stack spacing={1.5}>
            <Grid container spacing={1.5}>
              <Grid item xs={12} md={6}>
                <RHFTextField
                  name="priority"
                  label="Priority"
                  type="number"
                  placeholder="Priority"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <RHFTextField
                  name="video_url"
                  label="YouTube Id"
                  type="text"
                  placeholder="YouTube video URL"
                  required
                  fullWidth
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack spacing={1.5}>
            {/* <RHFTextField
      name="description"
      type="text"
      placeholder="Description"
      label="Description"
      multiline
      rows={4}
    /> */}
            <Typography variant="subtitle2">Description</Typography>
            <RHFEditor simple name="description" />
          </Stack>

          <Grid container spacing={1.5}>
            <Grid item md={6} lg={12}>
              <Typography sx={{ fontWeight: 600, fontSize: '12px', mb: 2 }}>
                Upload Study Material
              </Typography>

              <PdfUploadCustom
                uploadUrl=""
                setImagesPreview={setPdfPreview}
                imagesPreview={pdfPreview}
                title="Upload Pdf"
                // isMultiple
                onChangeUpdate={updateContentWhenFileChange}
                isUpdate={isUpdateData}
                // isLogo={true}
                imageSize={4}
                width="100%"
              />
            </Grid>
            <Grid item md={6} lg={12}>
              <Typography sx={{ fontWeight: 600, fontSize: '12px', mb: 2, mt: 2 }}>
                Upload Training PDF
              </Typography>
              <PdfUploadCustom
                uploadUrl="stemxpert"
                setImagesPreview={setTrainingPdfPreview}
                imagesPreview={trainingPdfPreview}
                title="Upload Training PDF"
                onChangeUpdate={updateContentWhenMaterialChange}
                isUpdate={isUpdateData}
                // isMultiple
                // isLogo={true}
                imageSize={4}
                width="100%"
                // isUpdate={isUpdateData}
              />
            </Grid>
          </Grid>
        </>
      )}

      <Stack
        direction="row"
        justifyContent="end"
        spacing={1}
        sx={{
          marginBottom: '1rem',
          alignItems: 'center',
        }}
      >
        <Button variant="outlined" onClick={handleClose}>
          Close
        </Button>
        <LoadingButton
          type="submit"
          variant="contained"
          size="medium"
          loading={isSubmitting || loading}
          sx={{ color: 'white' }}
          color="warning"
        >
          Submit Form
        </LoadingButton>
      </Stack>
    </Stack>
  );
  return (
    <div>
      <Dialog fullScreen={fullScreen} open={open} aria-labelledby="responsive-dialog-title">
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Sub-Content' : 'Create Sub-Content'}
          <Stack direction="row" sx={{ mt: 0.5 }}>
            <Typography sx={{ fontSize: '14px', fontWeight: 400, color: '#637381' }}>
              Content:
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 500, ml: 0.5 }}>
              {contentId?.title}
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '500px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCourseForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
