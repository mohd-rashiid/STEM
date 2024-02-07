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
import { Stack, Dialog, DialogTitle, DialogContent } from '@mui/material';

import { clearEnquiryError } from 'src/server/store/enquiry';
import { createStudent, updateStudentDetails } from 'src/server/api/student';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

CreateStudentDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenStudentId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateStudentDialog({ open, setOpen, isUpdate, setOpenStudentId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  // const { role } = useGetRoles();
  // console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setOpenStudentId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();
  // const { enqueueSnackbar } = useSnackbar();
  const { loading } = useSelector((state) => ({
    // labModelList: state.labModel.labModel,
  }));

  const SupportMaterialSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.string(),
    email: Yup.string().email().required('Email is required'),
    password: Yup.string(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        name: isUpdate?.name || '',
        phone: isUpdate?.phone || '',
        email: isUpdate?.email || '',
        password: isUpdate?.password || '',
      };
    }
    return {
      name: '',
      phone: '',
      email: '',
      password: '',
    };
  }, [isUpdate?._id, isUpdate?.name, isUpdate?.phone, isUpdate?.email, isUpdate?.password]);
  console.log(isUpdate);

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
    const modifiedData = {
      ...data,
    };

    const CreateCredentials = {
      state: modifiedData,

      dispatch,
      handleClose,
      handleClear,
    };

    const UpdateCredentials = {
      state: modifiedData,
      StudentId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateStudentDetails(UpdateCredentials));
    } else {
      // console.log('Creating with:', CreateCredentials);
      dispatch(createStudent(CreateCredentials));
    }

    handleClose();
    handleClear();
  });

  const renderCommissionForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5}>
        <RHFTextField name="name" required label="Name" type="text" placeholder="Name" />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField
          required
          name="phone"
          type="number"
          placeholder="Phone"
          label="Phone"
          onInput={(e) => {
            // Remove non-numeric characters
            const input = e.target.value.replace(/\D/g, '');

            // Limit to 10 digits
            const limitedInput = input.slice(0, 10);

            // Update the input field value
            e.target.value = limitedInput;
          }}
        />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField required name="email" type="email" placeholder="Email" label="Email" />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField name="password" type="password" placeholder="Password" label="Password" />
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
          {isUpdate?._id ? 'Update Student' : 'Create Student'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCommissionForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
