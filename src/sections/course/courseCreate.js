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
import { Stack, Dialog, DialogTitle, DialogContent } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

// components
import { clearEnquiryError } from 'src/server/store/enquiry';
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
  console.log(role);
  const handleClose = () => {
    setOpen(false);
    setOpenSchoolId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();

  const [courseImagePreview, setCourseImagePreview] = useState([]);
  console.log(courseImagePreview);
  const { loading } = useSelector((state) => ({
    loading: state.country.loading,

    error: state.country.error,
    stateList: state.address.state,
  }));

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string(),
    description: Yup.string(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
      };
    }
    return {
      title: '',
      description: '',
    };
  }, [isUpdate?._id, isUpdate?.title, isUpdate?.description]);

  useEffect(() => {
    if (isUpdate?._id) {
      setCourseImagePreview(isUpdate?.images);
    } else {
      /* empty */
    }
  }, [isUpdate]);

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

  const onSubmit = handleSubmit(async (data) => {
    const CreateCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
      },
      dispatch,
      handleClose,
      handleClear,
    };
    const UpdateCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
      },
      CourseId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateCourseDetails(UpdateCredentials));
    } else {
      dispatch(createCourse(CreateCredentials));
    }

    handleClose();
    handleClear();
  });

  useEffect(() => {
    reset({});
  }, [reset]);

  const renderCourseForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5}>
        <RHFTextField name="title" required label="Title" type="text" placeholder="Title" />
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
          uploadUrl="/stemxpert"
          setImagesPreview={setCourseImagePreview}
          imagesPreview={courseImagePreview}
          title="Upload Image"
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
