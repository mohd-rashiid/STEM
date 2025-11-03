import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { useFieldArray, useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
// import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
// import useMediaQuery from '@mui/material/useMediaQuery';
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

// import { PdfUploadCustom } from 'src/components/CustomFields/pdfUploadNew';
import FormProvider, {
  RHFEditor,
  RHFCheckbox,
  RHFTextField,
  OspSelectAutocomplete,
} from 'src/components/hook-form';
import { getAllLabModel } from 'src/server/api/labModel';
import { PdfUploadCustomContent } from 'src/components/CustomFields/pdfUploadNewContent';
import PlatformSelectPopup from './plaformsSelect';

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
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const params = useParams();
  const [tabValue, setTabValue] = useState('details');
  // const [isOpenPlatform, setIsOpenPlatform] = useState(true);

  const [isOpenPlatform, setIsOpenPlatform] = useState({
    data: {},
    status: false,
  });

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

  const [trainerPPT, setTrainerPPT] = useState([]);
  const [studentMateriel, setStudentMateriel] = useState([]);
  const [trainerMaterial, setTrainerMaterial] = useState([]);
  const [activitySheet, setActivitySheet] = useState([]);
  const [isFree, setIsFree] = useState(true);

  console.log('activitySheet =>>>>>>>>>', activitySheet);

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
  // const [selectedStemCenter, setSelectedStemCenter] = useState([]);

  const ContentSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    description: Yup.string(),
    priority: Yup.number(),
    type: Yup.string(),
    // video_url: Yup.string().when('is_preview', {
    //   is: true,
    //   then: (schema) => schema.required('Video URL is required for preview content'),
    //   otherwise: (schema) => schema,
    // }),
    // is_youtube: Yup.bool(),
    is_preview: Yup.boolean(),
    // platforms: Yup.array().of(Yup.string()),

    platforms: Yup.array()
      .transform((value) => (Array.isArray(value) ? value.filter((p) => p && p.type) : []))
      .of(
        Yup.object().shape({
          type: Yup.string().required('Select a platform type'),
          lab_models: Yup.array()
            .transform((value) =>
              Array.isArray(value)
                ? value.map((item) => (typeof item === 'string' ? item : item?.value))
                : []
            )
            .of(Yup.string())
            .notRequired(),
          center_categories: Yup.array().of(Yup.string()).notRequired(),
        })
      )
      .min(1, 'Select at least one platform')
      .required('Platforms are required'),

    // platforms: Yup.array().of(
    //   Yup.object().shape({
    //     type: Yup.string(),
    //     lab_models: Yup.array().of(Yup.string()),
    //     center_categories: Yup.array().of(Yup.string()),
    //   })
    // ),
    // platforms: Yup.array()
    //   .of(
    //     Yup.object().shape({
    //       type: Yup.string().required(),
    //       lab_models: Yup.array()
    //         .of(Yup.string())
    //         .when('type', {
    //           is: 'SCHOOL',
    //           then: (schema) => schema.min(1, 'Select at least one lab model'),
    //           otherwise: (schema) => schema.notRequired(),
    //         }),
    //       center_category: Yup.array()
    //         .of(Yup.string())
    //         .when('type', {
    //           is: 'STEM_CENTER',
    //           then: (schema) => schema.min(1, 'Select at least one category'),
    //           otherwise: (schema) => schema.notRequired(),
    //         }),
    //     })
    //   )
    //   .min(1, 'Select at least one platform')
    //   .required('Platforms are required'),

    // .min(1, 'Select at least one platform')
    // .required('Platforms are required')
  });

  useEffect(() => {
    // console.log('isUpdate =>>>>>>>>>', isUpdate);
    if (isUpdate?._id) {
      // Set as array of objects with public_id and url properties
      // Format: [{ public_id: "...", url: "..." }]
      const studentDoc = isUpdate?.content_materials?.student_material?.document_url;
      setStudentMateriel(studentDoc && studentDoc.public_id && studentDoc.url ? [studentDoc] : []);

      const activityDoc = isUpdate?.content_materials?.activity_sheet?.document_url;
      setActivitySheet(
        activityDoc && activityDoc.public_id && activityDoc.url ? [activityDoc] : []
      );

      const trainerMaterialDoc = isUpdate?.content_materials?.trainer_material?.document_url;
      setTrainerMaterial(
        trainerMaterialDoc && trainerMaterialDoc.public_id && trainerMaterialDoc.url
          ? [trainerMaterialDoc]
          : []
      );

      const trainerPptDoc = isUpdate?.content_materials?.trainer_ppt?.document_url;
      setTrainerPPT(
        trainerPptDoc && trainerPptDoc.public_id && trainerPptDoc.url ? [trainerPptDoc] : []
      );
      // setTrainingPdfPreview(isUpdate?.training_pdf_url);
    } else {
      // Reset to empty arrays when creating new content
      setStudentMateriel([]);
      setActivitySheet([]);
      setTrainerMaterial([]);
      setTrainerPPT([]);
    }
  }, [isUpdate]);

  console.log('trainerPPT =>>>>>>>>>>>>>>>>>>>.', trainerPPT);
  console.log('studentMateriel =>>>>>>>>>>>>>>>>>>>.', studentMateriel);
  console.log('activitySheet =>>>>>>>>>>>>>>>>>>>.', activitySheet);
  console.log('trainerMaterial =>>>>>>>>>>>>>>>>>>>.', trainerMaterial);

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
        priority: isUpdate?.priority || 0,
        type: isUpdate?.type || '',
        // video_url: isUpdate?.video_url || '',
        // is_youtube: isUpdate?.is_youtube || true,
        is_free: isFree || true,
        is_preview: isUpdate?.is_preview,
        content_materials: {
          video: {
            video_id: isUpdate?.content_materials?.video?.video_id || '',
            platforms:
              (isUpdate?.content_materials?.video?.platforms || []).map((p) => ({
                type: p.type,
                ...(p.lab_models
                  ? {
                      lab_models: p.lab_models.map((lm) => ({ label: lm.title, value: lm._id })),
                    }
                  : {}),
                ...(p.center_categories ? { center_categories: p.center_categories } : {}),
              })) || [],
          },
          student_material: {
            document_url: isUpdate?.content_materials?.student_material?.document_url?.url || '',
            platforms:
              (isUpdate?.content_materials?.student_material?.platforms || []).map((p) => ({
                type: p.type,
                ...(p.lab_models
                  ? {
                      lab_models: p.lab_models.map((lm) => ({ label: lm?.title, value: lm?._id })),
                    }
                  : {}),
                ...(p.center_categories ? { center_categories: p.center_categories } : {}),
              })) || [],
          },
          activity_sheet: {
            document_url: isUpdate?.content_materials?.activity_sheet?.document_url?.url || '',
            platforms:
              (isUpdate?.content_materials?.activity_sheet?.platforms || []).map((p) => ({
                type: p.type,
                ...(p.lab_models
                  ? {
                      lab_models: p.lab_models.map((lm) => ({ label: lm?.title, value: lm?._id })),
                    }
                  : {}),
                ...(p.center_categories ? { center_categories: p.center_categories } : {}),
              })) || [],
          },
          trainer_ppt: {
            document_url: isUpdate?.content_materials?.trainer_ppt?.document_url?.url || '',
            platforms:
              (isUpdate?.content_materials?.trainer_ppt?.platforms || []).map((p) => ({
                type: p.type,
                ...(p.lab_models
                  ? {
                      lab_models: p.lab_models.map((lm) => ({ label: lm?.title, value: lm?._id })),
                    }
                  : {}),
                ...(p.center_categories ? { center_categories: p.center_categories } : {}),
              })) || [],
          },
          trainer_material: {
            document_url: isUpdate?.content_materials?.trainer_material?.document_url?.url || '',
            platforms:
              (isUpdate?.content_materials?.trainer_material?.platforms || []).map((p) => ({
                type: p.type,
                ...(p.lab_models
                  ? {
                      lab_models: p.lab_models.map((lm) => ({ label: lm?.title, value: lm?._id })),
                    }
                  : {}),
                ...(p.center_categories ? { center_categories: p.center_categories } : {}),
              })) || [],
          },
        },
        // platforms:
        //   isUpdate?.platforms?.map((p) => ({
        //     type: p?.type || '',
        //     lab_models: p?.lab_models || [],
        //     center_category: p?.center_category || [],
        //   })) || [],
        // platforms: isUpdate?.platforms?.map((i) => i),
        platforms:
          isUpdate?.platforms?.map((p) => ({
            type: p.type,
            ...(p.lab_models
              ? {
                  lab_models: p.lab_models.map((lm) => ({
                    label: lm?.title,
                    value: lm?._id,
                  })),
                }
              : {}),
            ...(p.center_categories ? { center_categories: p.center_categories } : {}),
          })) || [],
      };
    }
    return {
      title: '',
      description: '',
      priority: 0,
      type: '',
      is_free: true,
      platforms: [],
      content_materials: {
        video: { video_id: '', platforms: [] },
        student_material: { document_url: '', platforms: [] },
        activity_sheet: { document_url: '', platforms: [] },
        trainer_ppt: { document_url: '', platforms: [] },
        trainer_material: { document_url: '', platforms: [] },
      },
    };
  }, [isUpdate, isFree]);

  console.log('defaultValues =>>>>>>>>>>>>>>>>>>>>>', defaultValues);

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
    setValue,
    formState: { isSubmitting, errors },
  } = methods;

  console.log(errors);

  const handleClear = () => {
    reset(defaultValues);
  };
  console.log(watch(`content_materials.trainer_ppt.platforms.${2}.lab_models`));

  // Removed duplicate useEffect - file initialization is now handled in the main useEffect above

  // useEffect(() => {
  //   setSelectedStemCenter(isUpdate?.center_category);
  // }, [isUpdate?.center_category]);

  const onSubmit = handleSubmit(async (data) => {
    console.log('data =>>>>>>>>>>>>>>>>>>>>>', data);
    // helper to normalize platforms lists
    const cleanPlatforms = (arr = []) =>
      (arr || []).map((p) => {
        const base = { type: p.type };
        // Only include lab_models when type is SCHOOL
        if (p.type === 'SCHOOL' && p.lab_models?.length) {
          base.lab_models = p.lab_models.map((lm) => (typeof lm === 'string' ? lm : lm.value));
        }
        // Only include center_categories when type is STEM_CENTER
        if (p.type === 'STEM_CENTER' && p.center_categories?.length) {
          base.center_categories = p.center_categories;
        }
        return base;
      });

    // map uploads -> document_url object (first file object if available)
    // const firstFileObj = (list) =>
    //   Array.isArray(list) && list[0]
    //     ? { public_id: list[0]?.public_id, url: list[0]?.url }
    //     : undefined;

    // Helper to get document_url object - ensure we return full object with public_id and url
    const getDocumentUrl = (formDataPath, stateArray) => {
      // First check if form data has the document_url (from update mode)
      const formDoc = formDataPath;
      if (formDoc && formDoc.public_id && formDoc.url) {
        return formDoc;
      }
      // Otherwise, use the uploaded file from state (single file mode replaces, so use first item)
      if (stateArray && Array.isArray(stateArray) && stateArray.length > 0) {
        const file = stateArray[0];
        if (file && file.public_id && file.url) {
          return file;
        }
      }
      return undefined;
    };

    const content_materials = {
      video: {
        video_id: data?.content_materials?.video?.video_id || data?.video_url || '',
        platforms: cleanPlatforms(data?.content_materials?.video?.platforms),
      },
      student_material: {
        document_url: getDocumentUrl(
          data?.content_materials?.student_material?.document_url,
          studentMateriel
        ),
        platforms: cleanPlatforms(data?.content_materials?.student_material?.platforms),
      },
      activity_sheet: {
        document_url: getDocumentUrl(
          data?.content_materials?.activity_sheet?.document_url,
          activitySheet
        ),
        platforms: cleanPlatforms(data?.content_materials?.activity_sheet?.platforms),
      },
      trainer_ppt: {
        document_url: getDocumentUrl(
          data?.content_materials?.trainer_ppt?.document_url,
          trainerPPT
        ),
        platforms: cleanPlatforms(data?.content_materials?.trainer_ppt?.platforms),
      },
      trainer_material: {
        document_url: getDocumentUrl(
          data?.content_materials?.trainer_material?.document_url,
          trainerMaterial
        ),
        platforms: cleanPlatforms(data?.content_materials?.trainer_material?.platforms),
      },
    };

    console.log('content_materials =>>>>>>>>>>>>>>>>>>>>>', content_materials);

    const cleanedPlatformsCreate = platforms.map((p) => {
      const base = { type: p.type };
      // Only include lab_models when type is SCHOOL
      if (p.type === 'SCHOOL' && p.lab_models?.length) {
        base.lab_models = p.lab_models.map((lm) => (typeof lm === 'string' ? lm : lm.value));
      }
      // Only include center_categories when type is STEM_CENTER
      if (p.type === 'STEM_CENTER' && p.center_categories?.length) {
        base.center_categories = p.center_categories;
      }
      return base;
    });

    const cleanedPlatformsUpdate = data?.platforms.map((p) => {
      const base = { type: p.type };

      // Only include lab_models when type is SCHOOL
      if (p.type === 'SCHOOL' && p.lab_models?.length) {
        base.lab_models = p.lab_models.map((lm) => (typeof lm === 'string' ? lm : lm.value));
      }

      // Only include center_categories when type is STEM_CENTER
      if (p.type === 'STEM_CENTER' && p.center_categories?.length) {
        base.center_categories = p.center_categories;
      }

      return base;
    });

    console.log('cleanedPlatformsUpdate =>>>>>', cleanedPlatformsUpdate);
    console.log('cleanedPlatformsCreate =>>>>>', cleanedPlatformsCreate);

    console.log('trainerPPT=>>>>>>>>>>>>>>>>>>>', trainerPPT);

    const CreateCredentials = {
      state: {
        ...data,
        is_free: isFree,
        // training_pdf_url: trainingPdfPreview,
        course: params?.id,
        platforms: cleanedPlatformsCreate,
        content_materials,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    const UpdateCredentials = {
      state: {
        ...data,
        is_free: isFree,
        // training_pdf_url: trainingPdfPreview,
        course: params?.id,
        // center_category: selectedStemCenter,
        platforms: cleanedPlatformsUpdate,
        content_materials,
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
  // const updateContentWhenFileChange = (newFileId, type, newImageObj) => {
  //   if (type === 'remove') {
  //     const newFile = trainerPPT?.filter((i) => i?.public_id !== newFileId);
  //     if (newFileId) {
  //       const credential = {
  //         state: {
  //           ...isUpdate,
  //           is_free: isFree,
  //           training_pdf_url: trainingPdfPreview || [],
  //           course: params?.id,
  //           pdf_url: newFile?.length > 0 ? newFile : [],
  //         },
  //         ContentId: isUpdate?._id,
  //         dispatch,
  //       };
  //       dispatch(updateContentDetails(credential));
  //     }
  //   }
  // };
  // const updateContentWhenMaterialChange = (newFileId, type, newImageObj) => {
  //   if (type === 'remove') {
  //     const newFile = trainingPdfPreview?.filter((i) => i?.public_id !== newFileId);
  //     if (newFileId) {
  //       const credential = {
  //         state: {
  //           ...isUpdate,
  //           is_free: isFree,
  //           training_pdf_url: newFile?.length > 0 ? newFile : [],
  //           course: params?.id,
  //           pdf_url: trainerPPT || [],
  //         },
  //         ContentId: isUpdate?._id,
  //         dispatch,
  //       };
  //       dispatch(updateContentDetails(credential));
  //     }
  //   }
  // };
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

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'platforms',
  });

  const platforms = watch('platforms') || [];

  const findPlatformIndex = (type) => fields.findIndex((p) => p.type === type);
  const hasPlatform = (type) => findPlatformIndex(type) !== -1;

  // ✅ Toggle platforms (prevent duplicates)
  const handleTogglePlatform = (type) => {
    const idx = findPlatformIndex(type);
    if (idx !== -1) {
      remove(idx);
    } else {
      const base = { type };
      if (type === 'SCHOOL') base.lab_models = [];
      if (type === 'STEM_CENTER') base.center_categories = [];
      append(base);
    }
  };

  // ✅ Update lab models only for SCHOOL
  const handleLabModelsChange = (_, newValue) => {
    console.log('newValue=>>>>>>>>>.', newValue);

    const idx = findPlatformIndex('SCHOOL');
    if (idx === -1) return;

    const safe = Array.isArray(newValue) ? newValue : [];
    const values = safe.map((i) => i.value);

    console.log('values =>>>>>>>>>>>>>>>>>>>>>', values);

    update(idx, {
      ...fields[idx],
      lab_models: values,
    });
  };

  // ✅ Update center category only for STEM_CENTER
  const handleStemCenterChange = (updated) => {
    const idx = findPlatformIndex('STEM_CENTER');
    if (idx === -1) return;
    update(idx, { ...platforms[idx], center_categories: updated });
  };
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

  const [searchLabModel] = useState('');

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchLabModel,
      dispatch,
      limit: 10,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

  // const handleTextFieldChangeLabModel = (event) => {
  //   setSearchLabModel(event?.target?.value);
  // };

  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  console.log(defaultValues);

  // const handleToggle = (value) => {
  //   setSelectedStemCenter((prev = []) =>
  //     prev?.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
  //   );
  // };

  const selectedLabModelIds = fields[findPlatformIndex('SCHOOL')]?.lab_models || [];

  const selectedLabModelOptions = selectedLabModelIds
    .map((id) => optionLabModel.find((opt) => opt.value === id))
    .filter(Boolean); // removes undefined

  const platformDetails = (
    <Stack spacing={3} sx={{ pt: 0, pl: 0, mt: 0 }}>
      <Stack spacing={2}>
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
              // onChange={() => handleTogglePlatform('ACADEMY')}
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
              // onChange={() => handleTogglePlatform('SCHOOL')}
              color="success"
            />
            <Typography variant="body2">School</Typography>
          </Stack>

          {hasPlatform('SCHOOL') && (
            <Stack p={3}>
              <OspSelectAutocomplete
                name={`platforms.${findPlatformIndex('SCHOOL')}.lab_models`}
                label="Lab Models"
                options={optionLabModel}
                multiple
                value={selectedLabModelOptions}
                onChange={(event, newValue) => handleLabModelsChange(event, newValue || [])}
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
              // onChange={() => handleTogglePlatform('STEM_CENTER')}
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
              py={1}
            >
              {stemCenterOptions.map((i) => {
                const idx = findPlatformIndex('STEM_CENTER');
                const selected = platforms[idx]?.center_categories?.includes(i.value) || false;

                return (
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
                      checked={selected}
                      onChange={() => {
                        const current = platforms[idx]?.center_categories || [];
                        const updated = selected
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
                );
              })}
            </Stack>
          )}
        </Box>
      </Stack>
    </Stack>
  );

  const handleRemoveVideoUrl = () => {
    setValue('video_url', ''); // ✅ clears the field value
  };

  const uploadSection = (
    <Stack pb={3} pt={3}>
      <Grid container>
        <Grid item md={6}>
          <Box
            sx={{
              border: '1px solid #DFE3E8',
              borderRadius: '12px',
              cursor: 'pointer',
              pb: 0.5,
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '12px' }} pl={1} pt={1}>
              Video
            </Typography>
            <Stack direction="row" alignItems="center" justifyContent="space-between" pr={2}>
              <Stack className="content-video-field" px={2} py={1} width="50%">
                <RHFTextField
                  name="content_materials.video.video_id"
                  label="YouTube Id"
                  type="text"
                  placeholder="YouTube video ID"
                  required={is_preview}
                />
              </Stack>
              <Stack>
                <Box
                  onClick={() =>
                    setIsOpenPlatform({
                      status: true,
                      data: { name: 'content_materials.video.platforms' },
                    })
                  }
                >
                  <Typography display="flex" alignItems="center">
                    Platforms <KeyboardArrowDownIcon fontSize="small" />
                  </Typography>
                </Box>
              </Stack>
            </Stack>
            {watch('content_materials.video.video_id') && (
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                pl={2}
                pb={1}
              >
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
                    https://www.youtube.com/watch?v{watch('content_materials.video.video_id')}
                  </Typography>
                </Stack>
                <IconButton
                  onClick={() => handleRemoveVideoUrl()}
                  color="error"
                  sx={{ width: 30, height: 30, mx: 1 }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Stack>
            )}
          </Box>
        </Grid>
        <Grid item md={6} pl={4}>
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

            <Stack direction="row" alignItems="center" justifyContent="space-between" pb={1}>
              <Stack pl={1} mt={1.5}>
                <PdfUploadCustomContent
                  uploadUrl=""
                  setImagesPreview={setTrainerPPT}
                  imagesPreview={trainerPPT}
                  title="Upload Pdf"
                  // isMultiple
                  // onChangeUpdate={updateContentWhenFileChange}
                  isUpdate={isUpdateData}
                  // isLogo={true}
                  imageSize={4}
                  width="100%"
                />
              </Stack>
              <Stack px={2}>
                <Box
                  onClick={() =>
                    setIsOpenPlatform({
                      status: true,
                      data: { name: 'content_materials.trainer_ppt.platforms' },
                    })
                  }
                >
                  <Typography display="flex" alignItems="center">
                    Platforms <KeyboardArrowDownIcon fontSize="small" />
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>
        </Grid>
      </Grid>
      <Grid container my={2}>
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
              Student Material
            </Typography>

            <Stack direction="row" alignItems="center" justifyContent="space-between" pb={1}>
              <Stack pl={1} mt={1.5}>
                <PdfUploadCustomContent
                  uploadUrl=""
                  setImagesPreview={setStudentMateriel}
                  imagesPreview={studentMateriel}
                  title="Upload Pdf"
                  // isMultiple
                  // onChangeUpdate={updateContentWhenFileChange}
                  isUpdate={isUpdateData}
                  // isLogo={true}
                  imageSize={4}
                  width="100%"
                />
              </Stack>
              <Stack px={2}>
                <Box
                  onClick={() =>
                    setIsOpenPlatform({
                      status: true,
                      data: { name: 'content_materials.student_material.platforms' },
                    })
                  }
                >
                  <Typography display="flex" alignItems="center">
                    Platforms <KeyboardArrowDownIcon fontSize="small" />
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>
        </Grid>
        <Grid item md={6} pl={4}>
          <Box
            sx={{
              border: '1px solid #DFE3E8',
              borderRadius: '8px',
              p: 0.3,
              cursor: 'pointer',
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: '12px' }} pl={1} pt={1}>
              Training Material
            </Typography>

            <Stack direction="row" alignItems="center" justifyContent="space-between" pb={1}>
              <Stack pl={1} mt={1.5}>
                <PdfUploadCustomContent
                  uploadUrl=""
                  setImagesPreview={setTrainerMaterial}
                  imagesPreview={trainerMaterial}
                  title="Upload Pdf"
                  // isMultiple
                  // onChangeUpdate={updateContentWhenFileChange}
                  isUpdate={isUpdateData}
                  // isLogo={true}
                  imageSize={4}
                  width="100%"
                />
              </Stack>
              <Stack px={2}>
                <Box
                  onClick={() =>
                    setIsOpenPlatform({
                      status: true,
                      data: { name: 'content_materials.trainer_material.platforms' },
                    })
                  }
                >
                  <Typography display="flex" alignItems="center">
                    Platforms <KeyboardArrowDownIcon fontSize="small" />
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>
        </Grid>
      </Grid>
      <Grid container>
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
              Activity Sheet
            </Typography>

            <Stack direction="row" alignItems="center" justifyContent="space-between" pb={1}>
              <Stack pl={1} mt={1.5}>
                <PdfUploadCustomContent
                  uploadUrl=""
                  setImagesPreview={setActivitySheet}
                  imagesPreview={activitySheet}
                  title="Upload Pdf"
                  // isMultiple
                  // onChangeUpdate={updateContentWhenFileChange}
                  isUpdate={isUpdateData}
                  // isLogo={true}
                  imageSize={4}
                  width="100%"
                />
              </Stack>
              <Stack px={2}>
                <Box
                  onClick={() =>
                    setIsOpenPlatform({
                      status: true,
                      data: { name: 'content_materials.activity_sheet.platforms' },
                    })
                  }
                >
                  <Typography display="flex" alignItems="center">
                    Platforms <KeyboardArrowDownIcon fontSize="small" />
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>
        </Grid>
      </Grid>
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
          disabled={platforms?.length === 0}
          loading={isSubmitting || loading}
          sx={{ color: 'white' }}
          color="warning"
        >
          Submit Form
        </LoadingButton>
      </Stack>
    </Stack>
  );

  const handleRouteNext = () => {
    setTabValue('uploads');
  };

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
              placeholder="Enter Content Title"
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
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="end"
        spacing={1}
        sx={{
          marginBottom: '1rem',
        }}
      >
        <Button variant="outlined" color="inherit">
          Close
        </Button>
        <Button
          onClick={handleRouteNext}
          variant="contained"
          color="warning"
          sx={{
            color: 'white',
          }}
        >
          Next
        </Button>
      </Stack>
      {/* )} */}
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
            minWidth: '800px',
            maxWidth: '900px', // disable the default maxWidth (600px)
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
            {isOpenPlatform?.status && (
              <PlatformSelectPopup
                key={isOpenPlatform?.data?.name || 'platform-popup'}
                open={isOpenPlatform?.status}
                setOpen={setIsOpenPlatform}
                isUpdate={isOpenPlatform?.data}
                control={control}
                name={isOpenPlatform?.data?.name}
              />
            )}
            {tabValue === 'details' && renderCourseForm}
            {tabValue === 'uploads' && uploadSection}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
