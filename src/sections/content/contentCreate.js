import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { Controller, useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import YouTubeIcon from '@mui/icons-material/YouTube';
// @mui
import DeleteIcon from '@mui/icons-material/Delete';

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
  Box,
  Checkbox,
} from '@mui/material';

// components

import { createContent, updateContentDetails } from 'src/server/api/content';

import { PdfUploadCustom } from 'src/components/CustomFields/pdfUploadNew';
import FormProvider, {
  RHFEditor,
  RHFCheckbox,
  RHFTextField,
  OspSelectAutocomplete,
} from 'src/components/hook-form';
import { getAllLabModel } from 'src/server/api/labModel';
import { PdfUploadCustomContent } from 'src/components/CustomFields/pdfUploadNewContent';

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
  const [tabValue, setTabValue] = useState('details');

  const { loading, labModelList } = useSelector((state) => ({
    loading: state.country.loading,
    labModelList: state.labModel.labModel,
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
  const [selectedStemCenter, setSelectedStemCenter] = useState([]);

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
    // platforms: Yup.array().of(Yup.string()),

    platforms: Yup.array().of(
      Yup.object().shape({
        type: Yup.string()
          .oneOf(['ACADEMY', 'SCHOOL', 'STEM_CENTER'])
          .required('Platform type is required'),
        lab_models: Yup.array().of(Yup.string()).optional(),
        center_category: Yup.array().of(Yup.string()).optional(),
      })
    ),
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
        // platforms:
        //   isUpdate?.platforms?.map((p) => ({
        //     type: p?.type || '',
        //     lab_models: p?.lab_models || [],
        //     center_category: p?.center_category || [],
        //   })) || [],
        // platforms: isUpdate?.platforms?.map((i) => i),
        platforms:
          isUpdate?.platforms?.map((p) => ({
            type: p?.type || '',
            lab_models: Array.isArray(p?.lab_models)
              ? p.lab_models.map((i) => ({
                  label: i?.title || '',
                  value: i?._id || '',
                }))
              : [],
            center_category: Array.isArray(p?.center_category) ? p.center_category : [],
          })) || [],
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
      platforms: [],
    };
  }, [isUpdate, isFree]);

  console.log('defaultValues =>>>>>>>>>', isUpdate);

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
    control,
    formState: { isSubmitting, errors },
  } = methods;

  console.log(errors);

  const handleClear = () => {
    reset(defaultValues);
  };

  useEffect(() => {
    if (isUpdate?._id) {
      setPdfPreview(isUpdate?.pdf_url);
      setTrainingPdfPreview(isUpdate?.training_pdf_url);
    }
  }, [isUpdate]);

  useEffect(() => {
    setSelectedStemCenter(isUpdate?.center_category);
  }, [isUpdate?.center_category]);

  const onSubmit = handleSubmit(async (data) => {
    console.log('data =>>>>>>>>>>>>>>>>>>>>>', data);

    const formattedData = {
      platforms: data.platforms.map((p) => {
        const cleaned = { type: p.type };
        if (p.lab_models?.length) cleaned.lab_models = p.lab_models;
        if (p.center_category?.length) cleaned.center_category = p.center_category;
        return cleaned;
      }),
    };

    const CreateCredentials = {
      state: {
        ...data,
        is_free: isFree,
        training_pdf_url: trainingPdfPreview,
        pdf_url: pdfPreview,
        course: params?.id,
        platforms: formattedData?.platforms,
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
        // center_category: selectedStemCenter,
        platforms: formattedData?.platforms,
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

  const stemCenterOptions = [
    {
      label: 'Basic',
      value: 'BASIC',
    },
    {
      label: 'Advanced',
      value: 'ADVANCED',
    },
    {
      label: 'Premium',
      value: 'PREMIUM',
    },
  ];

  const [searchLabModel, setSearchLabModel] = useState('');

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchLabModel,
      dispatch,
      limit: 10,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

  const handleTextFieldChangeLabModel = (event) => {
    setSearchLabModel(event?.target?.value);
  };

  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleToggle = (value) => {
    setSelectedStemCenter((prev = []) =>
      prev?.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const platformDetails = (
    <Stack spacing={3} sx={{ pt: 0, pl: 0, mt: 0 }}>
      <Controller
        name="platforms"
        control={control}
        rules={{
          validate: (value) => value?.length > 0 || 'Select at least one platform',
        }}
        render={({ field }) => {
          const { value = [], onChange } = field;

          const findPlatform = (type) => value.find((p) => p.type === type);
          const hasPlatform = (type) => !!findPlatform(type);

          const handleTogglePlatform = (type) => {
            if (hasPlatform(type)) {
              onChange(value.filter((p) => p.type !== type));
            } else {
              onChange([...value, { type }]);
            }
          };

          const handleLabModelsChange = (labModels) => {
            const safeLabModels = Array.isArray(labModels) ? labModels : []; // ✅ always array
            const updated = value.map((p) =>
              p.type === 'SCHOOL' ? { ...p, lab_models: safeLabModels.map((i) => i.value) } : p
            );
            onChange(updated);
          };

          const handleStemCenterChange = (selected) => {
            const updated = value.map((p) =>
              p.type === 'STEM_CENTER' ? { ...p, center_category: selected } : p
            );
            onChange(updated);
          };

          return (
            <Stack spacing={2}>
              {/* ACADEMY */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.3,
                  cursor: 'pointer',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleTogglePlatform('ACADEMY')}
                >
                  <Checkbox
                    color="success"
                    checked={hasPlatform('ACADEMY')}
                    onChange={() => handleTogglePlatform('ACADEMY')}
                  />
                  <Typography variant="body2">Academy</Typography>
                </Stack>
              </Box>

              {/* SCHOOL */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.3,
                  cursor: 'pointer',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleTogglePlatform('SCHOOL')}
                >
                  <Checkbox
                    checked={hasPlatform('SCHOOL')}
                    onChange={() => handleTogglePlatform('SCHOOL')}
                    color="success"
                  />
                  <Typography variant="body2">School</Typography>
                </Stack>

                {hasPlatform('SCHOOL') && (
                  <Stack p={3}>
                    <OspSelectAutocomplete
                      name="lab_models"
                      label="Lab Models"
                      options={optionLabModel}
                      multiple
                      value={
                        optionLabModel.filter((opt) =>
                          findPlatform('SCHOOL')?.lab_models?.includes(opt.value)
                        ) || []
                      }
                      onChange={(newValue) => handleLabModelsChange(newValue || [])}
                    />
                  </Stack>
                )}
              </Box>

              {/* STEM CENTER */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.3,
                  cursor: 'pointer',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleTogglePlatform('STEM_CENTER')}
                >
                  <Checkbox
                    color="success"
                    checked={hasPlatform('STEM_CENTER')}
                    onChange={() => handleTogglePlatform('STEM_CENTER')}
                  />
                  <Typography variant="body2">Stem Centre</Typography>
                </Stack>

                {hasPlatform('STEM_CENTER') && (
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="start"
                    spacing={1}
                    pl={4}
                    pt={1}
                  >
                    {stemCenterOptions.map((i) => (
                      <Box
                        key={i.value}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          border: '0.35px solid #DFE3E8',
                          p: '6px',
                          borderRadius: '8px',
                        }}
                      >
                        <Checkbox
                          checked={
                            findPlatform('STEM_CENTER')?.center_category?.includes(i.value) || false
                          }
                          onChange={() => {
                            const current = findPlatform('STEM_CENTER')?.center_category || [];
                            const updated = current.includes(i.value)
                              ? current.filter((v) => v !== i.value)
                              : [...current, i.value];
                            handleStemCenterChange(updated);
                          }}
                          size="small"
                          sx={{ p: 0.5 }}
                        />
                        <Typography variant="body2" pr={1} mt={0.3}>
                          {i.label}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </Box>
            </Stack>
          );
        }}
      />
    </Stack>
  );

  const uploadSection = (
    <Stack pb={3} pt={3}>
      {/* <Grid container spacing={1.5}>
        <Grid item md={6} lg={12}>
          <Typography sx={{ fontWeight: 600, fontSize: '12px', mb: 1.5 }}>
            {isAcademyCourse ? 'Upload Study Material' : 'Upload PDF'}
          </Typography>

          <PdfUploadCustomContent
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
          <PdfUploadCustomContent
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
      </Grid> */}
      {/* <Grid item xs={12} md={6}>
        <RHFTextField
          name="video_url"
          label="YouTube Id"
          type="text"
          placeholder="YouTube video URL"
          fullWidth
          required={is_preview}
        />
      </Grid> */}
      <Grid container spacing={3}>
        <Grid item md={6}>
          <Box
            sx={{
              border: '1px solid #DFE3E8',
              borderRadius: '12px',
              cursor: 'pointer',
              pb: 2,
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '12px' }} pl={3} pt={2}>
              Video
            </Typography>
            <Stack direction="row" alignItems="center" justifyContent="space-between" pr={2}>
              <Stack className="content-video-field" p={2} width="50%">
                <RHFTextField
                  name="video_url"
                  label="YouTube Id"
                  type="text"
                  placeholder="YouTube video URL"
                  required={is_preview}
                />
              </Stack>
              <Stack>
                <Box>
                  <Typography display="flex" alignItems="center">
                    Platforms <KeyboardArrowDownIcon fontSize="small" />
                  </Typography>
                </Box>
              </Stack>
            </Stack>
            <Stack direction="row" alignItems="center" justifyContent="space-between" pl={2}>
              <Stack
                sx={{
                  backgroundColor: '#F6F7F8',
                  p: 0.5,
                  borderRadius: '8px',
                  width: '100%',
                }}
              >
                <Typography color="text.primary" fontSize={12} display="flex" alignItems="center">
                  <YouTubeIcon
                    sx={{
                      mr: 0.5,
                    }}
                    color="error"
                  />
                  https://www.youtube.com/watch?v{watch('video_url')}
                </Typography>
              </Stack>
              <IconButton
                // onClick={() => handleRemove(img?.public_id)}
                color="error"
                sx={{ width: 30, height: 30, mx: 1 }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Box>
        </Grid>
        <Grid item md={6}>
          <Box
            sx={{
              border: '1px solid #DFE3E8',
              borderRadius: '8px',
              p: 0.3,
              cursor: 'pointer',
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '12px' }} pl={1} pt={1}>
              Trainer ppt
            </Typography>

            <Stack pl={1} mt={1.5}>
              <PdfUploadCustomContent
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
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Stack>
  );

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
      <Grid container>
        <Grid item md={6}>
          <Stack spacing={1.5} sx={{ flexDirection: 'row' }}>
            <RHFTextField
              name="title"
              label="Title"
              type="text"
              required
              placeholder="Enter Course Title"
            />
          </Stack>
          <Stack spacing={1.5} pt={2}>
            <Grid container spacing={1.5}>
              <Grid item xs={12} md={12} pt={1}>
                <RHFTextField
                  name="priority"
                  label="Priority"
                  type="number"
                  placeholder="Priority"
                  fullWidth
                />
              </Grid>
            </Grid>
          </Stack>
          <Stack spacing={1.5} pt={2}>
            <Typography variant="subtitle2">Description</Typography>
            <RHFEditor simple name="description" />
          </Stack>
        </Grid>
        <Grid md={6}>
          <Stack pl={5}>
            <Typography variant="subtitle2" pb={0.5}>
              Platforms
            </Typography>
            {platformDetails}
          </Stack>
        </Grid>
      </Grid>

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
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        PaperProps={{
          sx: {
            minWidth: '1000px',
            maxWidth: 'none', // disable the default maxWidth (600px)
            borderRadius: 2,
          },
        }}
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

        <DialogContent>
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => setTabValue(newValue)}
            sx={{ borderBottom: '2px solid #919EAB14' }}
          >
            {tabOptions?.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
            ))}
          </Tabs>

          <FormProvider methods={methods} onSubmit={onSubmit}>
            {tabValue === 'details' && renderCourseForm}
            {tabValue === 'uploads' && uploadSection}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
