import * as Yup from 'yup';
import { useMemo } from 'react';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import { Stack, Dialog, Button, DialogTitle, DialogContent } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

// components

import { createCourseGrade, updateCourseGrade } from 'src/server/api/courses';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

CreateCourseGradeDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenSchoolId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateCourseGradeDialog({ open, setOpen, isUpdate, setOpenSchoolId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  // const { labModelList } = useSelector((state) => ({
  //   labModelList: state.labModel.labModel,
  // }));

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

  const { loading } = useSelector((state) => ({
    loading: state.Course.courseCategoryLoading,
    error: state.country.error,
    stateList: state.address.state,
  }));

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string(),
    description: Yup.string(),
    priority: Yup.number(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',

        priority: isUpdate?.priority,
        //  {
        //   value: isUpdate?.class?._id,
        //   title: isUpdate?.class?.title,
        // },
        // lab_model: '',
      };
    }
    return {
      title: '',
      priority: '',
      // lab_model: '',
    };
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
    const createCredentials = {
      state: {
        ...data,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    const updateCredentials = {
      state: {
        ...data,
      },
      gradeId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateCourseGrade(updateCredentials));
    } else {
      dispatch(createCourseGrade(createCredentials));
    }
  });

  const renderCourseForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5} direction="row" alignItems="center">
        <RHFTextField name="title" required label="Title" type="text" placeholder="Title" />
        <RHFTextField
          name="priority"
          type="Number"
          label="Priority"
          InputLabelProps={{ shrink: true }}
          sx={{ width: '50%' }}
          required
        />
      </Stack>

      {/* <Stack spacing={1.5}>
        <RHFTextField
          name="description"
          type="text"
          placeholder="Description"
          label="Description"
          multiline
          rows={4}
        />
      </Stack> */}

      {/* <Stack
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
          sx={{ color: 'white', marginLeft: 'auto' }}
          color="warning"
        >
          Submit Form
        </LoadingButton>
      </Stack> */}
      <Stack
        direction="row"
        justifyContent="flex-end"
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
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Grade' : 'Create Grade'}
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
