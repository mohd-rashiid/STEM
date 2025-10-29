import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Grid,
  Stack,
  Dialog,
  Button,
  Switch,
  Typography,
  IconButton,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab,
} from '@mui/material';

// components

import { createContent, updateContentDetails } from 'src/server/api/content';

import { PdfUploadCustom } from 'src/components/CustomFields/pdfUploadNew';
import FormProvider, { RHFEditor, RHFCheckbox, RHFTextField } from 'src/components/hook-form';

CreateContentDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenContentId: PropTypes.func,
  isUpdate: PropTypes.object,
  isAcademyCourse: PropTypes.any,
};

export default function CreateContentDialog({
  open,
  setOpen,
  isUpdate,
  setOpenContentId,
  isAcademyCourse,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const params = useParams();
  const [tabValue, setTabValue] = useState('basic_details');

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

  const tabOptions = [
    {
      label: 'Details',
      value: 'details',
    },
    {
      label: 'Uploads',
      value: 'uploads',
    },
  ];

  const handleStatusChange = () => {
    setIsFree(!isFree);
  };

  const ContentSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    description: Yup.string(),
    priority: Yup.number(),
    type: Yup.string(),
    video_url: Yup.string().when('is_preview', {
      is: true,
      then: (schema) => schema.required('Video URL is required for preview content'),
      otherwise: (schema) => schema,
    }),
    is_youtube: Yup.bool(),
    is_preview: Yup.boolean(),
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
        is_preview: isUpdate?.is_preview,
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
    isUpdate?.is_preview,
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
      },
      ContentId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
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

      {/* {is_preview ? (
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
              required={watch('is_preview')}
            />
          </Stack>
        </>
      ) : ( */}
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
                fullWidth
                required={is_preview}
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
            <Typography sx={{ fontWeight: 600, fontSize: '12px', mb: 1.5 }}>
              {isAcademyCourse ? 'Upload Study Material' : 'Upload PDF'}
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
            <Typography sx={{ fontWeight: 600, fontSize: '12px', mb: 2, mt: 1.5 }}>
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
      {/* )} */}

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
      <Dialog
        fullScreen={fullScreen}
        open={open}
        // onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ position: 'absolute', top: 0, right: 0, m: 1 }}
        >
          <CloseIcon sx={{ fontSize: '20px' }} />
        </IconButton>
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Content' : 'Create Content'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '500px' }}>
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => {
              setTabValue(newValue);
              // table.setPage(0);
            }}
            sx={{ borderBottom: '2px solid #919EAB14' }}
          >
            {tabOptions?.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
            ))}
          </Tabs>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCourseForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
