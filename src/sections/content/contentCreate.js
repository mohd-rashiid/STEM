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
import { Stack, Dialog, DialogTitle, DialogContent } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

// components
import { createContent, updateContentDetails } from 'src/server/api/content';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateContentDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenContentId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateContentDialog({ open, setOpen, isUpdate, setOpenContentId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  const params = useParams();
  console.log(role);
  const handleClose = () => {
    setOpen(false);
    setOpenContentId({});
  };
  const dispatch = useDispatch();
  // partner type
  // const [selectedCourse, setSelectedCourse] = useState('');
  // const [searchValueCourse, setSearchValueCourse] = useState('');

  const { loading, courseList } = useSelector((state) => ({
    loading: state.country.loading,
    courseList: state.Course.course,
  }));
  console.log(courseList);

  const [pdfPreview, setPdfPreview] = useState([]);
  const [trainingPdfPreview, setTrainingPdfPreview] = useState([]);

  const ContentSchema = Yup.object().shape({
    title: Yup.string().required(),
    description: Yup.string(),
    priority: Yup.number(),
    type: Yup.string(),
    video_url: Yup.string(),
    pdf_url: Yup.string(),
    training_pdf_url: Yup.string(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
        priority: isUpdate?.priority || '',
        type: isUpdate?.type || '',
        video_url: isUpdate?.video_url || '',
        pdf_url: isUpdate?.pdf_url || '',
        training_pdf_url: isUpdate?.training_pdf_url || '',
      };
    }
    return {
      title: '',
      description: '',
      priority: '',
      type: '',
      video_url: '',
      pdf_url: [],
      training_pdf_url: [],
    };
  }, [
    isUpdate?._id,
    isUpdate?.title,
    isUpdate?.description,
    isUpdate?.priority,
    isUpdate?.type,
    isUpdate?.video_url,
    isUpdate?.pdf_url,
    isUpdate?.training_pdf_url,
  ]);
  // const defaultCourse = useMemo(
  //   () => ({
  //     label: isUpdate?.partner_type?.title || '',
  //     value: isUpdate?.partner_type?._id || '',
  //   }),
  //   [isUpdate]
  // );
  useEffect(() => {
    if (isUpdate?._id) {
      // setSelectedCourse(isUpdate?.course?._id);
    } else {
      // setSelectedCourse('');
      /* empty */
    }
  }, [isUpdate]);

  const methods = useForm({
    resolver: yupResolver(ContentSchema),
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
    const CreateCredentials = {
      state: {
        ...data,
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

  const renderCourseForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      {/* <Stack>
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionCourse}
          autoHighlight
          getOptionLabel={(option) => option.label}
          defaultValue={defaultCourse}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          onChange={handleAutocompleteChangeCourse}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Course"
              onChange={handleTextFieldChangePartnerType}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
      </Stack> */}
      <Stack spacing={1.5} sx={{ flexDirection: 'row' }}>
        <RHFTextField name="title" label="Title" type="text" required placeholder="Title" />

        {/* <RHFTextField name="type" label="Type" type="text" placeholder="Type" /> */}
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField
          name="description"
          type="text"
          placeholder="Description"
          label="Description"
          multiline
          rows={4}
        />
      </Stack>
      <Stack spacing={1.5} sx={{ flexDirection: 'row' }}>
        <RHFTextField name="priority" label="Priority" type="number" placeholder="Priority" />
        <RHFTextField name="video_url" label="Video Id" type="text" placeholder="Video Url" />
      </Stack>

      <Stack spacing={1.5} sx={{ flexDirection: 'column' }}>
        <FileUploadCustom
          uploadUrl="stemxpert"
          setImagesPreview={setPdfPreview}
          imagesPreview={pdfPreview}
          title="Upload PDF"
          isMultiple
          // isLogo={true}
          imageSize={4}
          // isUpdate={isUpdateData}
        />
        {/* <RHFTextField name="pdf_url" label="Pdf Url" type="text" placeholder="Pdf Url" /> */}
        <FileUploadCustom
          uploadUrl="stemxpert"
          setImagesPreview={setTrainingPdfPreview}
          imagesPreview={trainingPdfPreview}
          title="Upload Training PDF"
          isMultiple
          // isLogo={true}
          imageSize={4}
          // isUpdate={isUpdateData}
        />
        {/* <RHFTextField
          name="training_pdf_url"
          label="Training Pdf Url"
          type="text"
          placeholder="Training Pdf Url"
        /> */}
      </Stack>
      <Stack
        sx={{
          marginBottom: '1rem',
          alignItems: 'center',
        }}
      >
        <LoadingButton
          type="submit"
          variant="contained"
          size="medium"
          loading={isSubmitting || loading}
          sx={{ color: 'white', marginLeft: 'auto' }}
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
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Content' : 'Create Content'}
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
