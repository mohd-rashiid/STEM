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

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllLabModel } from 'src/server/api/labModel';
// components

import { createCourse, updateCourseDetails } from 'src/server/api/courses';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateCourseDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenSchoolId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateCourseDialog({ open, setOpen, isUpdate, setOpenSchoolId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  const { labModelList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
  }));

  const isUpdateData = !!isUpdate?._id;

  console.log(role);
  const handleClose = () => {
    setOpen(false);
    setOpenSchoolId({});
  };
  const dispatch = useDispatch();

  // const defaultClass = useMemo(
  //   () => ({
  //     label: isUpdate?.class?.title,
  //     value: isUpdate?.class?._id,
  //   }),
  //   [isUpdate]
  // );
  const defaultLabModel = useMemo(
    () => ({
      label: isUpdate?.lab_model?.title,
      value: isUpdate?.lab_model?._id,
    }),
    [isUpdate]
  );

  const [courseImagePreview, setCourseImagePreview] = useState([]);
  // const [schoolSearchText, setSchoolSearchText] = useState('');
  const [searchValueLabModel, setSearchValueLabModel] = useState('');
  // const [selectedClass, setSelectedClass] = useState(defaultClass || {});
  const [selectedLabModel, setSelectedLabModel] = useState(defaultLabModel || {});

  const { loading } = useSelector((state) => ({
    loading: state.Course.loading,
    error: state.country.error,
    stateList: state.address.state,
  }));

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

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string(),
    description: Yup.string(),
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
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
        class: isUpdate?.class?._id,
        base_price: isUpdate?.base_price,
        price: isUpdate?.price,
        offer_price: isUpdate?.offer_price,
        //  {
        //   value: isUpdate?.class?._id,
        //   title: isUpdate?.class?.title,
        // },
        // lab_model: '',
      };
    }
    return {
      title: '',
      description: '',
      class: '',
      // lab_model: '',
    };
  }, [isUpdate]);

  useEffect(() => {
    if (isUpdate?._id) {
      setCourseImagePreview(isUpdate?.images);
    } else {
      /* empty */
    }
  }, [dispatch, isUpdate]);

  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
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

  useEffect(() => {
    // setSelectedClass({
    //   label: isUpdate?.class?.title,
    //   value: isUpdate?.class?._id,
    // });
    setSelectedLabModel({
      label: isUpdate?.lab_model?.title,
      value: isUpdate?.lab_model?._id,
    });
  }, [isUpdate]);

  const updateProductWhenImageChange = (newImageId, type, newImageObj) => {
    if (type === 'remove') {
      const newImage = courseImagePreview?.filter((i) => i?.public_id !== newImageId);
      if (newImageId) {
        const credential = {
          state: {
            ...isUpdate,
            images: newImage,
          },
          CourseId: isUpdate?._id,
          dispatch,
        };
        dispatch(updateCourseDetails(credential));
      }
    }
    // if (type === "add") {
    //   const newImage = [...imagesPreview, newImageObj]
    //   if (newImageId && newImage) {
    //     dispatch(
    //       updateCountryDetails({ ...productDetails, images: newImage }, params.id)
    //     )
    //   }
    // }
  };

  const onSubmit = handleSubmit(async (data) => {
    const createCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        lab_model: selectedLabModel?.value,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    const updateCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        lab_model: selectedLabModel?.value,
      },
      CourseId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateCourseDetails(updateCredentials));
    } else {
      dispatch(createCourse(createCredentials));
    }
  });

  // const optionClass = [
  //   ...(classList?.classes || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];

  // const handleAutocompleteChangeClass = (e, newValue) => {
  //   setSelectedClass(newValue || '');
  // };

  // const handleTextFieldChangeClass = (event) => {
  //   setSchoolSearchText(event.target.value);
  // };

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: schoolSearchText,
  //     limit: 10,
  //     labModel: '',
  //     dispatch,
  //   };
  //   dispatch(getAllClasses(credentials));
  // }, [dispatch, schoolSearchText]);

  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];
  const handleAutocompleteChange = (e, newValue) => {
    setSelectedLabModel(newValue || '');
  };

  const handleTextFieldChange = (event) => {
    setSearchValueLabModel(event.target.value);
  };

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

  const renderCourseForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5}>
        <RHFTextField name="title" required label="Title" type="text" placeholder="Title" />
      </Stack>
      {/* <Stack lg={3}>
        <Autocomplete
          id="class-select-demo"
          options={optionClass}
          autoHighlight
          size="small"
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handleAutocompleteChangeClass}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option?.label}
            </Box>
          )}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          defaultValue={
            selectedClass?.value
              ? selectedClass
              : {
                  label: 'select class...',
                  value: '',
                }
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Class"
              name="class"
              required
              onChange={handleTextFieldChangeClass}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
      </Stack> */}
      <Stack lg={3}>
        <Autocomplete
          id="support-material-select-demo"
          options={optionLabModel}
          autoHighlight
          size="small"
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handleAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option?.label}
            </Box>
          )}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          defaultValue={
            selectedLabModel?.value
              ? selectedLabModel
              : {
                  label: 'select lab...',
                  value: '',
                }
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Lab Model"
              name="lab_model"
              // required
              onChange={handleTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
      </Stack>
      <Stack direction={{ xs: 'row' }} spacing={2} sx={{ width: 1, mt: 2, mb: 2 }}>
        <RHFTextField
          size="small"
          name="base_price"
          type="Number"
          label="Country Partner Base Price"
          InputLabelProps={{ shrink: true }}
          sx={{ width: '33%' }}
        />

        <RHFTextField
          size="small"
          name="price"
          label="MRP for User"
          type="Number"
          InputLabelProps={{ shrink: true }}
          sx={{ width: '33%' }}
        />
        <RHFTextField
          size="small"
          name="offer_price"
          label="Offer Price for User"
          type="Number"
          InputLabelProps={{ shrink: true }}
          sx={{ width: '33%' }}
        />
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
      <Stack spacing={1.5}>
        <FileUploadCustom
          uploadUrl="stemxpert"
          setImagesPreview={setCourseImagePreview}
          imagesPreview={courseImagePreview}
          title="Upload Image"
          isMultiple
          // isLogo={true}
          imageSize={4}
          onChangeUpdate={updateProductWhenImageChange}
          isUpdate={isUpdateData}
        />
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
          {isUpdate?._id ? 'Update Course' : 'Create Course'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCourseForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
